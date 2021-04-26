import { Injectable } from '@angular/core';
import { Strophe } from 'strophe.js';
import { Observable, Subject } from 'rxjs';
import { CommonService } from './commonService'
import * as moment from 'moment';
import { SettingService } from './settingService'
import { ErrorshowService } from '../services/error_show.service';
import { Http } from '@angular/http';
import * as _ from "underscore"

@Injectable()
export class ChatService {
  private subject = new Subject<any>();
  private refreshChat = new Subject<any>();
  private connection: Strophe.Connection = null;
  private currentUserID: string;
  private currentlyViewingTeam: any = null;
  private teams: Array<any> = [];
  private allMessages: Array<Message> = [];
  private disconnectedNormally: boolean = false;

  constructor(
    public settingService: SettingService,
    public errorShowService: ErrorshowService,
    public http: Http) {

    this.currentUserID = JSON.parse(localStorage.getItem('profile')).id;

    // Getting already stored message from local storage
    if (localStorage.getItem("MCTGroupMessages") !== null) {
      this.allMessages = JSON.parse(localStorage.getItem("MCTGroupMessages"));
    }
  }

  // Transfers the incoming message to the subscriber
  transferReceivedMessage(message: Message): void {
    this.subject.next(message);
  }

  // Gets the stored messages of a particular team
  getStoredMessages(team: any): Promise<Message[]> {
    // console.log("Get Chat Messages")
    this.currentlyViewingTeam = team;
    return new Promise(async (resolve, reject) => {
      let deletedMessage = await this.getDeletedMessageIds(team._id)
      resolve(this.allMessages
        .filter(message => message.teamJID == CommonService.getTeamJid(team._id))
        .map((message) => {
          message.date = moment(message.date);
          return message;
        })
        .sort((message1, message2) => {
          return (message1.date.valueOf() - message2.date.valueOf())
        })
        .map((message) => {
          if (deletedMessage.includes(message.id)) {
            message = this.makeMessageAsDeleted(message)
          }
          return message;
        }))
    });
  }

  // Return the incoming message to the subscriber
  getMessage(): Observable<Message> {
    return this.subject.asObservable();
  }

  getChatRefreshStatus(): Observable<any> {
    return this.refreshChat.asObservable();
  }

  // Establishes connection to the chat server and join the respective chat rooms of the teams
  connect(teams: any) {

    this.teams = teams;
    if (this.connection === null) {
      this.connection = new Strophe.Connection(CommonService.getChatServerHost(), { keepalive: true });
      // console.log("Chat Service : Establishing connection to Chat Server...");
      this.connection.connect(CommonService.getUserJid(this.currentUserID), this.currentUserID, (status: Strophe.Status) => {
        this.onStatus(status);
      })
    }
    else {
      this.joinRooms()
    }
  }

  onStatus(status: Strophe.Status) {
    if (status === Strophe.Status.CONNECTED) {
      // console.log('Chat Service : Connected.');
      this.disconnectedNormally = false;
      this.onConnect();
    }
    else if (status === Strophe.Status.ERROR) {
      // console.log("Chat Service : Error.");
    }
    else if (status === Strophe.Status.CONNECTING) {
      // console.log("Chat Service : Connecting...");
    }
    else if (status === Strophe.Status.CONNFAIL) {
      // console.log("Chat Service : Connection failed.");
    }
    else if (status === Strophe.Status.AUTHENTICATING) {
      // console.log("Chat Service : Authenticating...");
    }
    else if (status === Strophe.Status.AUTHFAIL) {
      // console.log("Chat Service : Authentication Failed.");
    }
    else if (status === Strophe.Status.DISCONNECTED) {
      // console.log("Chat Service : Disconnected.");
      // Reconnect if not disconnected normally
      if (!this.disconnectedNormally) {
        this.connection.reset();
        this.connection = null;
        this.connect(this.teams);
      }
    }
    else if (status === Strophe.Status.DISCONNECTING) {
      // console.log("Chat Service : Disconnecting...");
    }
    else if (status === Strophe.Status.ATTACHED) {
      // console.log("Chat Service : Attached...");
    }
    else {
      // console.log("Chat Service : Something happened while connecting.");
    }
  }

  onConnect() {

    // Adding handler for receiving Presence 
    this.connection.addHandler((presence) => {
      this.onPresence(presence);
      return true;
    }, null, "presence", null, null, null, null);

    // Adding handler for receiving incoming group message
    this.connection.addHandler((message) => {
      this.onMessage(message);
      return true;
    }, null, "message", "groupchat", null, null, null);

    this.joinRooms();
  }

  joinRooms() {

    // For Each get the number of seconds since last message received and send presence for joining the team chat rooms
    for (let team of this.teams) {
      var secondsSinceLastMessage = this.getSecondsSinceLastMessage(team);
      // console.log("Seconds Since Last Message " + secondsSinceLastMessage)
      // console.log("Sending Presence for joining room - " + CommonService.getTeamJid(team._id));
      // If there are no stored messages 
      if (secondsSinceLastMessage == -1) {

        // Presence for joining room without history
        //
        //     <presence to = 'roomID@service/nickname' >
        //        <x xmlns='http://jabber.org/protocol/muc' />
        //     </presence>

        this.connection.send(
          $pres({
            // The JID of the chat room to join
            to: CommonService.getTeamJid(team._id) + "/Admin"
          })
            // XML namespace for Multi User Chat
            .c('x', { xmlns: "http://jabber.org/protocol/muc" }));
      }
      // If there are some stored messages send the 'seconds since last message' along with presence
      else {

        // Presence for joining room with history
        //
        //     <presence to = 'roomID@service/nickname' >
        //        <x xmlns='http://jabber.org/protocol/muc'>
        //          <history seconds='secondsSinceLastMessage' />
        //        </x>
        //     </presence>

        this.connection.send(
          $pres({
            // The JID of the chat room to join and nick name
            to: CommonService.getTeamJid(team._id) + "/Admin"
          })
            // XML namespace for Multi User Chat
            .c('x', { xmlns: "http://jabber.org/protocol/muc" })

            // Sending 'seconds since last message' within <history> tag
            .c('history', { seconds: secondsSinceLastMessage.toString() }));
      }
    }

  }

  // For getting the seconds since last message received in the particular team's chat room
  getSecondsSinceLastMessage(team): number {
    var messages = this.allMessages
      .filter(message => message.teamJID == CommonService.getTeamJid(team._id))
      .sort((message1, message2) => (moment(message2.date).unix() - moment(message1.date).unix()));
    if (messages.length != 0) {
      // console.log("Last message in " + team.name + " " + messages[0].message);
      // console.log(messages);
      return moment().unix() - (moment(messages[0].date).unix() + 1);
    }
    return -1;
  }

  disconnect() {
    if (this.connection) {
      this.disconnectedNormally = true;
      this.connection.disconnect(null);
      this.connection.reset();
      this.connection = null;
    }
  }

  onPresence(presence: any) {
    // console.log("Presence Received ", presence)
    var from = presence.attributes.from.value;
    var room = Strophe.getBareJidFromJid(from);

    if (presence.getElementsByTagName('extension').length != 0) {
      // console.log("Extension Presence Received")
      let presenceType = presence.getElementsByTagName('extension').item(0).attributes.type.value

      if (presenceType === 'message_deleted') {
        // console.log("Delete Presence Received")
        this.refreshChat.next();
      }
      return
    }

    // An example presence from the chat service indicating successful joining of room
    //
    // <presence
    //    from='coven@chat.shakespeare.lit/thirdwitch'
    //    id = '026B3509-2CCE-4D69-96D6-25F41FFDC408'
    //    to = 'hag66@shakespeare.lit/pda' >
    //   <x xmlns='http://jabber.org/protocol/muc#user' >
    //     <item affiliation='member' role = 'participant' />
    //     <status code='110' />
    //   </x>
    //  < /presence>
    //
    //  Where, 
    //    from - The room JID including the user's nickname
    //    id   - An unique ID
    //    to   - The current users' JID

    if (presence.attributes.type) {
      if (presence.attributes.type.value == 'error') {
        // console.log('Chat Service : Error joining room');
        //this.connection.disconnect("Cannot Join Room");
      }
      else {

        // If the presence contains "status code='110'"
        if ($(presence).find("status[code='110']").length > 0) {
          // console.log('Chat Service : Room joined - ' + room);
        }
      }
    }
    else {
      // If the presence contains "status code='110'"
      if ($(presence).find("status[code='110']").length > 0) {
        // console.log('Chat Service : Room joined - ' + room);
      }
    }

  }

  // handles incoming message
  async onMessage(_message: any) {
    // console.log("Chat Service : Message Received");
    // console.log(_message);
    var from = _message.attributes.from.value;
    var room = Strophe.getBareJidFromJid(from);
    var senderJid = _message.attributes.senderJID ? _message.attributes.senderJID.value : "";
    var messageID = _message.attributes.messageID ? _message.attributes.messageID.value : ""
    // changes for android start
    // if (_message && _message.attributes && _message.attributes.senderJID) {
    //   var senderJid = _message.attributes.senderJID.value ? _message.attributes.senderJID.value : ""
    // }
    // else if (_message && _message.getElementsByTagName('senderJID') && _message.getElementsByTagName("senderJID") != null) {
    //   console.log(_message.getElementsByTagName("senderJID").innerHTML)
    //   var senderJid = _message.getElementsByTagName("senderJID").item(0).innerHTML ? _message.getElementsByTagName('senderJID').item(0).innerHTML : "";

    // }
    // if (_message && _message.attributes && _message.attributes.messageID) {
    //   var messageID = _message.attributes.messageID.value ? _message.attributes.messageID.value : ""
    // } else if (_message && (_message.getElementsByTagName('messageID') && _message.getElementsByTagName('messageID')) != null) {

    //   var messageID = _message.getElementsByTagName('messageID').item(0).innerHTML ? _message.getElementsByTagName('messageID').item(0).innerHTML : ""
    // }
    // end
    var date = moment();
    var hasDelay = false;

    // Example message with delay element (Delay element is available only for past messages and contains the time stamp of the message)
    // 
    //
    // <message xmlns = "jabber:client" 
    //    senderJID = "5cad94410e8a100006265238@mct.com" 
    //    senderProfilePictureID = "c2cadd4aac41576dcebe"
    //    senderName = "Sender Name" 
    //    to = "5ca736b7ff7b04000694ca87@mct.com/5rcievh8i0" 
    //    type = "groupchat" 
    //    from = "5ca737b9ff7b04000694ca95@testroom.mct.com/3C3FD074-B237-47FD-A65F-6C213D3BFD605cad94410e8a100006265238" > 
    //
    //      <body>Text Message</body>
    //      <delay xmlns = "urn:xmpp:delay" 
    //             stamp = "2019-04-23T05:29:01.204Z" 
    //             from = "5ca737b9ff7b04000694ca95@testroom.mct.com/3C3FD074-B237-47FD-A65F-6C213D3BFD605cad94410e8a100006265238"/> 
    // </message>

    if (_message.getElementsByTagName('delay').length != 0) {
      date = moment(_message.getElementsByTagName('delay').item(0).attributes.stamp.value);
      hasDelay = true;
    }

    var message = new Message();
    // Example message containing image key
    // 
    //
    // <message xmlns = "jabber:client" 
    //    senderJID = "5cad94410e8a100006265238@mct.com" 
    //    senderProfilePictureID = "c2cadd4aac41576dcebe"
    //    senderName = "Sender Name" 
    //    to = "5ca736b7ff7b04000694ca87@mct.com/5rcievh8i0" 
    //    type = "groupchat" 
    //    from = "5ca737b9ff7b04000694ca95@testroom.mct.com/3C3FD074-B237-47FD-A65F-6C213D3BFD605cad94410e8a100006265238" > 
    //
    //      <body>Text Message</body>
    //      <image xmlns="jabber:client">729a880f43493fe81934</image>
    // </message>
    if (_message.getElementsByTagName('image').length != 0) {
      // console.log('Chat Service : Message contains image key')
      message.imageOrVideoFileKey = _message.getElementsByTagName('image').item(0).innerHTML;
      message.hasImage = true;
      message.hasVideo = false;
    }

    // Example message containing video key
    // 
    //
    // <message xmlns = "jabber:client" 
    //    senderJID = "5cad94410e8a100006265238@mct.com" 
    //    senderProfilePictureID = "c2cadd4aac41576dcebe"
    //    senderName = "Sender Name" 
    //    to = "5ca736b7ff7b04000694ca87@mct.com/5rcievh8i0" 
    //    type = "groupchat" 
    //    from = "5ca737b9ff7b04000694ca95@testroom.mct.com/3C3FD074-B237-47FD-A65F-6C213D3BFD605cad94410e8a100006265238" > 
    //
    //      <body>Text Message</body>
    //      <video xmlns="jabber:client">a6e4031b00b61cdcffa5</video>
    // </message>
    else if (_message.getElementsByTagName('video').length != 0) {
      // console.log('Chat Service : Message contains video key')
      message.imageOrVideoFileKey = _message.getElementsByTagName('video').item(0).innerHTML;
      message.hasImage = false;
      message.hasVideo = true;
    }

    // Example text message
    // 
    //
    // <message xmlns = "jabber:client" 
    //    senderJID = "5cad94410e8a100006265238@mct.com" 
    //    senderProfilePictureID = "c2cadd4aac41576dcebe"
    //    senderName = "Sender Name" 
    //    to = "5ca736b7ff7b04000694ca87@mct.com/5rcievh8i0" 
    //    type = "groupchat" 
    //    from = "5ca737b9ff7b04000694ca95@testroom.mct.com/3C3FD074-B237-47FD-A65F-6C213D3BFD605cad94410e8a100006265238" > 
    //
    //      <body>Text Message</body>
    // </message>
    else {
      message.imageOrVideoFileKey = "";
      message.hasImage = false;
      message.hasVideo = false;
    }
    message.id = messageID;
    message.teamJID = room;
    message.message = _message.getElementsByTagName('body').item(0).innerHTML;//_message.firstChild.textContent;
    // changes for android
    // message.message = _message.getElementsByTagName('body') && _message.getElementsByTagName('body') != null ? _message.getElementsByTagName('body').item(0).innerHTML : "";//_message.firstChild.textContent;
    message.date = date;
    message.seconds = date.unix();
    message.senderName = _message.attributes.senderName ? _message.attributes.senderName.value : "";
    message.profilePictureID = _message.attributes.senderProfilePictureID ? _message.attributes.senderProfilePictureID.value : "";
    // changes for android start
    // if (_message && _message.attributes && _message.attributes.senderName) {
    //   message.senderName = _message.attributes.senderName.value ? _message.attributes.senderName.value : ""
    // } else if (_message && _message.getElementsByTagName('senderName') && _message.getElementsByTagName('senderName') != null) {
    //   message.senderName = _message.getElementsByTagName('senderName').item(0).innerHTML ? _message.getElementsByTagName('senderName').item(0).innerHTML : ""
    // }
    // else {
    //   message.senderName = ""
    // }
    // if (_message && _message.attributes && _message.attributes.senderProfilePictureID) {
    //   message.profilePictureID = _message.attributes.senderProfilePictureID.value ? _message.attributes.senderProfilePictureID.value : ""
    // } else if (_message && _message.getElementsByTagName('senderProfilePictureID') && _message.getElementsByTagName('senderProfilePictureID') != null) {

    //   message.profilePictureID = _message.getElementsByTagName('senderProfilePictureID').item(0).innerHTML ? _message.getElementsByTagName('senderProfilePictureID').item(0).innerHTML : ""
    // }
    // end..
    message.isSender = senderJid == CommonService.getUserJid(this.currentUserID);
    this.storeMessage(message);

    if (senderJid != CommonService.getUserJid(this.currentUserID) || hasDelay || message.hasImage || message.hasVideo) {
      if (this.currentlyViewingTeam !== null && room === CommonService.getTeamJid(this.currentlyViewingTeam._id)) {

        if (!_.isEmpty(messageID)) {
          let isThisMessageDeleted = (await this.getDeletedMessageIds(this.currentlyViewingTeam._id, messageID)).length > 0
          if (isThisMessageDeleted) {
            message = this.makeMessageAsDeleted(message);
          }
        }
        this.transferReceivedMessage(message);
      }
    }
    else if (senderJid == CommonService.getUserJid(this.currentUserID) && this.currentlyViewingTeam !== null && room === CommonService.getTeamJid(this.currentlyViewingTeam._id)) {
      this.refreshChat.next();
    }
  }

  // sendMessage(_message: string, imageOrVideoFileKey: string = ""): Message {

  //   let messageId = this.generateMessageID();
  //   this.connection.send(
  //     $msg({
  //       to: CommonService.getTeamJid(this.currentlyViewingTeam._id),
  //       senderJID: CommonService.getUserJid(this.currentUserID),
  //       senderName: "Admin",
  //       senderProfilePictureID: localStorage.getItem('clubImage'),
  //       type: "groupchat",
  //       messageID: messageId
  //     })
  //       .c('body').t(_message));
  //   return this.getMessageObject(_message, imageOrVideoFileKey, null, messageId);
  // }
  async sendMessage(_message: string, imageOrVideo: File=null, isImage = false): Promise<any> {
    let messageId = this.generateMessageID();
    let filekey
    if (imageOrVideo) {
      filekey = await this.saveFile(imageOrVideo)
    }
    var m = $msg({
      to: CommonService.getTeamJid(this.currentlyViewingTeam._id),
      senderJID: CommonService.getUserJid(this.currentUserID),
      senderName: "Admin",
      senderProfilePictureID: localStorage.getItem('clubImage'),
      type: "groupchat",
      messageID: messageId
    }).c("body").t(_message);
    // custom data
    if (!_.isEmpty(filekey)){
      m.up().c(isImage ? 'image' : 'video').t(filekey)
    }
    m.up().c('detail', { xmlns: 'urn:xmpp:time' })
    m.c("messageID").t(messageId)
    m.up().c("senderJID").t(CommonService.getUserJid(this.currentUserID))
    m.up().c("senderName").t("Admin")
    m.up().c("senderProfilePictureID").t(localStorage.getItem('clubImage'))
    if (!_.isEmpty(filekey)){
      m.c(isImage ? 'image' : 'video').t(filekey)
    }
    // m.up().c("data", { messageID: messageId, senderJID: CommonService.getUserJid(this.currentUserID), senderName: "Admin", senderProfilePictureID: localStorage.getItem('clubImage') });
    this.connection.send(m);
    console.log(m);
  }
  saveFile(file) {
    return new Promise<string>(resolve => {
      this.settingService.saveFile(file).subscribe(
      data => {
          resolve(data.fileKey)
      },
      err => {
          resolve('')
        // console.log("Error uploading chat image");
        this.errorShowService.showRespMesg(JSON.parse(err._body));
        })
    })
  }
  generateMessageID(): string {
    return this.connection.getUniqueId(JSON.parse(localStorage.getItem('profile')).id + "-" + moment().valueOf());//`${JSON.parse(localStorage.getItem('profile')).id}-${moment().valueOf()}-${}`
  }

  // sendImageOrVideoMessage(imageOrVideo: any, isImage: boolean) {

  //   let messageId = this.generateMessageID();
  //   this.settingService.saveFile(imageOrVideo).subscribe(
  //     data => {
  //       var imageKey = data.fileKey;
  //       // console.log("Image file Key " + imageKey);
  //       let ms = $msg({
  //         to: CommonService.getTeamJid(this.currentlyViewingTeam._id),
  //         senderJID: CommonService.getUserJid(this.currentUserID),
  //         senderName: "Admin",
  //         senderProfilePictureID: localStorage.getItem('clubImage'),
  //         type: "groupchat",
  //         messageID: messageId
  //       })
  //         .c('body').t(isImage ? "Image" : "Video")
  //         .up().c(isImage ? 'image' : 'video', { xmlns: 'jabber:client' }).t(imageKey)
  //       ms.up().c('detail', { xmlns: 'urn:xmpp:time' })
  //       ms.c(isImage ? 'image' : 'video',).t(imageKey)
  //       this.connection.send(ms);
  //     },
  //     err => {
  //       // console.log("Error uploading chat image");
  //       this.errorShowService.showRespMesg(JSON.parse(err._body));
  //     },
  //   )
  // }

  getMessageObject(_message: string, imageOrVideoFileKey: string = "", localURL: string = "", id: string): Message {
    var message = new Message();
    message.id = id
    message.teamJID = CommonService.getTeamJid(this.currentlyViewingTeam._id);
    message.message = _message;
    message.imageOrVideoFileKey = imageOrVideoFileKey;
    message.localURL = localURL;
    message.date = moment()
    message.seconds = message.date.unix();
    message.senderName = "Admin";
    message.profilePictureID = localStorage.getItem('clubImage');
    message.isSender = true;
    return message;
  }

  storeMessage(message: Message) {
    this.allMessages.push(message);
    localStorage.setItem("MCTGroupMessages", JSON.stringify(this.allMessages));
  }

  deleteMessage(message: Message): Promise<Message> {
    return new Promise((resolve, reject) => {
      try {
        this.deleteChatMessage(this.currentlyViewingTeam._id, message.id).subscribe(
          data => {
            if (data.statusCode == 201) {
              // console.log("Team ID : ", this.currentlyViewingTeam._id)
              // Send Presence to All other users indicating that a message has been been in this group
              this.connection.send(
                $pres({
                  // The JID of the chat room to join and nick name
                  to: CommonService.getTeamJid(this.currentlyViewingTeam._id) + "/Admin",

                }).c('extension', { type: 'message_deleted', messageId: message.id }));

              resolve(message);
              //resolve(this.makeMessageAsDeleted(message));
              // console.log("Message Deleted");
            }
            else {
              // console.log("Error Deleting Message")
              reject()
            }

          }, err => {
            // console.log("Error Deleting Message")
            reject()
          }
        )
      } catch (e) {
        // console.log("Error Deleting Message")
        reject()
      }
    });

  }

  makeMessageAsDeleted(message: Message): Message {
    message.message = "This Message was deleted"
    message.imageOrVideoFileKey = ""
    message.hasImage = false
    message.hasVideo = false
    message.localURL = ""
    message.isDeleted = true
    return message

  }

  deleteChatMessage(teamID: string, messageId: string) {
    let requestObject = {
      groupId: teamID,
      messageId: messageId
    }
    var respData = CommonService.authReq('api/v1/chat');
    return this.http.post(respData.url, requestObject, { headers: respData.headers }).map(res => res.json());
  }

  getDeletedMessageIds(teamID: string, messageId?: string): Promise<string[]> {
    var respData: any
    if (_.isEmpty(messageId)) {
      respData = CommonService.authReq(`api/v1/chat/${teamID}`);
    }
    else {
      respData = CommonService.authReq(`api/v1/chat/${teamID}/${messageId}`);
    }

    this.http.get(respData.url, { headers: respData.headers }).map(res => res.json()).subscribe(
      data => {

      }
    )

    return new Promise((resolve, reject) => {
      try {
        this.http.get(respData.url, { headers: respData.headers }).map(res => res.json()).subscribe(
          data => {
            if (!_.isEmpty(data.result) && _.isArray(data.result)) {
              let deletedMessageIds = data.result.map((detail) => { return detail.messageId })
              resolve(deletedMessageIds)
            }
            else {
              // console.log("Error Getting Deleted Status")
              resolve([])
            }
          }
        )
      } catch (e) {
        // console.log("Error Getting Deleted Status")
        resolve([])
      }
    });
  }
}

export class Message {
  id: string;
  teamJID: string;
  message: string;
  imageOrVideoFileKey: string;
  localURL: string;
  date: moment.Moment;
  seconds: number;
  isSender: boolean;
  senderName: string;
  profilePictureID: string;
  hasImage: boolean;
  hasVideo: boolean;
  isDeleted: boolean;
}
