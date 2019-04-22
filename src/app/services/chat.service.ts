import { Injectable } from '@angular/core';
import { Strophe } from 'strophe.js';
import { Observable, Subject } from 'rxjs';
import { CommonService } from './commonService'
import * as moment from 'moment';
import { SettingService } from './settingService'
import { ErrorshowService } from '../services/error_show.service';

@Injectable()
export class ChatService {
  private subject = new Subject<any>();
  private connection: Strophe.Connection = null;
  private currentUserID: string;
  private currentlyViewingTeam: any = null;
  private teams: Array<any> = [];
  private allMessages: Array<Message> = [];

  constructor(public settingService: SettingService, public errorShowService: ErrorshowService) {
    localStorage.removeItem("MCTGroupMessages");
    this.currentUserID = JSON.parse(localStorage.getItem('profile')).id;
    if (localStorage.getItem("MCTGroupMessages") !== null) {
      this.allMessages = JSON.parse(localStorage.getItem("MCTGroupMessages"));
    }
  }

  transferReceivedMessage(message: Message): void {
    this.subject.next(message);
  }

  getStoredMessages(team: any): Message[] {
    this.currentlyViewingTeam = team;
    return this.allMessages
      .filter(message => message.teamJID == CommonService.getTeamJid(team._id))
      .sort((message1, message2) => (message1.date.valueOf() - message2.date.valueOf()))
      .map(function (message) {
        message.date = moment(message.date);
        return message;
      });
  }

  getMessage(): Observable<Message> {
    return this.subject.asObservable();
  }

  connect(teams: any) {

    this.teams = teams;
    if (this.connection === null) {
      this.connection = new Strophe.Connection(CommonService.getChatServerHost(), { keepalive: true });
      console.log("Chat Service : Establishing connection to Chat Server...");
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
      console.log('Chat Service : Connected.');
      this.onConnect();
    }
    else if (status === Strophe.Status.ERROR) {
      console.log("Chat Service : Error.");
    }
    else if (status === Strophe.Status.CONNECTING) {
      console.log("Chat Service : Connecting...");
    }
    else if (status === Strophe.Status.CONNFAIL) {
      console.log("Chat Service : Connection failed.");
    }
    else if (status === Strophe.Status.AUTHENTICATING) {
      console.log("Chat Service : Authenticating...");
    }
    else if (status === Strophe.Status.AUTHFAIL) {
      console.log("Chat Service : Authentication Failed.");
    }
    else if (status === Strophe.Status.DISCONNECTED) {
      console.log("Chat Service : Disconnected.");
      // Reconnect
      this.connection.reset();
      this.connection = null;
      this.connect(this.teams);
    }
    else if (status === Strophe.Status.DISCONNECTING) {
      console.log("Chat Service : Disconnecting...");
    }
    else if (status === Strophe.Status.ATTACHED) {
      console.log("Chat Service : Attached...");
    }
    else {
      console.log("Chat Service : Something happened while connecting.");
    }
  }

  onConnect() {

    this.connection.send($pres().c('priority').t('-1'));

    this.connection.addHandler((presence) => {
      this.onPresence(presence);
      return true;
    }, null, "presence", null, null, null, null);
    this.connection.addHandler((message) => {
      this.onMessage(message);
      return true;
    }, null, "message", "groupchat", null, null, null);

    this.joinRooms();
  }

  joinRooms() {

    for (let team of this.teams) {
      var secondsSinceLastMessage = this.getLastMessageSeconds(team);
      console.log("Seconds Since Last Message " + secondsSinceLastMessage)
      console.log("Sending Presence for joining room - " + CommonService.getTeamJid(team._id));
      if (secondsSinceLastMessage == 0) {
        this.connection.send(
          $pres({
            to: CommonService.getTeamJid(team._id) + "/Admin"
          })
            .c('x', { xmlns: "http://jabber.org/protocol/muc" }));
      }
      else {
        this.connection.send(
          $pres({
            to: CommonService.getTeamJid(team._id) + "/Admin"
          })
            .c('x', { xmlns: "http://jabber.org/protocol/muc" })
            .c('history', { seconds: secondsSinceLastMessage.toString() }));
      }
    }

  }

  getLastMessageSeconds(team): number {
    var messages = this.allMessages
      .filter(message => message.teamJID == CommonService.getTeamJid(team._id))
      .sort((message1, message2) => (moment(message2.date).unix() - moment(message1.date).unix()));
    if (messages.length != 0) {
      console.log("Last message in " + team.name + " " + messages[0].message);
      return moment().unix() - moment(messages[0].date).unix();
    }
    return 0;
  }

  disconnect() {
    if (this.connection) {
      this.connection.disconnect(null);
      this.connection.reset();
      this.connection = null;
    }
  }

  onPresence(presence: any) {
    var from = presence.attributes.from.value;
    var room = Strophe.getBareJidFromJid(from);

    if (presence.attributes.type) {
      if (presence.attributes.type.value == 'error') {
        console.log('Chat Service : Error joining room');
        this.connection.disconnect("Cannot Join Room");
      }
      else {
        if ($(presence).find("status[code='110']").length > 0) {
          console.log('Chat Service : Room joined - ' + room);
        }
      }
    }
    else {
      if ($(presence).find("status[code='110']").length > 0) {
        console.log('Chat Service : Room joined - ' + room);
      }
    }

  }

  onMessage(_message: any) {
    console.log("Chat Service : Message Received");
    var from = _message.attributes.from.value;
    var room = Strophe.getBareJidFromJid(from);
    var senderJid = _message.attributes.senderJID ? _message.attributes.senderJID.value : "";
    var date = moment();
    var hasDelay = false;
    if (_message.getElementsByTagName('delay').length != 0) {
      date = moment(_message.getElementsByTagName('delay').item(0).attributes.stamp.value);
      hasDelay = true;
    }
    var message = new Message();
    if (_message.getElementsByTagName('image').length != 0) {
      console.log('Chat Service : Message contains image key')
      message.imageOrVideoFileKey = _message.getElementsByTagName('image').item(0).innerHTML;
      message.hasImage = true;
      message.hasVideo = false;
    }
    else if (_message.getElementsByTagName('video').length != 0) {
      console.log('Chat Service : Message contains video key')
      message.imageOrVideoFileKey = _message.getElementsByTagName('video').item(0).innerHTML;
      message.hasImage = false;
      message.hasVideo = true;
    }
    else {
      message.imageOrVideoFileKey = "";
      message.hasImage = false;
      message.hasVideo = false;
    }

    message.teamJID = room;
    message.message = _message.firstChild.textContent;
    message.date = date;
    message.seconds = date.unix();
    message.senderName = _message.attributes.senderName ? _message.attributes.senderName.value : "";
    message.profilePictureID = _message.attributes.senderProfilePictureID ? _message.attributes.senderProfilePictureID.value : "";
    message.isSender = senderJid == CommonService.getUserJid(this.currentUserID);
    this.storeMessage(message);

    if (senderJid != CommonService.getUserJid(this.currentUserID) || hasDelay) {
      if (this.currentlyViewingTeam !== null && room === CommonService.getTeamJid(this.currentlyViewingTeam._id)) {
        this.transferReceivedMessage(message);
      }
    }
  }

  sendMessage(_message: string, imageOrVideoFileKey: string = ""): Message {
    this.connection.send(
      $msg({
        to: CommonService.getTeamJid(this.currentlyViewingTeam._id),
        senderJID: CommonService.getUserJid(this.currentUserID),
        senderName: "Admin",
        senderProfilePictureID: localStorage.getItem('clubImage'),
        type: "groupchat"
      })
        .c('body').t(_message));
    return this.getMessageObject(_message, imageOrVideoFileKey);
  }

  sendImageOrVideoMessage(imageOrVideo: any, isImage: boolean) {
    this.settingService.saveFile(imageOrVideo).subscribe(
      data => {
        var imageKey = data.fileKey;
        console.log("Image file Key " + imageKey);
        this.connection.send(
          $msg({
            to: CommonService.getTeamJid(this.currentlyViewingTeam._id),
            senderJID: CommonService.getUserJid(this.currentUserID),
            senderName: "Admin",
            senderProfilePictureID: localStorage.getItem('clubImage'),
            type: "groupchat"
          })
            .c('body').t(isImage ? "Image" : "Video").up().c(isImage ? 'image' : 'video').t(imageKey));
      },
      err => {
        console.log("Error uploading chat image");
        this.errorShowService.showRespMesg(JSON.parse(err._body));
      },
    )
  }

  getMessageObject(_message: string, imageOrVideoFileKey: string = "", localURL: string = ""): Message {
    var message = new Message();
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
}

export class Message {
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
}
