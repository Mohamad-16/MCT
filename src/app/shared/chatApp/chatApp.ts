import { Component, OnInit, Input } from "@angular/core";
import { Subscription } from 'rxjs/Subscription';
import * as moment from 'moment';
import * as $ from 'jquery';
import { ChatRefreshService } from "../../services/chatRefreshService";
import { ChatService } from "../../services/chat.service"

@Component({
    selector: "chat-app",
    templateUrl: "./chatApp.html",
    styleUrls: ['./chatApp.scss']
})

export class ChatApp implements OnInit {
    chatMessages: any;
    messageText: string = "";
    showIcon: boolean = true;
    headerPerson: string = "";
    subscription: Subscription;
    messageSubscription: Subscription;
    showChat: boolean = false;
    initial = '';
    //@Input() value;
    img: string;
    online: boolean = false;

    constructor(public chatRefreshService: ChatRefreshService, public chatService: ChatService) {

        this.subscription = this.chatRefreshService.getRefresh().subscribe(message => {
            console.log("Team ID " + JSON.stringify(message));
            this.chatService.setTeam(message);
            this.chatService.connect();
            this.headerPerson = message.name;
            this.setChatObject(message);
            this.showChat = true;
            this.chatMessages = []
            if (this.messageSubscription) {
                this.messageSubscription.unsubscribe();
            }
            this.messageSubscription = this.chatService.getMessage().subscribe(message => {
                this.chatMessages.push({
                    sender: message.senderName,
                    text: message.message,
                    person: message.isSender ? "me" : "you",
                    time: message.date//moment().toString().slice(0,15)
                });
            })

        })


    }

    ngOnInit() {
        this.chatMessages = []
        this.messageText = "";
    }
    setChatObject(mes) {
        console.log(mes);
        this.headerPerson = mes.name;
        this.initial = mes.Fletter;
        this.img = mes.imgUrl;
    }
    closeWindow() {
        this.showChat = false;
    }
    minimizeWindow() {
        $('.chat-body').removeClass('chat-body-height-300');
        $('.chat-body').addClass('chat-body-height-0');
        this.showIcon = false;
    }
    maximizeWindow() {
        $('.chat-body').removeClass('chat-body-height-0');
        $('.chat-body').addClass('chat-body-height-300');
        this.showIcon = true;

    }
    sendMessage() {
        if (this.messageText.length != 0) {
            this.chatMessages.push({
                text: this.messageText,
                person: "me",
                time: 'Today ' + moment().format('hh:mm A').toString()
            })
            this.chatService.sendMessage(this.messageText);
        }
        this.messageText = "";
    }
}

