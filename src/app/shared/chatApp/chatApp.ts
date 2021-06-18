import { Component, OnInit, Input, OnDestroy, AfterViewChecked, ViewChild, ElementRef } from "@angular/core";
import { Subscription } from 'rxjs/Subscription';
import * as moment from 'moment';
import * as $ from 'jquery';
import { ChatRefreshService } from "../../services/chatRefreshService";
import { ChatService, Message } from "../../services/chat.service"
import { environment } from '../../../environments/environment';
import { FileReaderEvent } from "../../interface/fileReader.interface";

@Component({
    selector: "chat-app",
    templateUrl: "./chatApp.html",
    styleUrls: ['./chatApp.scss']
})

export class ChatApp implements OnInit, OnDestroy, AfterViewChecked {
    @ViewChild('scrollMe') private myScrollContainer: ElementRef;
    chatMessages: Message[];
    messageText: string = "";
    showIcon: boolean = true;
    teamName: string = "";
    subscription: Subscription;
    messageSubscription: Subscription;
    chatRefreshSubscription: Subscription;
    showChat: boolean = false;
    initial = '';
    img: string;
    online: boolean = false;
    chatImageTypes = [ 'jpg', 'jpeg', 'png', 'tif', 'tiff',  'gif',  'bmp', 'eps', 'raw', 'cr2', 'nef', 'orf', 'sr2', "mp4", "avi", "m4v", "mov", "flv"];
    chatImageSizes: any = [10, 20];
    shouldScrollToBottom: boolean = false;
    preview = null
    isImage = false
    file :File 
    constructor(public chatRefreshService: ChatRefreshService, public chatService: ChatService) { }


    ngOnDestroy() {
        if (this.subscription) {
            this.subscription.unsubscribe();
        }

        if (this.messageSubscription) {
            this.messageSubscription.unsubscribe();
        }

        if (this.chatRefreshSubscription) {
            this.chatRefreshSubscription.unsubscribe();
        }
    }

    ngAfterViewChecked() {

        if (this.shouldScrollToBottom) {
            this.shouldScrollToBottom = false;
            this.scrollToBottom();
        }
    }

    scrollToBottom(): void {
        try {
            this.myScrollContainer.nativeElement.scrollTop = this.myScrollContainer.nativeElement.scrollHeight;
        } catch (err) { }
    }

    ngOnInit() {
        this.chatMessages = []
        this.messageText = "";

        this.subscription = this.chatRefreshService.getRefresh().subscribe(async team => {
            console.log("Team ID " + JSON.stringify(team));
            this.chatMessages = []
            this.setChatObject(team);
            this.showChat = true;
            // Getting already stored messages of the current selected team
            this.chatMessages = await this.chatService.getMessages(team);
            console.log(this.chatMessages)
            this.shouldScrollToBottom = true
            if (this.messageSubscription) {
                this.messageSubscription.unsubscribe();
            }
            if (this.chatRefreshSubscription) {
                this.chatRefreshSubscription.unsubscribe();
            }

            // Subscription for receiving future incoming messages
            this.messageSubscription = this.chatService.getNewMessageObserver().subscribe(message => {
                this.chatMessages.push(message);
                this.shouldScrollToBottom = true;
            })

            //Subscription for refreshing chat on receiving new presence
            this.chatRefreshSubscription = this.chatService.getRefreshChatObserver().subscribe(async refresh => {
                this.chatMessages = await this.chatService.getMessages(team);
                this.shouldScrollToBottom = true;
            })
        })
    }

    setChatObject(team) {
        // console.log(team);
        this.teamName = team.name;
        this.initial = team.Fletter;
        this.img = team.imgUrl;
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
    removeAttachment(){
        this.file= null
        this.preview=null 
    }
    // For sending text message
    sendMessage() {
        if (this.messageText.trim().length != 0) {
           this.chatService.sendMessage(this.messageText,this.file,this.isImage)
            this.shouldScrollToBottom = true;
        }else if(this.file) {
            this.chatService.sendMessage(this.isImage?"Image":"Video",this.file,this.isImage)
        }
        this.removeAttachment()
        this.messageText = "";
    }

    getTimeStampString(date:Date|moment.Moment): string {

        if (date) {
            date = moment(date)
            if (date.isSame(moment(), 'day')) {
                return 'Today ' + date.format('hh:mm A').toString();
            }
            else if (date.isSame(moment().subtract(1, 'days'), 'day')) {
                return 'Yesterday ' + date.format('hh:mm A').toString();
            }
            else {
                return date.format('DD MMM YYYY hh:mm A').toString();
            }
        }
        return ""
    }

    navigateToChatImage(message: Message) {
        window.open(this.getImageOrVideoUrl(message));
    }

    getImageOrVideoUrl(message: Message): string {
        // If the message contains local url return that.
        if (message.localURL != null && message.localURL != "") {
            return message.localURL;
        }
        // else return the image or video file key of that message
        else {
            return environment.apiHost + 'file/' + message.imageOrVideoFileKey + '?authorization=' + localStorage.getItem('authorization') + '&docType=USER'
        }
    }

    sendImageOrVideoMessage(event: any) {
        var reader = new FileReader();
        this.file  = event.target.files[0]
        reader.onload = (e) => {
            var isImage = (reader.result as string).includes("data:image");
            this.isImage = isImage
            this.preview = reader.result
        };
        reader.readAsDataURL(event.target.files[0]);
        // console.log("File type " + event.target.files[0].docType)
    }

    async deleteMessage(message: Message) {
        //message =
        await this.chatService.deleteMessage(message);
        // console.log("Delete ===")
    }

}

