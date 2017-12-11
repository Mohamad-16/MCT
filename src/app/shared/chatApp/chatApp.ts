import {Component, OnInit, EventEmitter, Input, Output, ViewChild, ElementRef} from "@angular/core";
import * as moment from 'moment';
import * as $ from 'jquery';
@Component({
    selector : "chat-app",
    templateUrl : "./chatApp.html",
    styleUrls : ['./chatApp.scss']
})
export class ChatApp implements OnInit{
    exampleDate: any;
    hide: boolean;
    valuePush: string = "";
    @Input() value;
    @ViewChild('scrollMe') private myScrollContainer: ElementRef;
constructor(){
}
ngOnInit(){

    this.exampleDate = [
        {
            text: "Hi",
            person: "me",
            time: "Nov 13th, 2017"
        },
        {
            text: "Hi",
            person: "you",
            time: "Nov 13th, 2017"
        },
        {
            text: "Yes tell me",
            person: "me",
            time: "Nov 13th, 2017"
        },
        {
            text: "Where are you",
            person: "you",
            time: "Nov 13th, 2017"
        }
    ]
    this.valuePush = "";
    this.scrollToBottom();
}
  closeWindow($event){
        console.log("Event : " , $event);
        //$event.hide();
      this.hide = true;
   }
   minimizeWindow(){
   // console.log(this.valuePush);
   }
   newValueChat(){
       console.log(this.valuePush);
       if(this.valuePush.length != 0){
           console.log(moment().month());
           this.exampleDate.push({
               text : this.valuePush,
               person: "me",
               time: moment()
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
        } catch(err) { }
    }
}