import { Component, Input, Output, OnInit, EventEmitter } from "@angular/core";
import { FileReaderEvent } from '../../interface/fileReader.interface';
import { MapService } from '../../services/errMapServices/errMapService';
import { REGEX } from '../../services/regx.service';
import { MESSAGES } from '../../services/messages/messages.services';
import * as $ from 'jquery';
import * as _ from 'underscore';
import { environment } from "environments/environment";
@Component({
    selector: 'text-area',
    templateUrl: 'textarea.component.html',
    styleUrls: ['textarea.component.scss']
})
export class TextareaComponent implements OnInit {
    @Output() eventEmitText: EventEmitter<any> = new EventEmitter();
    @Output() eventCancelText: EventEmitter<any> = new EventEmitter();
    // @Input() Comment: any;
    @Input() list: any;
    @Input() feedIndex: any;
    @Input() listIndex: any;
    @Input() listOfFeeds: any;

    @Input() isEdit: boolean = false;
    @Input() commentData: any

    FileType: any = ['jpg', 'jpeg', 'png', 'tif', 'tiff', 'gif', 'bmp', 'eps', 'raw', 'cr2', 'nef', 'orf', 'sr2', "mp4", "avi", "m4v", "mov", "webm"];

    FileSize: any = [5, 20];
    comment: string;
    userComment: any = [];
    uploadImages: any = [];
    imageDetails: any;
    errorMap: any;
    eventImage: any;

    rootUrl: string = environment.apiHost;

    constructor() {
        this.errorMap = new MapService();
        //debugger;
    }

    ngOnInit() {
        if (this.isEdit && this.commentData) {
            this.comment = this.commentData.commentText
        }

    }
    addMyComment1(event: any): void {
        //console.log(this.list);
        //console.log(this.feedIndex);
        this.userComment[this.feedIndex] = this.userComment[this.feedIndex] ? this.userComment[this.feedIndex] : '';
        var imageDetails1 = this.imageDetails;
        var list1 = this.list;
        var feedIndex1 = this.feedIndex;
        var comment1 = this.userComment[this.feedIndex];
        var image1 = this.listOfFeeds[this.feedIndex].preview;
        var imageEvent = this.eventImage;
        this.errorMap = new MapService();
        var regexp_empty = new RegExp(REGEX.replaceEmpty);
        this.userComment[this.feedIndex] = this.userComment[this.feedIndex] ? this.userComment[this.feedIndex] : '';
        this.userComment[this.feedIndex] = this.userComment[this.feedIndex].replace(regexp_empty, '');
        if (!this.userComment[this.feedIndex] && this.userComment[this.feedIndex] == '' && !image1) {
            this.errorMap.put("commentBox" + this.feedIndex, MESSAGES.msg["ERR17"]);
        }
        else {
            if (image1) {
                this.eventEmitText.emit({ list1, feedIndex1, comment1, image1, imageEvent });
                this.listOfFeeds[this.feedIndex].preview = "";
            } else {
                this.eventEmitText.emit({ list1, feedIndex1, comment1 });
            }

            // this.imageDetails[this.feedIndex]
            this.userComment[this.feedIndex] = '';
        }
    }

    saveMyComment() {
        this.commentData.commentText = this.comment.replace(/^\s+|\s+$/g, '')
        this.eventEmitText.emit(this.commentData)
    }

    cancel() {
        this.eventCancelText.emit()
    }

    uploadImage1(res: any): void {
        console.log("upload image -->");

        var event = res
        this.errorMap = new MapService();
        var reader = new FileReader();
        reader.onload = (e: FileReaderEvent) => {
            this.imageDetails = e;
            this.listOfFeeds[this.feedIndex].preview = e.target.result;
            console.log("vent.target.files[0] --imageDetails", e.target.result, this.imageDetails);

        };
        reader.readAsDataURL(event.target.files[0]);

        this.eventImage = event.target.files[0];
    }
    /*
     Remove the image
     */
    removeImage(): void {
        this.listOfFeeds[this.feedIndex].preview = "";
    }

}