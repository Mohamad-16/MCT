import { NgModule, Component, ViewChild, Output, ElementRef, Input, EventEmitter, AfterViewInit } from '@angular/core';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import * as _ from 'underscore';
import { FileReaderEvent } from "../interface/fileReader.interface";
import { MapService } from '../services/errMapServices/errMapService';
import { MESSAGES } from "../services/messages/messages.services";
import { REGEX } from "../services/regx.service";
//import { NewFeedComponent} from "./newFeed.Component";
import { SettingService } from '../services/settingService';
import { TeamService } from '../services/team.service';
import { ErrorshowService } from '../services/error_show.service';
// import { DomSanitizer } from '@angular/platform-browser';
import { Pipe, PipeTransform } from "@angular/core";
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs/Observable';
import { element } from 'protractor';
// import { Quill } from 'quill';
import * as Quill from "quill";
import "quill-mention";
// import { import } from 'quill';
import { ChangeDetectorRef } from '@angular/core';
import { QuillEditorComponent } from 'ngx-quill-editor/quillEditor.component';
import * as $ from "jquery";
import { AthleteService } from '../services/athleteService'
@Component({
    selector: "new_feed",
    templateUrl: "newFeedDialouge.html"
})

export class NewFeedModel {
    dialogRef: MdDialogRef<NewFeedComponent>;
    lastCloseResult: string;
    component: string;
    config: MdDialogConfig = {
        disableClose: false,
        height: '600px',
        width: '900px',
        position: {
            top: '',
            bottom: '',
            left: '',
            right: ''
        }
    };
    apiLoader: any;

    @Input() selectedLocation?: any;
    @Input() feedData?: any;
    @Input() isEdit: boolean = false;
    @Output() emitfun = new EventEmitter();


    ngOnInit() {

    }

    constructor(public dialog: MdDialog, private ErrorshowService: ErrorshowService) {
        this.logAmplitudeEvent('ADMIN_NEWs_FEED_VISIT');
    }

    //log amplitude event 
    logAmplitudeEvent(eventName): void {
        let amplitudeData = {
            eventName: eventName,
            eventProperties: {}
        }
        this.ErrorshowService.logAmplitudeEvent(amplitudeData);
    };

    openExportModel() {
        this.config.data = {
            isEdit: this.isEdit,
            feedData: this.feedData
        }
        this.dialogRef = this.dialog.open(NewFeedComponent, this.config);
        this.dialogRef.componentInstance.deafultLocation = this.selectedLocation;
        this.dialogRef.afterClosed().subscribe(result => {

            this.lastCloseResult = result;
            this.dialogRef = null;
        });
        this.dialogRef.componentInstance.emitParent.subscribe(res => {

            this.emitfun.emit(res);
        });
        console.log('triggerd model...')
    }
}

@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialougeContent.html',
    styleUrls: ["newFeedDialogue.scss"]
})

export class NewFeedComponent {

    @Input() isEdit: boolean = false
    @Input() feedData: any
    @Input() deafultLocation: any;
    @Output() finalLocationChange = new EventEmitter()
    @Output() emitParent = new EventEmitter()

    model: string = 'Write your description here.'
    apiLoader = false;
    listArr: any = [];
    alreadySelectedItems: any;
    urlArr: any;

    uploadFileType: any = ['jpg', 'jpeg', 'png', 'tif', 'tiff', 'gif', 'bmp', 'eps', 'raw', 'cr2', 'nef', 'orf', 'sr2',
        "mp4", "avi", "m4v", "mov", "webm", "m4a", "MOV"];
    //uploadFileTypevideo:any = ["mp4", "avi"]
    fileSizes: any = [20, 400];
    loginUser: any = JSON.parse(localStorage.getItem('myprofile'));
    newFeedData: any = {};
    errorMap: any;
    component: string;
    emptyCheck = false;
    rootUrl: string = environment.apiHost;
    isImageUploadDisabled: boolean;
    videoUploadDisabled: boolean;
    value: any;
    metaObjResponse: any = {};
    loadMetaData: any = []
    seasonData: any;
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
    @ViewChild('editorId') editorIdRef: ElementRef;

    quill;
    html: any;
    test: boolean;
    temp: any;
    QuillEditorComponent: any;
    peopleToTag: any = [];


    constructor(private SettingService: SettingService, private sanitizer: DomSanitizer, public TeamService: TeamService, public dialogRef: MdDialogRef<NewFeedComponent>, private cdRef: ChangeDetectorRef, private athleteServices: AthleteService) {
        let parentData = this.dialogRef._containerInstance.dialogConfig.data;

        this.isEdit = parentData.isEdit;
        this.feedData = parentData.feedData;
    }

    public editorOptions = {
        placeholder: "insert content...",
        modules: {
            toolbar: [
                ['bold', 'italic', 'underline', 'strike'],
                [{ 'list': 'ordered' }, { 'list': 'bullet' }],
                [{ 'color': [] }, { 'background': [] }],
                // [{ 'script': 'sub' }, { 'script': 'super' }],
                // [{ 'font': [] }],
                [{ 'align': [] }],
                ['link', 'image'],
                ['clean']
            ]
        }
    };

    ngOnInit() {
        this.errorMap = new MapService();

        if (this.isEdit && this.feedData) {
            this.newFeedData = {
                id: this.feedData._id,
                content: this.feedData.desc,
                links: this.feedData.links && this.feedData.links.length > 0 ? this.feedData.links.map((link) => { return { linkUrl: link } }) : '',
                media: [],
                sharedTo: [],
                feedOn: this.feedData.postTo
            }

            if (this.feedData.postTo == 'teams') {
                this.newFeedData.sharedTo = this.feedData.teams.map((team) => { return team._id })
            }
            else if (this.feedData.postTo == 'clubs') {
                this.newFeedData.sharedTo = this.feedData.locations.map((location) => { return location._id })
            }

            if (this.feedData.photoIds) {
                this.newFeedData.media.push(...this.feedData.photoIds.map((fileId) => { return { type: 'image', fileId: fileId } }))
            }

            if (this.feedData.videoIds) {
                this.newFeedData.media.push(...this.feedData.videoIds.map((fileId) => { return { type: 'video', fileId: fileId } }))
            }
        }
        else {
            this.newFeedData = {
                createrName: localStorage.getItem('mct_userName'),
                cDate: new Date(),
                content: '',
                links: [],
                images: [],
                imagesEvent: [],
                sharedTo: [],
                feedOn: 'staff',
                metaObj: []
            }
            this.onChnageFeedOn()
            this.urlArr = {
                team: "getTeamList",
                coach: "",
                club: "getLocationList"
            }

        }
        this.getListArr();
    }
    //@mention
    ngAfterViewInit() {
        console.log("=====>test", this.editorIdRef.nativeElement);

        // console.log("editor-ref", this.editorIdRef);
        // console.log("outerHTML", this.editorIdRef.nativeElement.outerHTML);
        // console.log("innerHTML", this.editorIdRef.nativeElement);
        this.editorIdRef.nativeElement.innerHTML = this.newFeedData.content
        this.quill = new Quill(this.editorIdRef.nativeElement, {

            formats: ["bold", "italic", "image", "mention", "color", "link", "underline", "strike", "list", "background", "align", "clean", "header", "blockquote", "indent"],
            theme: 'snow',
            modules: {
                toolbar: this.toolbarOptions,
                mention: {
                    // allowedChars: /^[A-Za-z\sÅÄÖåäö]*$/,
                    mentionDenotationChars: ["@", "#"],
                    listItemClass: 'ql-mention-list-item',
                    mentionContainerClass: 'ql-mention-list-container',
                    mentionListClass: 'ql-mention-list',
                    source: async (searchTerm, renderList) => {
                        const matchedPeople = await this.suggestPeople(searchTerm, this.newFeedData.id);
                        renderList(matchedPeople);
                    },
                    // onSelect: async (item, insertItem) => {
                    //     console.log("onSelect item", item.value);
                    //     console.log("onSelect insertitem", insertItem);
                    // }
                }

            }
        });
        // @mention
        console.log("=>", this.newFeedData.content, this.editorIdRef);
        // this.editorIdRef.nativeElement.innerHTML = this.sanitizer.bypassSecurityTrustHtml(this.newFeedData.content)
        // this.quill.clipboard.dangerouslyPasteHTML(this.newFeedData.content);
        // this.editorIdRef.nativeElement.innerHTML = this.newFeedData.content
        // this.editorIdRef.nativeElement.innerHTML = this.newFeedData.content
        // this.test = true
        console.log("hari", this.editorIdRef);

        // this.quill.clipboard.dangerouslyPasteHTML(5, '&nbsp;<b>World</b>');
    }


    async suggestPeople(searchTerm, feedId) {
        var reqobj = {
            feedId: feedId,
            searchKey: searchTerm
        }
        return new Promise((resolve) => {
            try {
                this.peopleToTag = []
                this.athleteServices.getTaggingUser(reqobj).subscribe(res => {
                    console.log(res.result);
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
                        console.log("tagging user");
                    });
            }
            catch (e) {
                resolve([])
            }
        });
    }

    onSelectionChanged(event) {
        if (event.oldRange == null) {
            this.onFocus();
        }
        if (event.range == null) {
            this.onBlur();
        }
        console.log("onSelectionChanged", event);
    }

    onContentChanged(event) {
        console.log(event);
    }
    onFocus() {
        console.log("On Focus");
    }
    onBlur() {
        console.log("Blurred");
    }
    getMediaUrl(id) {
        return this.rootUrl + 'file/' + id + '?authorization=' + localStorage.getItem('authorization') + '&docType=USER'
    }

    onChnageFeedOn() {
        this.emptyCheck = false;
        if (this.newFeedData.feedOn != 'staff') {
            this.getListArr();
        }
    }

    closeModel() {
        this.dialogRef.close();
    }

    getListArr() {
        this.apiLoader = true;
        this.listArr = [];
        if (this.newFeedData.feedOn == 'teams') {
            let filter = {
                "sort": [
                    "+name"
                ]
            };
            this.TeamService.getTeamList(filter).subscribe(
                async data => {
                    if (this.isEdit) {
                        this.listArr = data.result.data;
                    }
                    else {
                        let notEndedSeasonIds: any = []
                        notEndedSeasonIds = await this.getSeasonsList()
                        data.result.data.forEach(element => {
                            if (notEndedSeasonIds.includes(element.season)) {
                                this.listArr.push(element)
                            }
                        });
                    }


                    this.setUpData()
                    this.apiLoader = false;
                },
                err => {
                    this.apiLoader = false;
                    // let showerror = JSON.parse(err._body);
                    // this.ErrorshowService.Showerror(showerror);
                }
            )
        } else if (this.newFeedData.feedOn == 'clubs') {
            this.SettingService.getLocationList().subscribe(
                data => {
                    this.listArr = data.result;
                    this.setUpData()
                    this.apiLoader = false;
                },
                err => {
                    this.apiLoader = false;
                }
            )
        }
        else {
            this.apiLoader = false;

        }

    }

    setUpData() {

        this.listArr.filter(list => {
            if (this.newFeedData.sharedTo.includes(list._id) || this.newFeedData.sharedTo.includes(list.id)) {
                list['status'] = true;
            }
            else {
                list['status'] = false;
            }
        });


    }

    saveFeed() {
        // @mention
        this.html = this.quill.root.innerHTML;
        var dataa = this.quill.root.innerHTML
        var array = jQuery.makeArray($(this.quill.root.innerHTML).find('span[class="mention"]'));
        // var temp = $(this.quill.root.innerHTML).find('span[class="mention"]').toArray().forEach(element => {
        //     return element
        // });
        // var temp = $(this.quill.root.innerHTML).find('span[class="mention"]').attr("data-value")
        var temp = $('p').filter('span[class="mention"]').attr("data-value");
        console.log(array);
        var temp1 = array.map((element) => (element.dataset.id))
        var temp2 = array.map((element) => (element.innerText))
        var temp3 = array.map((element) => (element.attributes))
        console.log("result temp1", temp1);
        console.log("result temp2", temp2);
        console.log("result temp3", temp3);


        this.newFeedData.content = this.html;
        if (this.validations(0)) {

            var selectedChxbox = [];
            this.listArr.filter(list => {
                if (list.status == true) {
                    selectedChxbox.push(list);
                }

            });
            setTimeout(() => {
                this.newFeedData.sharedTo = selectedChxbox;
                this.newFeedData.cDate = new Date();
                if (this.newFeedData.feedOn != 'staff') {
                    if (this.newFeedData.sharedTo.length > 0) {
                        this.emptyCheck = false;
                        this.emitParent.emit(this.newFeedData);
                        this.closeModel();
                    } else {
                        this.emptyCheck = true;
                    }

                } else {
                    this.emitParent.emit(this.newFeedData);
                    this.closeModel();
                }

            }, 10)
        }

    }

    validations(vCode) {
        this.errorMap = new MapService();
        var regexp_empty = new RegExp(REGEX.replaceEmpty);
        var regexp_url = new RegExp(REGEX.url);
        if (vCode == 0) {
            this.newFeedData.content = this.newFeedData.content.replace(regexp_empty, '');
            if (!this.newFeedData.content || this.newFeedData.content == '') {
                this.errorMap.put("feeddesc", MESSAGES.msg["ERR18"]);
            }
            if (this.newFeedData.links.length > 0) {
                var li = 0;
                for (var lList of this.newFeedData.links) {
                    if (!regexp_url.test(lList.linkUrl)) {
                        this.errorMap.put("validUrl" + li, MESSAGES.msg["ERR19"]);
                    }
                    li++;
                }
            }
        }


        if (this.errorMap.isEmpty()) {
            return true;
        } else {
            return false;
        }
    }


    addLink() {

        this.newFeedData.links.push({ linkUrl: "" });

    }
    fileUpload1(event: any, res) {

        var reader = new FileReader();
        reader.onload = (e: FileReaderEvent) => {
            console.log(e);
            this.newFeedData.images.push(e.target.result);
        };
        this.newFeedData.imagesEvent.push(event.target.files[0]);
        reader.readAsDataURL(event.target.files[0]);


    }

    removeUrl(idx) {
        this.newFeedData.links.splice(idx, 1);
        this.newFeedData.metaObj.splice(idx, 1)
    }

    removeImg(idx) {
        this.newFeedData.images.splice(idx, 1);
    }
    // playPause(event): void {
    //     if (event.paused) {
    //         event.play();
    //         $('.video-thumbnail').removeClass('video-thumnail-hidden');
    //     } else {
    //         event.pause();
    //         $('.video-thumbnail').addClass('video-thumnail-hidden');
    //     }
    // }
    hover(event, value, index): void {
        event.addEventListener('ended', myHandler, false);
        function myHandler(e) {
            if ($('#nmyvideo' + index).hasClass('video-thumnail-hidden')) {

            } else {
                $('#nmyvideo' + index).addClass('video-thumnail-hidden');
            }
        }
    }

    playPause(event, index): void {
        var eventClass = ".video-thumbnail-n" + index;
        console.log($(eventClass))
        if (event.paused) {
            $('video.nvideo').each(function () {
                console.log(this);
                this.pause();
                this.currentTime = 0;
            });

            $('div.nvideo').each(function () {
                console.log(this);
                $(this).addClass('video-thumnail-hidden');
            });

            event.play();
            $(eventClass).removeClass('video-thumnail-hidden');
        } else {
            event.pause();
            $(eventClass).addClass('video-thumnail-hidden');
        }
    }
    // hover(event, value, index): void {
    //     var eventClass = ".video-thumbnail-" + index;
    //     var eventId = "#myvideo-" + index;
    //     if (event.paused) {
    //         $(eventClass).addClass('video-thumnail-hidden');
    //     } else {
    //         $(eventClass).removeClass('video-thumnail-hidden');
    //     }
    //     if (value == 'enter') {
    //         $(eventId).prop("controls", true);
    //     } else {
    //         $(eventId).prop("controls", false);
    //     }
    //     event.addEventListener('ended', myHandler, false);

    //     function myHandler(e) {
    //         if ($(eventClass).hasClass('video-thumnail-hidden')) {

    //         } else {
    //             $(eventClass).addClass('video-thumnail-hidden');
    //         }
    //     }
    // }
    isImageUploadEnabled() {

        var videos = this.newFeedData.images.filter((obj) => obj.slice(5, 10) == "video")
        return (videos.length > 0) ? true : false
    }
    isVideoUploadEnabled() {
        var images = this.newFeedData.images.filter((obj) => obj.slice(5, 10) == "image");
        return (images.length > 0) ? true : false
    }

    getCompleteLink(link) {
        return (link.includes('http://') || link.includes('https://')) ? link : 'http://' + link
    }
    onKeyUp(event, i) {
        // console.log(event, i);
        let observable = Observable.fromEvent(event.target, 'keyup')
            .map(value => event.target.value)
            .debounceTime(2000)
            .distinctUntilChanged()
        // .flatMap((search) => {
        //     // call the service
        // });
        observable.subscribe(async (data) => {
            this.value = data;
            // console.log("**", this.value);
            let linkparam = this.value
            this.loadMetaData[i] = false

            if (linkparam != null) {

                var url = "https://cors-anywhere.herokuapp.com/";
                var link = url + linkparam;

                this.metaObjResponse = await this.getMetaData(link, linkparam);
                // console.log("call", metaObjResponse);
                if (this.metaObjResponse.invalidLink) {

                    this.metaObjResponse['metaLink'] = linkparam;
                    this.newFeedData['metaObj'][i] = this.metaObjResponse
                    this.loadMetaData[i] = true;
                } else {
                    // console.log(this.metaObjResponse);
                    this.metaObjResponse['metaLink'] = linkparam;
                    this.newFeedData['metaObj'][i] = this.metaObjResponse
                    this.loadMetaData[i] = true
                }
                // console.log("this.newFeedData", this.newFeedData);
            }
        });
        return 1;
    }
    async getMetaData(link, item) {

        return new Promise((resolve, reject) => {
            try {
                $.get(link, (data) => {
                    var metaObj = {
                        metaTitle: '',
                        metaDesc: '',
                        metaLink: '',
                        metaImage: ''
                    };
                    metaObj.metaTitle = $(data).filter('meta[property="og:title"]').attr("content");
                    if (!metaObj.metaTitle) {
                        const doc = new DOMParser().parseFromString(data, "text/html")
                        const match = doc.querySelectorAll('title').item(0)
                        metaObj.metaTitle = match.innerText;
                    }
                    metaObj.metaDesc = $(data).filter('meta[property="og:description"]').attr("content");
                    if (!metaObj.metaDesc) {
                        metaObj.metaDesc = $(data).filter('meta[name="description"]').attr("content");
                    }

                    metaObj.metaImage = $(data).filter('meta[property="og:image"]').attr("content");
                    if (!metaObj.metaImage) {
                        metaObj.metaImage = $(data).filter('link[rel="icon"]').attr("href");
                        if (metaObj.metaImage) {
                            metaObj.metaImage = (metaObj.metaImage.includes('http://') || metaObj.metaImage.includes('https://')) ? metaObj.metaImage : item + metaObj.metaImage

                        }
                    }
                    if (!metaObj.metaImage) {
                        metaObj.metaImage = $(data).filter('link[rel="icon"]').attr("href");
                        if (metaObj.metaImage) {
                            metaObj.metaImage = (metaObj.metaImage.includes('http://') || metaObj.metaImage.includes('https://')) ? metaObj.metaImage : item + metaObj.metaImage

                        }
                    }
                    if (!metaObj.metaImage) {
                        metaObj.metaImage = $(data).filter('link[rel="shortcut icon"]').attr("href");
                        if (metaObj.metaImage) {
                            metaObj.metaImage = (metaObj.metaImage.includes('http://') || metaObj.metaImage.includes('https://')) ? metaObj.metaImage : item + metaObj.metaImage

                        }
                    }

                    if (!metaObj.metaImage) {
                        const doc = new DOMParser().parseFromString(data, "text/html")
                        let metaImage = doc.querySelectorAll('img').item(0)
                        if (metaImage)
                            metaObj.metaImage = metaImage.src;
                    }


                    if (metaObj) {
                        resolve(metaObj)
                    } else {
                        resolve(0)
                    }

                }).fail(function () {
                    resolve({
                        invalidLink: true,
                        metaTitle: '',
                        metaDesc: '',
                        metaImage: '',
                        metaLink: '',
                    })
                    // console.log("fail", item);
                })

            }
            catch (e) {
                resolve(0)
            }

        }

        )

    }
    getSeasonsList() {
        const filters = {
            "pagination": {
                "page": 0,
                "index": 0,
                "limit": 0
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": [{
                    'key': 'isEnded',
                    'value': false
                }]
            },
            "sort": [
                "+startDate"
            ]
        }
        return new Promise((resolve) => {
            try {
                this.SettingService.getSeasonDatesList(filters).subscribe(res => {
                    if (res && res['result'] && res['result']['data']) {
                        this.seasonData = res['result']['data'];
                        let result = []
                        this.seasonData.map((element) => result.push(element._id))
                        console.log("====", result);
                        resolve(result);
                    }
                }, err => {
                    let showerror = JSON.parse(err._body);
                    console.log("season list error in new feed");

                });
            }
            catch (e) {
                resolve(0)
            }

        });
    }



}
