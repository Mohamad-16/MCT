import { Component, Input, Output, OnInit, EventEmitter, ElementRef, ViewChild } from "@angular/core";
import { FileReaderEvent } from '../../interface/fileReader.interface';
import { MapService } from '../../services/errMapServices/errMapService';
import { REGEX } from '../../services/regx.service';
import { MESSAGES } from '../../services/messages/messages.services';
import * as _ from 'underscore';
import { environment } from "environments/environment";
import * as Quill from "quill";
import "quill-mention";
import { AthleteService } from '../../services/athleteService'
import _Quill from 'quill';
import * as $ from "jquery";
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
    fileSizes: any = [20, 400];
    comment: string;
    userComment: any = [];
    uploadImages: any = [];
    imageDetails: any;
    errorMap: any;
    eventImage: any;

    rootUrl: string = environment.apiHost;

    @ViewChild('commentEditorId') commenteditorIdRef: ElementRef;

    quill1: any = Quill;
    html: any;
    test: boolean;
    temp: any;
    QuillEditorComponent: any;
    peopleToTag: any = [];
    toolbarOptions = [
        ['bold', 'italic', 'underline', 'strike'],        // toggled buttons
        ['blockquote', 'code-block'],
        [{ 'list': 'ordered' }, { 'list': 'bullet' }],
        [{ 'direction': 'rtl' }],                         // text direction
        [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
        [{ 'color': [] }, { 'background': [] }],          // dropdown with defaults from theme
        [{ 'font': [] }],
        [{ 'align': [] }],

        ['clean']                                         // remove formatting button
    ];
    quill: any;
    @Input() commentType = false
    feedid: any;
    usersTagged: any = [];
    constructor(private athleteService: AthleteService) {
        this.errorMap = new MapService();
        //debugger;
    }

    ngOnInit() {
        if (this.isEdit && this.commentData) {
            this.comment = this.commentData.commentText
        }
        this.feedid = "5fa004bf49021d000620656d"
        // console.log("list", this.list);

    }
    ngAfterViewInit() {
        // console.log("=====>test", this.commenteditorIdRef.nativeElement);
        // console.log("this.commenteditorIdRef.nativeElemen", this.commenteditorIdRef.nativeElement);
        if (this.isEdit && this.commentData) {
            this.commenteditorIdRef.nativeElement.innerHTML = this.commentData.commentText
        }

        // this.commenteditorIdRef.nativeElement = this.userComment[this.feedIndex]
        this.feedid = this.list._id
        this.quill = new Quill(this.commenteditorIdRef.nativeElement, {

            formats: ["mention"],
            modules: {
                // toolbar: this.toolbarOptions,
                mention: {
                    allowedChars: /^[A-Za-z\sÅÄÖåäö]*$/,
                    mentionDenotationChars: ["@", "#"],
                    listItemClass: 'ql-mention-list-item',
                    mentionContainerClass: 'ql-mention-list-container',
                    mentionListClass: 'ql-mention-list',
                    source: async (searchTerm, renderList) => {
                        const matchedPeople = await this.suggestPeople(searchTerm, this.feedid);
                        console.log("matchedPeople", matchedPeople);

                        renderList(matchedPeople);
                    },
                    // onSelect: async (item, insertItem) => {
                    //     console.log("onSelect item", item.value);
                    //     console.log("onSelect insertitem", insertItem);
                    // }
                }

            }
        });

    }

    onSelectionChanged(event) {
        console.log(event);

    }
    async suggestPeople(searchTerm, feedId) {


        var reqobj = {
            feedId: feedId,
            searchKey: searchTerm
        }
        console.log("call", reqobj, this.userComment[this.feedIndex]);
        return new Promise((resolve) => {
            try {

                this.athleteService.getTaggingUser(reqobj).subscribe(res => {
                    // console.log(res.result);
                    this.peopleToTag = []
                    res.result.forEach(element => {
                        var obj = {
                            id: element._id,
                            value: element.name
                        }
                        this.peopleToTag.push(obj)
                    });

                    resolve(this.peopleToTag)
                },
                    err => {
                        let showerror = JSON.parse(err._body);

                        console.log("tagging user error", showerror);
                    });
            }
            catch (e) {
                resolve([])
            }
        });
    }

    addMyComment1(event: any): void {

        var array = jQuery.makeArray($(this.quill.root.innerHTML).find('span[class="mention"]'));
        var usersTaggedAray = array.map((element) => (element.dataset.id))
        // usersTaggedAray.forEach((e) => (this.list.usersTagged.push(e)))
        console.log("result temp1", usersTaggedAray);
        console.log("this.quill.root.innerHTML", this.quill.root.innerText)
        this.userComment[this.feedIndex] = this.userComment[this.feedIndex] ? this.userComment[this.feedIndex] : this.quill.root.innerHTML;
        this.quill.root.innerHTML = ''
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
                this.eventEmitText.emit({ list1, feedIndex1, comment1, image1, imageEvent, usersTaggedAray });
                this.listOfFeeds[this.feedIndex].preview = "";
            } else if (this.quill.getText().trim().length != 0 || usersTaggedAray.length != 0) {
                this.eventEmitText.emit({ list1, feedIndex1, comment1, usersTaggedAray });
            }

            // this.imageDetails[this.feedIndex]
            this.userComment[this.feedIndex] = '';
        }
    }

    saveMyComment() {

        var array = jQuery.makeArray($(this.quill.root.innerHTML).find('span[class="mention"]'));
        var usersTaggedArray = array.map((element) => (element.dataset.id))
        // usersTaggedAray.forEach((e) => (this.list.usersTagged.push(e)))
        console.log("result temp1", usersTaggedArray);
        // this.commentData.commentText = this.comment.replace(/^\s+|\s+$/g, '')
        this.commentData.commentText = this.quill.root.innerHTML
        var commentEdited = {
            commentData: this.commentData,
            usersTaggedArray: usersTaggedArray
        }
        // this.eventEmitText.emit(this.commentData)
        if (this.quill.getText().trim().length != 0) {
            this.eventEmitText.emit(commentEdited)
        }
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
            // console.log("vent.target.files[0] --imageDetails", e.target.result, this.imageDetails);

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