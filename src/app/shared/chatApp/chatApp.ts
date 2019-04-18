import {Component, OnInit, EventEmitter, Input, Output, ViewChild, ElementRef} from "@angular/core";
import { Subscription } from 'rxjs/Subscription';
import * as moment from 'moment';
import * as $ from 'jquery';
import { ChatRefreshService } from "../../services/chatRefreshService";
import { ChatService, Message } from "../../services/chat.service"

@Component({
    selector : "chat-app",
    templateUrl : "./chatApp.html",
    styleUrls : ['./chatApp.scss']
})

export class ChatApp implements OnInit{
    exampleDate: any;
    removeChat: boolean;
    valuePush: string = "";
    showIcon: boolean = true;
    headerPerson: string = "";
    subscription: Subscription;
    messageSubscription: Subscription;
    showChat : boolean = false;
    initial = '';
    objValue : any;
    @Input() value;
    img: string;
    online: boolean = false;
    @ViewChild('scrollMe') private myScrollContainer: ElementRef;

    constructor(public chatRefreshService: ChatRefreshService, public chatService: ChatService){
    //this.objValue = this.value;
    this.subscription = this.chatRefreshService.getRefresh().subscribe(message=>{
        console.log("Team ID " + JSON.stringify(message));
        this.chatService.team = message;
        this.chatService.connect();
        this.headerPerson = message.name;
        this.setChatObject(message);
        this.showChat = true;
        this.exampleDate = []
        if (this.messageSubscription) {
            this.messageSubscription.unsubscribe();
        }
        this.messageSubscription = this.chatService.getMessage().subscribe(message => {
            this.exampleDate.push({
                text : message.message,
                person: message.isSender ? "me" : "you",
                time: message.date//moment().toString().slice(0,15)
            })
            this.scrollToBottom();
        })
    })

    
}

ngOnInit(){
    this.valuePush = "";
    this.scrollToBottom();
}
setChatObject(mes){
        console.log(mes);
        this.headerPerson = mes.name;
        this.initial = mes.Fletter;
        this.img=mes.imgUrl;
}
  closeWindow($event){
        //console.log("Event : " , $event);
      //this.removeChat = true;
      this.showChat = false;
   }
   minimizeWindow(){
        $('.chat-body').removeClass('chat-body-height-300');
        $('.chat-body').addClass('chat-body-height-0');
       this.showIcon = false;
   }
    maximizeWindow(){
        $('.chat-body').removeClass('chat-body-height-0');
        $('.chat-body').addClass('chat-body-height-300');
        this.showIcon = true;

    }
   newValueChat(){
       if(this.valuePush.length != 0){
           this.exampleDate.push({
               text : this.valuePush,
               person: "me",
               time: moment().toString().slice(0,15)
           })
       }
       this.valuePush = "";
      //  //$('#footer-div').scrollTop($('#body-div')[0].scrollHeight);
      // // $('#body-div').scrollTop($('#footer-div')[0].scrollHeight);
      //  $('#body-div').scrollTop = $('#body-div').scrollHeight;
   }
    ngAfterViewChecked() {
        this.scrollToBottom();
    }
    scrollToBottom(): void {
        try {
            this.myScrollContainer.nativeElement.scrollTop = this.myScrollContainer.nativeElement.scrollHeight;
        } catch(err) { console.log(err); }
    }
}