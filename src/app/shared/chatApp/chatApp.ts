import { Component, OnInit, Input } from "@angular/core";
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

export class ChatApp implements OnInit {

    chatMessages: Message[];
    messageText: string = "";
    showIcon: boolean = true;
    teamName: string = "";
    subscription: Subscription;
    messageSubscription: Subscription;
    showChat: boolean = false;
    initial = '';
    img: string;
    online: boolean = false;
    chatImageTypes = ["jpg", "gif", "bmp", "png", "jpeg", "mp4", "avi", "m4v", "mov", "flv"];
    chatImageSizes: any = [10, 20];

    constructor(public chatRefreshService: ChatRefreshService, public chatService: ChatService) {

        this.subscription = this.chatRefreshService.getRefresh().subscribe(team => {
            console.log("Team ID " + JSON.stringify(team));
            this.setChatObject(team);
            this.showChat = true;
            // Getting already stored messages of the current selected team
            this.chatMessages = this.chatService.getStoredMessages(team);
            if (this.messageSubscription) {
                this.messageSubscription.unsubscribe();
            }
            // Subscription for receiving future incoming messages
            this.messageSubscription = this.chatService.getMessage().subscribe(message => {
                this.chatMessages.push(message);
            })
        })

    }

    ngOnInit() {
        this.chatMessages = []
        this.messageText = "";
    }

    setChatObject(team) {
        console.log(team);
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

    // For sending text message
    sendMessage() {
        if (this.messageText.trim().length != 0) {
            this.chatMessages.push(this.chatService.sendMessage(this.messageText))
        }
        this.messageText = "";
    }

    getTimeStampString(date: moment.Moment): string {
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
        reader.onload = (e: FileReaderEvent) => {
            console.log("Image/Video Chosen")
            // If the selected file content contains "date:image", we consider it as an image else a video.
            var isImage = e.target.result.includes("data:image");
            console.log('Image ' + isImage);
            var message = this.chatService.getMessageObject(isImage ? "Image" : "Video", "", e.target.result);
            message.hasImage = isImage;
            message.hasVideo = !isImage;
            console.log(message);
            this.chatMessages.push(message);
            this.chatService.sendImageOrVideoMessage(event.target.files[0], isImage);
        };
        reader.readAsDataURL(event.target.files[0]);
        console.log("File type " + event.target.files[0].docType)
    }

}

