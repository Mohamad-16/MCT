import { Injectable } from '@angular/core';
import { Strophe } from 'strophe.js';
import { Observable, Subject } from 'rxjs';
import { CommonService } from './commonService'
import * as moment from 'moment';

@Injectable()
export class ChatService {
  private subject = new Subject<any>();
  private connection: Strophe.Connection = null;
  private joined: boolean = false;
  private participants = null;
  private currentUserID: string;
  private team: any;

  transferReceivedMessage(message: Message): void {
    console.log(message);
    this.subject.next(message);
  }

  getMessage(): Observable<Message> {
    return this.subject.asObservable(); 
  }

  setTeam(team) {
    this.team = team;
  }

  constructor() {
    this.currentUserID = JSON.parse(localStorage.getItem('profile')).id;
  }

  connect() {
    if (this.connection === null) {
      this.connection = new Strophe.Connection(CommonService.getChatServerHost());
      console.log("Chat Service : Connect Called");
      this.connection.connect(CommonService.getUserJid(this.currentUserID), this.currentUserID, (status: Strophe.Status) => {
        this.onStatus(status);
      })
    }
    else {
      this.joinRoom()
    }
  }

  onStatus(status: Strophe.Status) {
    if (status === Strophe.Status.CONNECTED) {
      console.log('Connected');
      this.onConnect();
    }
    else if (status === Strophe.Status.ERROR) {
      console.log("Error");
      this.connect();
    }
    else if (status === Strophe.Status.CONNECTING) {
      console.log("Connecting");
    }
    else if (status === Strophe.Status.CONNFAIL) {
      console.log("Connection failed");
      this.connect();
    }
    else if (status === Strophe.Status.AUTHENTICATING) {
      console.log("Authenticated");
    }
    else if (status === Strophe.Status.AUTHFAIL) {
      console.log("Authentication Failed");
    }
    else if (status === Strophe.Status.DISCONNECTED) {
      console.log("Disconnected");
      this.connect();
    }
    else if (status === Strophe.Status.DISCONNECTING) {
      console.log("Disconnecting");
    }
    else if (status === Strophe.Status.ATTACHED) {
      console.log("Attached");
    }
    else {
      console.log("Something else");
    }
  }

  onConnect() {
    this.joined = false;
    this.participants = {};

    this.connection.send($pres().c('priority').t('-1'));

    this.connection.addHandler((presence) => {
      this.onPresence(presence);
      return true;
    }, null, "presence", null, null, null, null);
    this.connection.addHandler((message) => {
      this.onMessage(message);
      return true;
    }, null, "message", "groupchat", null, null, null);

    this.joinRoom();
  }

  joinRoom() {
    this.connection.send(
      $pres({
        to: CommonService.getTeamJId(this.team._id) + "/Admin"
      }).c('x', { xmlns: "http://jabber.org/protocol/muc" }));
  }

  disconnect() {
    if (this.connection) {
      this.connection.disconnect(null);
      this.connection.reset();
    }
  }

  onPresence(presence: any) {
    var from = presence.attributes.from.value;
    var room = Strophe.getBareJidFromJid(from);

    if (room === CommonService.getTeamJId(this.team._id)) {
      if (presence.attributes.type) {
        if (presence.attributes.type.value == 'error' && !this.joined) {
          console.log('Error joining room');
          this.connection.disconnect("Cannot Join Room");
        }
        else if (presence.attributes.type.value != 'error' && !this.joined) {
          if ($(presence).find("status[code='110']").length > 0) {
            this.roomJoined();
          }
        }
      }
    }
  }

  onMessage(_message: any) {
    console.log("Message Received");
    var from = _message.attributes.from.value;
    var room = Strophe.getBareJidFromJid(from);
    console.log(_message);
    var senderJid = _message.attributes.senderJID ? _message.attributes.senderJID.value : "";
    var timeStamp = 'Today ' + moment().format('hh:mm A').toString();

    var hasDelay = false;
    if (_message.getElementsByTagName('delay').length != 0) {
      var date = moment(_message.getElementsByTagName('delay').item(0).attributes.stamp.value)
      if(date.isSame(moment(),'day')) {
        console.log('Today');
        timeStamp = 'Today ' + moment().format('hh:mm A').toString();
      }
      else {
        timeStamp = date.format('DD MMM YYYY hh:mm A').toString();
      }
      
      hasDelay = true;
    }

    if (senderJid != CommonService.getUserJid(this.currentUserID) || hasDelay) {
      var message = new Message();
      message.message = _message.firstChild.textContent;
      message.imageOrVideoFileKey = "";
      message.date = timeStamp
      message.senderName = _message.attributes.senderName ? _message.attributes.senderName.value : "";
      message.profilePictureID = _message.attributes.senderProfilePictureID ? _message.attributes.senderProfilePictureID.value : "";
      if (room === CommonService.getTeamJId(this.team._id)) {
        if (senderJid == CommonService.getUserJid(this.currentUserID)) {
          message.isSender = true;
        }
      }
      this.transferReceivedMessage(message);
    }
  }

  sendMessage(message: string) {
    this.connection.send($msg());
    this.connection.send(
      $msg({
        to: CommonService.getTeamJId(this.team._id),
        senderJID: CommonService.getUserJid(this.currentUserID),
        senderName: "Admin",
        senderProfilePictureID: localStorage.getItem('clubImage'),
        type: "groupchat"
      }).c('body').t(message));
  }

  roomJoined() {
    this.joined = true;
    console.log('Room joined');
  }
}

export class Message {
  message: String;
  imageOrVideoFileKey: String;
  date: String;
  isSender: Boolean;
  senderName: String;
  profilePictureID: String;
}
