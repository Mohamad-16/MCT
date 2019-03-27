import { Component, ChangeDetectorRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MapService } from '../services/errMapServices/errMapService';
import { MESSAGES } from "../services/messages/messages.services";
import { REGEX } from "../services/regx.service";
import { SharedDataService } from '../services/sharedDataService';
import { LocationService } from "../services/locationService";
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { trigger, state, style, transition, animate, keyframes } from '@angular/animations';
import { FileReaderEvent } from "../interface/fileReader.interface";
import * as $ from "jquery";
import * as moment from 'moment';
import * as _ from 'underscore';
import { MdSnackBar } from '@angular/material';
import { SettingService } from '../services/settingService';
import { ErrorshowService } from '../services/error_show.service';
import { ToastsManager } from 'ng2-toastr';
import { environment } from '../../environments/environment';
import { FileServices } from '../services/file.service';
import { DomSanitizer } from '@angular/platform-browser';
import { from } from 'rxjs/observable/from';


@Component({
    selector: 'setting',
    templateUrl: './settings.html',
    styleUrls: ['./settings.scss'],
    animations: [
        trigger('visibilityChanged',
            [
                state('visible', style({ right: '0' })),
                state('hidden', style({ right: '-400px' })),
                state('void', style({ right: '-400px' })),
                transition('visible <=> hidden', animate(300))
            ])
    ]
    /*  animations: [
          trigger('doAnimation', [
              state('slideIn', style({
                  transform: 'scale(1)',
              })),
              state('slideOut', style({
                  transform: 'scale(1.2)',
              })),
              transition('slideIn <=> slideOut', animate('300ms ease-in', style({
                  transform: 'translateY(40px)'})))
          ]),
      ]*/
})
export class SettingComponent {
    showLoader: boolean = false;
    removeCategoaryList = [];
    toggleSubList: any;
    colorList: any;
    searchLocation: any;
    state: string = 'slideOut';
    errorMap: any;
    selectedTabIndx: number = 0;
    count = 0;
    rows = [];
    globalColumnList: any;
    columnList: any;
    totalCount: number = 0;
    filterQuery: any;
    metaJsonfile: any;
    drawAgain: boolean = true;
    loading: boolean = false;
    currentPage: number = 0;
    columnList_musicDoc: any;
    rowList_musicDoc: any;
    temp = [];
    location_datas: any;
    document_datas: any;
    music_datas: any;
    link_datas: any;
    category_datas: any;
    openRightContainer: boolean = false;
    isNewDoc: boolean = true;
    cIndex: any;
    clubLogo: any;
    clubUploadImg = false;
    content: any;
    fileTypes_music: any = ['mp3', 'm4a'];
    fileTypes_doc: any = ['pdf', 'doc'];
    fileType_logo: any = ["jpg", "gif", "bmp", "png", "jpeg"];
    fileSizes: any = [5, 30];
    clubInfo: any;
    rowsNumber: number = 0;
    selected = [];
    offsetValue: any = 1;
    offset: number = 1;
    status_rigthNav: boolean = false;
    visibility: string = 'hidden';
    deleteIds = [];
    newIds = [];
    clubEvent: any;
    uploadingDoc: boolean = false
    image: any = false;

    public editor;
    public editor_privacyPolicy = `<h3>I am Example content</h3>`;
    public editor_absenceP = `<h3>I am Example content</h3>`;
    public editor_aboutUs = `<h3>I am Example content</h3>`;
    /*
       Options for editor
     */
    public editorOptions = {
        placeholder: "insert content...",
        modules: {
            toolbar: [
                ['bold', 'italic', 'underline', 'strike'],
                [{ 'list': 'ordered' }, { 'list': 'bullet' }],
                // [{ 'direction': 'rtl' }],
                //  [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
                [{ 'color': [] }, { 'background': [] }],
                [{ 'script': 'sub' }, { 'script': 'super' }],
                //   [{'indent': -1}, {'indent': +1}],
                //   ['blockquote', 'code-block'],
                [{ 'font': [] }],
                [{ 'align': [] }],
                ['link', 'image'],
                ['clean']
            ]
        }
    };
    placeholder: any = [
        "Type Location",
        "Type Documenent",
        "Type Music",
        "",
        "Type Link",
        "Type Class"
    ]
    eventDetails: any = {
        page: 0
    }
    @ViewChild(NgxDatatableModule) datatable;
    @ViewChild('sidemenus') sidemenus;
    @ViewChild('myTable') myTable;
    // @ViewChild('myTable') table: any;
    constructor(public toastr: ToastsManager,
        public ErrorshowService: ErrorshowService,
        private SettingService: SettingService,
        private router: Router,
        private cd: ChangeDetectorRef,
        private sharedDataService: SharedDataService,
        public snackBar: MdSnackBar,
        public locationService: LocationService,
        private fileServices: FileServices,
        private domSanitizer: DomSanitizer) {
        //  this.fetch((data) => { this.rows = data; });
        this.errorMap = new MapService();
        this.content = `<p>My HTML</p>`;
    }

    animateMe() {
        this.state = (this.state === 'slideOut' ? 'slideIn' : 'slideOut');
    }


    onEditorBlured(quill) {
        console.log('editor blur!', quill);
    }

    onEditorFocused(quill) {
        console.log('editor focus!', quill);
    }

    onEditorCreated(quill) {
        this.editor = quill;
        console.log('quill is ready! this is current quill instance object', quill);
    }

    onContentChanged({ quill, html, text }) {
        console.log('quill content is changed!', quill, html, text);
    }

    ngOnInit() {
        $('.mat-list-item').removeClass('open');  // remoce active class
        $('.Settings_state').addClass('open'); // add Active class

        setTimeout(() => {
            this.editor_privacyPolicy = '';
            this.editor_absenceP = '';
            this.editor_aboutUs = '';

            // this.editor.disable();

        }, 2800)
        /*
         This function is fired to new location click in dashboard
         services - sharedDataService
         callback - toShowRightContainer('new')
         */
        setTimeout(() => {
            if (this.sharedDataService.get() == 1) {
                this.selectedTabIndx = 0;
                this.toShowRightContainer('new');
            }
        }, 100)


        this.clubInfo = {
            clubName: '',
            abn: '',
            contact: '',
            web: '',
            address: '',
            imageId: ''
        }

        this.metaJsonfile = [
            // 'getLocationList',
            // 'getDocumentList',
            // 'getMusicList',
            // 'getClubInformation',
            // /* Modified */
            // 'getLinksList',
            // 'getCalenderSetting'
            'getLocationList',
            'getCalenderSetting',
            'getClubInformation',
            'getDocumentList',
            'getLinksList',
            'getMusicList',
        ];
        // console.log(this.metaJsonfile);
        this.filterQuery = {
            "index": 0,
            "limit": 10,
            "filters": []
        };

        this.globalColumnList = [
            {
                list: [
                    {
                        key: "checkbox",
                        width: 30,
                        dynamicClass: 'width60px'
                    },
                    {
                        label: '#',
                        key: 'setindex',
                        //width : 30,
                        dynamicClass: 'width60px'
                    },
                    {
                        label: 'Name',
                        key: 'id',
                        //width : 60,
                        //dynamicClass : 'width60px'
                    },
                    // {
                    //     label: 'Name',
                    //     key: 'name',
                    //     // Modified
                    //     width: 300
                    // },
                    {
                        label: 'Created On',
                        key: 'createdAt',
                        // Modified
                        width: 300
                    },
                    {
                        label: 'Action',
                        key: 'deleteAction',
                        // width: 60
                        id: '_id',
                        dynamicClass: 'width76px'
                    }
                ],
            },
            {
                list: [
                    {
                        label: '',
                        key: 'expandRow',
                        width: 4,
                        dynamicClass: 'width60px'
                    },
                    {
                        label: '#',
                        key: 'setindex',
                        // width : 40
                        dynamicClass: 'width60px'
                    },
                    {
                        label: 'Name',
                        key: 'id',
                        //width : 1
                        dynamicClass: 'width60px'
                    },
                    // {
                    //     label: 'Name',
                    //     key: 'name',
                    //     // Modified
                    //     //
                    //     width: 400
                    // },
                    {
                        label: 'Set Color',
                        key: 'color',
                        width: 480
                    },
                    // {
                    //     label: 'Color',
                    //     key : 'selectedColor',
                    //     width: 300
                    // },
                    {
                        label: 'Action',
                        key: 'deleteAction',
                        id: '_id',
                        //width:
                        dynamicClass: 'width76px'
                    }
                ]
            },
            {
            },
            {
                list: [
                    {
                        key: "checkbox",
                        // width : 30,
                        dynamicClass: 'width60px'
                    },
                    {
                        label: '#',
                        key: 'setindex',
                        // width : 30,
                        dynamicClass: 'width60px'
                    },
                    {
                        label: 'File Name',
                        key: '_id',
                        //width : 60
                    },
                    // {
                    //     label: 'File Name',
                    //     key: 'fileName',
                    //     width: 250
                    // },
                    {
                        label: 'Club share status',
                        key: 'isShared'
                    },
                    {
                        label: 'Uploaded On',
                        key: 'createdAt',
                        //width: 100
                    },
                    {
                        label: 'Action',
                        key: 'deleteAction',
                        id: '_id',
                        dynamicClass: 'width76px'
                    }
                ]
            },
            {
                list: [
                    {
                        key: "checkbox",
                        // width : 30,
                        dynamicClass: 'width60px'
                    },
                    {
                        label: '#',
                        key: 'setindex',
                        // width : 40
                        dynamicClass: 'width60px'
                    },
                    {
                        label: 'Title',
                        key: '_id',
                        //width : 60
                    },
                    // {
                    //     label: 'Title',
                    //     key: 'title',
                    //     width: 350
                    // },
                    {
                        label: 'Your Link',
                        key: 'linkAddress',
                        width: 400
                        // width: 450
                    },
                    {
                        label: 'Action',
                        key: 'deleteAction',
                        id: '_id',
                        //width:
                        dynamicClass: 'width76px'
                    }

                ],
            },
            {
                list: [
                    {
                        key: "checkbox",
                        // width : 30,
                        dynamicClass: 'width60px'
                    },
                    {
                        label: '#',
                        key: 'setindex',
                        // width : 30,
                        dynamicClass: 'width60px'
                    },
                    {
                        label: 'File Name',
                        key: '_id',
                        //width : 60
                    },
                    // {
                    //     label: 'File Name',
                    //     key: 'fileName',
                    //     width: 250
                    // },
                    {
                        label: 'Club share status',
                        key: 'isShared'
                    },
                    {
                        label: 'Uploaded On',
                        key: 'createdAt',
                        //width: 100
                    },
                    {
                        label: 'Action',
                        key: 'deleteAction',
                        id: '_id',
                        dynamicClass: 'width76px'
                    }
                ]
            }
        ];

        this.columnList_musicDoc = [
            {
                label: '#',
                key: 'setindex',
                width: 30,
                dynamicClass: 'width60px'
            },
            {
                label: 'File Name',
                key: 'fileName'
            },
            {
                label: 'Share it to club',
                key: 'sharedStatus'
            },
            {
                label: 'Action',
                key: 'deleteAction',
                dynamicClass: 'width60px'
            }
        ];

        this.rowList_musicDoc = [
            {
                sharedStatus: false
            }
        ];

        this.location_datas = {
            name: "",
            cDate: new Date(),
            id: '',
            setindex: ''
        };
        this.music_datas = {
            fileName: '',
            cDate: new Date(),
            isShared: true
        };
        this.document_datas = {
            fileName: '',
            cDate: new Date(),
            isShared: true
        }
        this.link_datas = {
            title: '',
            cDate: new Date(),
            yourLink: '',
            id: '',
            setindex: ''
        }
        this.category_datas = {
            name: '',
            //cDate : new Date(),
            id: '',
            setindex: '',
            selectedColor: "",
            subCategories: [{ "name": "" }],
            color: [
                {
                    "name": "Air Force Blue",
                    "code": "bgColor-Air-Force-Blue",
                    "checked": true
                },
                {
                    "name": "Absolute Zero",
                    "code": "bgColor-Absolute-Zero",
                    "checked": false
                },
                {
                    "name": "Ball Blue",
                    "code": "bgColor-Ball-Blue",
                    "checked": false
                },
                {
                    "name": "Battery Charged Blue",
                    "code": "bgColor-Battery-Charged-Blue",
                    "checked": false
                },
                {
                    "name": "Bright Green",
                    "code": "bgColor-Bright-Green",
                    "checked": false
                }, {
                    "name": "Bright Yellow",
                    "code": "bgColor-Bright-Yellow",
                    "checked": false
                },
                {
                    "name": "Cedar Chest",
                    "code": "bgColor-Cedar-Chest",
                    "checked": false
                },
                {
                    "name": "Carnelian",
                    "code": "bgColor-Carnelian",
                    "checked": false
                },
                {
                    "name": "Carmine Red",
                    "code": "bgColor-Carmine-Red",
                    "checked": false
                },
                {
                    "name": "Dim Gray",
                    "code": "bgColor-Dim-Gray",
                    "checked": false
                }]
        }

        this.onChangeTab();


    };





    getInitialData(cb) {
        console.log('ineex', this.metaJsonfile[this.selectedTabIndx]);
        if (this.selectedTabIndx != 0 && this.selectedTabIndx != 5 && this.selectedTabIndx != 2 && this.selectedTabIndx != 3 && this.selectedTabIndx != 1 && this.selectedTabIndx != 4) {
            const req = new XMLHttpRequest();
            req.open('GET', this.metaJsonfile[this.selectedTabIndx]);
            req.onload = () => {
                cb(JSON.parse(req.response));
                if (this.selectedTabIndx != 2) {
                    if (JSON.parse(req.response).length > 10) {
                        this.rowsNumber = 10;
                    } else {
                        this.rowsNumber = JSON.parse(req.response).length;
                    }
                }
            };
            req.send();
        } else if (this.selectedTabIndx == 0) {
            this.SettingService[this.metaJsonfile[this.selectedTabIndx]]().subscribe(
                data => {
                    if (data.result.length > 10) {
                        this.rowsNumber = 10;
                    } else {
                        this.rowsNumber = data.result.length;
                    }
                    cb(data.result);
                },
                err => { this.errFunc(err); }
            )
        } else if (this.selectedTabIndx == 5) {
            this.SettingService[this.metaJsonfile[this.selectedTabIndx]]().subscribe(
                data => {
                    if (data.result.length > 10) {
                        this.rowsNumber = 10;
                    } else {
                        this.rowsNumber = data.result.data.length;
                    }
                    cb(data.result.data);
                },
                err => { this.errFunc(err); }
            )
        } else if (this.selectedTabIndx == 3) {
            this.SettingService[this.metaJsonfile[this.selectedTabIndx]]().subscribe(
                data => {
                    if (data.result.length > 10) {
                        this.rowsNumber = 10;
                    } else {
                        this.rowsNumber = data.result.length;
                    }
                    cb(data.result.data);
                },
                err => { this.errFunc(err); }
            )
        } else if (this.selectedTabIndx == 4) {
            this.SettingService[this.metaJsonfile[this.selectedTabIndx]]().subscribe(
                data => {
                    if (data.result.length > 10) {
                        this.rowsNumber = 10;
                    } else {
                        this.rowsNumber = data.result.length;
                    }
                    cb(data.result.data);
                },
                err => { this.errFunc(err); }
            )
        } else if (this.selectedTabIndx == 1) {
            this.SettingService[this.metaJsonfile[this.selectedTabIndx]]().subscribe(
                data => {
                    if (data.result.length > 10) {
                        this.rowsNumber = 10;
                    } else {
                        this.rowsNumber = data.result.length;
                    }
                    let resultObj = [];
                    console.log('color clist', this.colorList);
                    data.result.forEach(element => {
                        this.colorList = [
                            {
                                "name": "Air Force Blue",
                                "code": "bgColor-Air-Force-Blue",
                                "colorCoede": "#ADD8E6",
                                "checked": element.colorCoede == '#ADD8E6'
                            },
                            {
                                "name": "Absolute Zero",
                                "code": "bgColor-Absolute-Zero",
                                "colorCoede": "#00008B",
                                "checked": element.colorCoede == '#00008B'
                            },
                            {
                                "name": "Ball Blue",
                                "code": "bgColor-Ball-Blue",
                                "colorCoede": "#39FF14",
                                "checked": element.colorCoede == '#39FF14'
                            },
                            {
                                "name": "Battery Charged Blue",
                                "code": "bgColor-Battery-Charged-Blue",
                                "colorCoede": "#228B22",
                                "checked": element.colorCoede == '#228B22'
                            },
                            {
                                "name": "Bright Green",
                                "code": "bgColor-Bright-Green",
                                "colorCoede": "#FFFF00",
                                "checked": element.colorCoede == '#FFFF00'
                            }, {
                                "name": "Bright Yellow",
                                "code": "bgColor-Bright-Yellow",
                                "colorCoede": "#FFA500",
                                "checked": element.colorCoede == '#FFA500'
                            },
                            {
                                "name": "Cedar Chest",
                                "code": "bgColor-Cedar-Chest",
                                "colorCoede": "#FF0000",
                                "checked": element.colorCoede == '#FF0000'
                            },
                            {
                                "name": "Carnelian",
                                "code": "bgColor-Carnelian",
                                "colorCoede": "#FF69B4",
                                "checked": element.colorCoede == '#FF69B4',
                            },
                            {
                                "name": "Carmine Red",
                                "code": "bgColor-Carmine-Red",
                                "colorCoede": "#000000",
                                "checked": element.colorCoede == '#000000'
                            },
                            {
                                "name": "Dim Gray",
                                "code": "bgColor-Dim-Gray",
                                "colorCoede": "#808080",
                                "checked": element.colorCoede == '#808080'
                            }]
                        /*this.colorList = [
                            {
                                "name": "Light Blue",
                                "colorCoede":"#ADD8E6",
                                "code": "bgColor-Aqua-Blue",
                                "checked": element.colorCoede == '#ADD8E6'
                            },
                            {
                                "name": "Dark Blue",
                                "colorCoede":"#00008B",
                                "checked": element.colorCoede == '#00008B'
                            }
                        ];*/
                        element['color'] = this.colorList;
                    });
                    setTimeout(() => {
                        data.result.push(this)
                        cb(data.result);
                    }, 1500);

                },
                err => { this.errFunc(err); }
            )
        } else if (this.selectedTabIndx == 2) {
            this.SettingService[this.metaJsonfile[this.selectedTabIndx]]().subscribe(
                data => {
                    console.log('data response clubinfo', data);


                    // if (data.result.length > 10) {
                    //     this.rowsNumber = 10;
                    // } else {
                    //     this.rowsNumber = data.result.length;
                    // }
                    // let resultObj=[];
                    // console.log('color clist',this.colorList);
                    // data.result.forEach(element => {
                    //     element['color'] = this.colorList;
                    // });
                    // setTimeout(()=>{
                    //     data.result.push(this)
                    //     cb(data.result);
                    // },1500);

                },
                err => { this.errFunc(err); }
            )
        }
    }
    errFunc(err) {
        let showerror = JSON.parse(err._body);
        this.ErrorshowService.showRespMesg(showerror);
    }
    /*
     Select the tab in location(in:0), Documents(in:1), Music(in:2), ClubInfo(in:3) in table view
     in column list and data (respective to set the data)
     Fired function : getInitialData
     */
    onChangeTab() {
        // alert(this.selectedTabIndx);
        //console.log(this.selectedTabIndx);
        this.showLoader = true;
        // alert(this.showLoader)
        this.selected = [];
        this.openRightContainer = false;
        this.visibility = 'hidden';
        this.currentPage = 0;
        this.cIndex = '';
        this.rowList_musicDoc = [];
        if (this.selectedTabIndx != 2) {
            this.columnList = this.globalColumnList[this.selectedTabIndx]['list'];
            console.log(this.columnList);
            this.getInitialData((data) => {
                console.log('data', data)
                var i = 1;
                this.rows = [];
                this.temp = [];
                for (let obj of data) {
                    obj['setindex'] = i;
                    this.rows.push(obj);
                    this.temp.push(obj);
                    i++;
                }
                this.totalCount = this.rows.length;
                this.showLoader = false;
                // alert(this.showLoader);
            });

        }
        else {
            this.SettingService[this.metaJsonfile[this.selectedTabIndx]]().subscribe(
                data => {
                    console.log('data response', data);
                    this.clubInfo.clubName = data.result.clubName;
                    this.clubInfo.abn = data.result.ABN;
                    this.clubInfo.contact = data.result.clubContact;
                    this.clubInfo.web = data.result.webSite;
                    this.clubInfo.address = data.result.clubAddress;
                    this.clubInfo.imageId = data.result.imageId
                    this.editor_privacyPolicy = data.result.privacyPolicy;
                    this.editor_absenceP = data.result.absencePolicy;
                    this.editor_aboutUs = data.result.aboutUs;
                    this.getImage(this.clubInfo.imageId);
                    // if (data.result.length > 10) {
                    //     this.rowsNumber = 10;
                    // } else {
                    //     this.rowsNumber = data.result.length;
                    // }
                    // let resultObj=[];
                    // console.log('color clist',this.colorList);
                    // data.result.forEach(element => {
                    //     element['color'] = this.colorList;
                    // });
                    // setTimeout(()=>{
                    //     data.result.push(this)
                    //     cb(data.result);
                    // },1500);

                },
                err => { this.errFunc(err); }
            )
            this.showLoader = false;
        }


        // console.log('this.rows', this.rows);
        /*
            In setTimeout function 1.datePicker and 3 class(quill-editor)(properties-backgroundColor,
            border-radius
         */
        setTimeout(() => {
            var myDom = $('material-datepicker .datepicker');
            if (!myDom.hasClass("dtePicIconClr")) {
                myDom.append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-5"></span>');
            }
            $('.ql-snow').css({
                "background-color": "#ffffff",
                // "border-radius": "4px"
            });
            $('.ql-snow:first-child').css({
                "background-color": "#ffffff",
                "border-radius": "4px 4px 0px 0px"
            });
            $('.ql-snow:last-child').css({
                "background-color": "#ffffff",
                "border-radius": "0px 0px 4px 4px"
            });
        }, 100)
        // $('material-datepicker .datepicker').append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-10"></span>');
        if (this.selectedTabIndx != 2) {
            this.onActivate(this.eventDetails);
        }
    }

    viewDetail() {

    }

    /*
        This function single record delete function
        In record in delete symbol ([arrIndex]= dynamically row index)
     */

    deleteAction(event, res) {
        console.log('delete event', event, event.$$index);
        console.log('responseee', res, res.$$index);
        var url = '';
        // var afterDelete =this.rows;
        // var deleteRecord = afterDelete.splice(res - 1, 1);
        // this.rows = [];
        // for (let i = 0; i < afterDelete.length; i++) {
        //     afterDelete[i]['setindex'] = i + 1;
        //     this.rows.push(afterDelete[i]);
        // }
        // //this.toShowRightContainer('new');
        // this.selected = [];
        // this.totalCount = this.rows.length;
        // this.deleteTimePagination();
        //this.closeRightNav();
        // if (this.selectedTabIndx == 0) {
        //     this.locationService.locationDelete(deleteRecord);
        // }

        if (this.selectedTabIndx == 0) {
            url = '';
        } else if (this.selectedTabIndx == 1) {
            url = 'web/api/settings/documents/delete';
        } else if (this.selectedTabIndx == 3) {
            url = 'web/api/settings/music_file/delete';
        } else if (this.selectedTabIndx == 2) {
            url = '';
        } else if (this.selectedTabIndx == 4) {
            url = 'web/api/settings/links/delete';
        } else if (this.selectedTabIndx == 5) {
            url = '';
        }
        let reqObj = {
            "id": res._id,
            "isDeleteAll": false
        }
        this.SettingService.deleteSettings(reqObj, url).subscribe(
            data => {
                this.ErrorshowService.showRespMesg(data);
                this.rows.splice(res.$$index, 1);
            },
            err => {
                let showerror = JSON.parse(err._body);
                // console.log('error recieved',showerror);
                this.ErrorshowService.showRespMesg(showerror);
            }
        )
    }
    deleteSubCategory(event, res, row, value, indx) {
        // console.log(event);
        // console.log(res);
        console.log(row);
        console.log(value);
        let reqObj = {
            "catId": row.id,
            "name": row.name,
            "subCategoriesIdsToDelete": []
        }
        reqObj.subCategoriesIdsToDelete.push(value.id);
        // for(var i = 0; i<row.subClasses.length; i++){
        //     if(value.name == row.subClasses[i].name){
        //
        //     }
        // }
        this.SettingService.updateCalenderSetting(reqObj).subscribe(
            data => {
                if (data.statusCode == 200) {
                    row.subCategories.splice(indx, 1);
                    this.rows[event - 1] = row;
                    this.ErrorshowService.showRespMesg(data);
                }
                if (data.statusCode == 207) {
                    this.onChangeTab();
                    this.ErrorshowService.showRespMesg(data);
                }
            },
            err => {
                let showerror = JSON.parse(err._body);
                // console.log('error recieved',showerror);
                this.ErrorshowService.showRespMesg(showerror);
            }
        )

        // this.updateMainTable();
        // var afterDelete =  JSON.parse(JSON.stringify(this.rows));
        // var deleteSubCategory = afterDelete.splice()
    }

    delete_musicDoc(res) {
        console.log('ressss', res);

        this.rowList_musicDoc.splice(res, 1);
        this.selected = [];
        // this.totalCount= this.rows.length;
        // this.onActivate({page:this.offsetValue});
    }
    /*
        delete seleted multiple records deleted function
        Button - DELETE ALL ([arrIndex]="0+0")
     */
    deleteAll(res) {
        // //console.log("DeleteAll");
        // var deleteAllAfterRows = JSON.parse(JSON.stringify(this.rows));
        // //console.log(this.selected.length);
        // for (var i = (this.selected.length - 1); i >= 0; i--) {
        //     for (var j = (deleteAllAfterRows.length - 1); j >= 0; j--) {
        //         if (this.selected[i].id == deleteAllAfterRows[j].id && this.selected[i].title == deleteAllAfterRows[j].title && this.selected[i].setindex == deleteAllAfterRows[j].setindex) {
        //             console.log(deleteAllAfterRows[j]);
        //             let deleteRecord = deleteAllAfterRows.splice(j, 1);
        //             if (this.selectedTabIndx == 0) {
        //                 this.locationService.locationDelete(deleteRecord);
        //             }
        //         }
        //     }
        // }

        // this.rows = [];
        // for (let i = 0; i < deleteAllAfterRows.length; i++) {
        //     deleteAllAfterRows[i]['setindex'] = i + 1;
        //     this.rows.push(deleteAllAfterRows[i]);
        // }
        // // if(this.selectedTabIndx == 0){
        // //     this.locationService.locationDeleteAll(this.selected);
        // // }
        // this.selected = [];
        // this.deleteTimePagination();
        // this.totalCount = this.rows.length;
        var url = '';
        // var afterDelete =this.rows;
        // var deleteRecord = afterDelete.splice(res - 1, 1);
        // this.rows = [];
        // for (let i = 0; i < afterDelete.length; i++) {
        //     afterDelete[i]['setindex'] = i + 1;
        //     this.rows.push(afterDelete[i]);
        // }
        // //this.toShowRightContainer('new');
        // this.selected = [];
        // this.totalCount = this.rows.length;
        // this.deleteTimePagination();
        //this.closeRightNav();
        // if (this.selectedTabIndx == 0) {
        //     this.locationService.locationDelete(deleteRecord);
        // }

        if (this.selectedTabIndx == 0) {
            url = '';
        } else if (this.selectedTabIndx == 1) {
            url = 'web/api/settings/documents/delete';
        } else if (this.selectedTabIndx == 3) {
            url = 'web/api/settings/music_file/delete';
        } else if (this.selectedTabIndx == 2) {
            url = '';
        } else if (this.selectedTabIndx == 4) {
            url = 'web/api/settings/links/delete';
        } else if (this.selectedTabIndx == 5) {
            url = '';
        }
        let reqObj = {
            "isDeleteAll": true
        }
        this.SettingService.deleteSettings(reqObj, url).subscribe(
            data => {
                this.ErrorshowService.showRespMesg(data);
                this.rows = [];
            },
            err => {
                let showerror = JSON.parse(err._body);
                // console.log('error recieved',showerror);
                this.ErrorshowService.showRespMesg(showerror);
            }
        )
    }
    deleteTimePagination() {
        if (this.totalCount % 10 == 0) {
            this.myTable.onFooterPage({ page: this.offsetValue - 1 })
            this.onActivate({ page: this.offsetValue - 1 });
        } else {
            this.onActivate({ page: this.offsetValue });
        }
    }
    search() {
        console.log()
    }
    setDynamicClass(prm) {
        return prm;
    }

    ngAfterViewInit() {
        this.appendDatePickerIcon();
    }
    /*

     */
    fileUpload1(res) {
        console.log('res', res.target.files[0].size);
        console.log('res', res.target.files[0].size <= 2e+7);
        var obj;
        if (this.selectedTabIndx == 2) {
            if (res.target.files[0].size <= 2e+7) {
                console.log('check file size', res.target.files[0].size)
                obj = {
                    fileName: res.target.files[0].name,
                    fileEvent: res.target.files[0],
                    cDate: new Date(),
                    setindex: this.rowList_musicDoc.length + 1,
                    sharedStatus: true
                }
                this.rowList_musicDoc.push(obj)

            } else {
                this.ErrorshowService.showRespMesg({ error: 'Please upload file size below 20Mb' });
                this.snackBar.open('File size exceeds the limit', '', {
                    duration: 1500
                });
            }

        } else {
            if (res.target.files[0].size <= 2e+7) {
                obj = {
                    fileName: res.target.files[0].name,
                    fileEvent: res.target.files[0],
                    cDate: new Date(),
                    setindex: this.rowList_musicDoc.length + 1,
                    sharedStatus: true
                }
                this.rowList_musicDoc.push(obj)
            } else {
                this.ErrorshowService.showRespMesg({ error: 'Please upload file size below 20Mb' });
                this.snackBar.open('File size exceeds the limit', '', {
                    duration: 1500
                });
            }
        }

        //rowList_musicDoc
        //this.contractFiles.push(res.target.files[0].name);
    }
    checkSharedStatus(event, i) {
        console.log('event', event);

    }
    updateFilter(event) {
        console.log('event triggered', event.target.value.toLowerCase());
        const val = event.target.value.toLowerCase();

        // filter our data
        const temp = this.temp.filter(function (d) {
            return d.name.toLowerCase().indexOf(val) !== -1 || !val;
        });

        // update the rows
        this.rows = temp;
        // Whenever the filter changes, always go back to the first page
        // this.table.offset = 0;
    }

    fileUpload_clubLogo(event: any, res) {
        console.log('res', res);
        var reader = new FileReader();
        this.clubUploadImg = true;
        reader.onload = (e: FileReaderEvent) => {
            console.log(e.target)
            this.clubLogo = e.target.result;
        };
        reader.readAsDataURL(event.target.files[0]);
        this.clubEvent = event.target.files[0];
    }

    toShowRightContainer(obj, index?: any) {
        console.log(obj, index);
        this.sharedDataService.set(0);
        this.openRightContainer = true;
        this.visibility = 'visible';
        this.isNewDoc = obj == 'new' ? true : false;
        this.cIndex = index ? index - 1 : '';
        console.log(this.cIndex);
        if (this.selectedTabIndx == 0) {
            if (obj == 'new') {
                this.location_datas = {
                    name: "",
                    cDate: new Date(),
                    id: '',
                    setindex: '',
                    floors: [{
                        "name": ""
                    }]
                }
            }
            else {
                this.location_datas = {
                    name: obj.name,
                    cDate: new Date(obj.cDate),
                    id: obj.id,
                    setindex: obj.setindex,
                    floors: obj.floors
                }
            }
        }
        else if (this.selectedTabIndx == 3) {
            if (obj == 'new') {
                this.document_datas = {
                    fileName: '',
                    cDate: new Date(),
                    sharedStatus: true,
                    id: obj.id,
                    setindex: obj.setindex
                }
            }
            else {
                this.document_datas = {
                    fileName: obj.fileName,
                    cDate: new Date(obj.cDate),
                    sharedStatus: obj.sharedStatus,
                    id: obj._id,
                    setindex: obj.setindex
                }
            }
        }
        else if (this.selectedTabIndx == 5) {
            if (obj == 'new') {
                delete this.music_datas;
                this.music_datas = {
                    fileName: '',
                    cDate: new Date(),
                    sharedStatus: true,
                    id: obj.id,
                    setindex: obj.setindex
                }
            }
            else {
                this.music_datas = {
                    fileName: obj.fileName,
                    cDate: new Date(obj.cDate),
                    isShared: obj.isShared,
                    id: obj._id,
                    setindex: obj.setindex
                }
            }
            console.log('this.music_datas', this.music_datas);

        } else if (this.selectedTabIndx == 4) {
            if (obj == 'new') {
                this.link_datas = {
                    title: '',
                    cDate: new Date(),
                    yourLink: '',
                    id: '',
                    setindex: ''
                }
            }
            else {
                this.link_datas = {
                    title: obj.title,
                    cDate: new Date(),
                    yourLink: obj.linkAddress,
                    sharedStatus: obj.isShared,
                    id: obj._id,
                    setindex: obj.setindex,
                    isShared: obj.isShared
                }
            }

        } else if (this.selectedTabIndx == 1) {
            if (obj == 'new') {
                this.category_datas = {
                    name: '',
                    cDate: new Date(),
                    id: '',
                    setindex: '',
                    selectedColor: "",
                    subCategories: [{ "name": "" }],
                    color: [
                        {
                            "name": "Air Force Blue",
                            "code": "bgColor-Air-Force-Blue",
                            "checked": true
                        },
                        {
                            "name": "Absolute Zero",
                            "code": "bgColor-Absolute-Zero",
                            "checked": false
                        },
                        {
                            "name": "Ball Blue",
                            "code": "bgColor-Ball-Blue",
                            "checked": false
                        },
                        {
                            "name": "Battery Charged Blue",
                            "code": "bgColor-Battery-Charged-Blue",
                            "checked": false
                        },
                        {
                            "name": "Bright Green",
                            "code": "bgColor-Bright-Green",
                            "checked": false
                        }, {
                            "name": "Bright Yellow",
                            "code": "bgColor-Bright-Yellow",
                            "checked": false
                        },
                        {
                            "name": "Cedar Chest",
                            "code": "bgColor-Cedar-Chest",
                            "checked": false
                        },
                        {
                            "name": "Carnelian",
                            "code": "bgColor-Carnelian",
                            "checked": false
                        },
                        {
                            "name": "Carmine Red",
                            "code": "bgColor-Carmine-Red",
                            "checked": false
                        },
                        {
                            "name": "Dim Gray",
                            "code": "bgColor-Dim-Gray",
                            "checked": false
                        }]
                }
            } else {
                this.category_datas = obj;
            }
        }
        else {

        }
        this.appendDatePickerIcon();
        //console.log(this.music_datas , this.document_datas, this.location_datas);
    }
    /*
        Create new
     */
    savefun() {
        console.log('savefunc In');
        if (this.selectedTabIndx == 0) {
            console.log('selected location');
            if (this.validations(0)) {
                this.saveLoaction();
            }
        }
        else if (this.selectedTabIndx == 1) {
            console.log('selection calender');
            if (this.validations(5)) {
                this.saveCategory();
            }
        }
        else if (this.selectedTabIndx == 3) {
            console.log('selection document');
            if (this.validations(1)) {
                console.log('savefunc succ valdidation');
                this.saveDocument();

            }
        }
        else if (this.selectedTabIndx == 4) {
            //console.log('savefunc sent validation' + this.selectedTabIndx);
            console.log('selection link');
            if (this.validations(5)) {
                console.log('savefunc success validation');
                this.saveLink();
            }
        } else if (this.selectedTabIndx == 5) {
            console.log('selection music');

            if (this.validations(2)) {
                console.log('savefunc success validation');
                this.saveMusic();
            }
        }
    }
    /*
     location dropdown it set the data
     */
    onChaneFloor(floor): void {
        console.log(floor);
        this.location_datas.floors = floor;
    }

    formEditLocation() {
        this.location_datas.updatingFloors = [];
        this.location_datas.newFloors = [];

        _.each(this.location_datas.floors, (floor) => {
            if (floor && floor['id']) {
                this.location_datas.updatingFloors.push(
                    {
                        id: floor['id'],
                        name: floor['name']
                    });
            } else {
                this.location_datas.newFloors.push(floor['name'])
            }
        })
    }
    saveLoaction() {
        //console.log('this.cIndex', this.cIndex, typeof this.cIndex);

        if (typeof this.cIndex == 'string') {
            console.log("Save fro");
            let floorList = _.pluck(this.location_datas.floors, 'name');
            delete this.location_datas.floors;
            this.location_datas['floors'] = floorList;
            this.SettingService.locationCreate(this.location_datas).subscribe(
                data => {
                    if (data.statusCode == 201) {
                        this.ErrorshowService.showRespMesg(data);
                    }
                    if (data.statusCode == 207) {
                        this.onChangeTab();
                        this.ErrorshowService.showRespMesg(data);
                    }
                },
                err => {
                    let showerror = JSON.parse(err._body);
                    // console.log('error recieved',showerror);
                    this.ErrorshowService.showRespMesg(showerror);
                }
            )
            this.locationService.locationSave(this.location_datas);
            this.closeRightNav();
            this.onChangeTab();
            this.updateMainTable();

        }
        else {
            if (this.deleteIds.length > 0) {
                this.location_datas['deletingdFloors'] = this.deleteIds;
            }
            this.formEditLocation();
            this.SettingService.updateLocation(this.location_datas).subscribe(
                data => {
                    if (data.statusCode == 200) {
                        this.onChangeTab();
                        this.rows[this.cIndex] = this.location_datas;
                        this.updateMainTable();
                        // this.snackBar.open(MESSAGES.msg["location_updated"], '', {
                        //     duration: 1500
                        // });
                        this.locationService.locationEdit(this.location_datas);
                        this.ErrorshowService.showRespMesg(data);
                    }
                    if (data.statusCode == 207) {
                        this.onChangeTab();
                        this.ErrorshowService.showRespMesg(data);
                    }
                },
                err => {
                    let showerror = JSON.parse(err._body);
                    // console.log('error recieved',showerror);
                    this.ErrorshowService.showRespMesg(showerror);
                }
            )
            this.closeRightNav();
        }


        this.location_datas = {
            name: "",
            cDate: new Date(),
            id: "",
            setindex: "",
            floors: []
        }
        /* Edited Hareesh

         */
        this.totalCount = this.rows.length;
        this.onActivate({ page: this.offsetValue });
    }
    checklength(event, obj) {
        const val = event.target.value.toLowerCase();
        if (val.length < 3) {
            obj['error'] = 'Floor name should be minimum 3 letter';
        } else if (val.length > 20) {
            obj['error'] = 'Floor name should be maximum 20 letter'
        } else {
            delete obj.error;
        }
    }

    saveDocument() {
        var reqDoc = [];
        let incr = 0;
        this.uploadingDoc = true;
        console.log('save doc', this.rowList_musicDoc);
        this.rowList_musicDoc.forEach((fileobj, item, Array) => {
            incr++;
            this.SettingService.saveFile(fileobj.fileEvent).subscribe(

                data => {
                    console.log('data', data);

                    reqDoc.push({
                        "fileName": fileobj.fileName,
                        "s3DocumentId": data.fileKey,
                        "isShared": fileobj.sharedStatus
                    });
                    if (Array.length == incr) {
                        setTimeout(() => {
                            let req = {
                                entries: reqDoc
                            }
                            this.SettingService.createDocument(req).subscribe(
                                data => {
                                    this.uploadingDoc = false;
                                    this.ErrorshowService.showRespMesg(data);
                                    this.closeRightNav();
                                    // this.updateMainTable();
                                },
                                err => {
                                    this.uploadingDoc = false;
                                    let showerror = JSON.parse(err._body);
                                    // console.log('error recieved',showerror);
                                    this.ErrorshowService.showRespMesg(showerror);
                                }
                            )
                        }, 1500);
                    }
                },
                err => {
                    this.uploadingDoc = false;
                    let showerror = JSON.parse(err._body);
                    // console.log('error recieved',showerror);
                    this.ErrorshowService.showRespMesg(showerror);
                }
            )
        });

        // this.snackBar.open(MESSAGES.msg["ERR15"],'', {
        //     duration: 1500
        // });
        // alert('document');
        // if (typeof this.cIndex == 'string') {
        //     console.log('!this.cIndex', this.cIndex, this.rowList_musicDoc);
        //     for (let list of this.rowList_musicDoc) {
        //         list['setindex'] = this.rows.length + 1;
        //         list['id'] = 'D00' + (this.rows.length + 1);
        //         list['cDate'] = moment().format('DD MMM YYYY');
        //         this.rows.push(list);
        //         this.updateMainTable();

        //     }
        // this.snackBar.open(MESSAGES.msg["document_added"], '', {
        //     duration: 1500
        // });
        //     this.closeRightNav();
        // }
        // else {

        //     console.log('this.cIndex - > true..', this.document_datas, this.cIndex);
        //     this.rows[this.cIndex] = this.document_datas;
        //     this.updateMainTable();
        //     this.snackBar.open(MESSAGES.msg["document_updated"], '', {
        //         duration: 1500
        //     });
        //     this.closeRightNav();
        // }
        // this.document_datas = {
        //     name: "",
        //     cDate: new Date(),
        //     id: ""
        // }
        // /* Edited Hareesh

        //  */
        // this.totalCount = this.rows.length;
        // this.onActivate({ page: this.offsetValue });
    }

    saveMusic() {
        this.uploadingDoc = true;
        if (typeof this.cIndex == 'string') {
            var reqDoc = [];
            var incr = 0;
            console.log('thisrowlistdocmusic', this.rowList_musicDoc);
            incr++;
            this.rowList_musicDoc.forEach((fileobj, item, Array) => {
                this.SettingService.saveFile(fileobj.fileEvent).subscribe(
                    data => {
                        fileobj['s3DocumentId'] = data.fileKey;
                        fileobj['isShared'] = fileobj.sharedStatus
                        if (Array.length == incr) {
                            let req = {
                                entries: this.rowList_musicDoc
                            }
                            this.SettingService.createMp3(req).subscribe(
                                data => {
                                    this.uploadingDoc = false;
                                    this.ErrorshowService.showRespMesg(data);
                                    this.closeRightNav();
                                    // this.updateMainTable();
                                    this.rowList_musicDoc.forEach(element => {
                                        this.rows.push(element)
                                    });
                                    delete this.rowList_musicDoc;
                                },
                                err => {
                                    this.uploadingDoc = false;
                                    let showerror = JSON.parse(err._body);
                                    // console.log('error recieved',showerror);
                                    this.ErrorshowService.showRespMesg(showerror);
                                }
                            )
                        }
                    },
                    err => {
                        this.uploadingDoc = false;
                        let showerror = JSON.parse(err._body);
                        // console.log('error recieved',showerror);
                        this.ErrorshowService.showRespMesg(showerror);
                    }
                )
            });
        } else {
            console.log('else');
            console.log('musiccc else', this.rowList_musicDoc, this.music_datas, this.cIndex);
            this.rows[this.cIndex] = this.music_datas;
            this.SettingService.updateMusicData(this.music_datas).subscribe(
                data => {
                    this.uploadingDoc = false;
                    this.updateMainTable();
                    this.ErrorshowService.showRespMesg(data);
                    this.onChangeTab();
                    this.closeRightNav();
                },
                err => {
                    this.uploadingDoc = false;
                    let showerror = JSON.parse(err._body);
                    // console.log('error recieved',showerror);
                    this.ErrorshowService.showRespMesg(showerror);

                }
            )

        }

        // if (typeof this.cIndex == 'string') {
        //     console.log('musiccc', this.cIndex);
        //     for (let list of this.rowList_musicDoc) {
        //         list['setindex'] = this.rows.length + 1;
        //         list['id'] = 'D00' + (this.rows.length + 1);
        //         list['cDate'] = moment().format('DD MMM YYYY');
        //         this.rows.push(list);
        //         this.updateMainTable();
        //     }
        //     this.snackBar.open(MESSAGES.msg["music_added"], '', {
        //         duration: 1500
        //     });
        //     this.closeRightNav();
        // }
        // else {
        //     console.log('musiccc else', this.music_datas, this.cIndex);
        //     this.rows[this.cIndex] = this.music_datas;
        //     this.updateMainTable();
        //     this.snackBar.open(MESSAGES.msg["music_updated"], '', {
        //         duration: 1500
        //     });
        //     this.closeRightNav();
        // }

        // this.music_datas = {
        //     fileName: '',
        //     cDate: new Date(),
        //     isShared: false
        // };
        /* Edited Hareesh

         */
        // this.totalCount = this.rows.length;
        // this.onActivate({ page: this.offsetValue });
    }

    saveCategory() {

        console.log("Save fro");
        if (typeof this.cIndex == 'string') {
            this.category_datas['setindex'] = this.rows.length + 1;
            this.category_datas['id'] = 'L00' + (this.rows.length + 1);
            this.category_datas['cDate'] = moment().format('DD MMM YYYY');
            let subClasses = [];
            for (let i = 0; i < this.category_datas.subCategories.length; i++) {
                subClasses.push(this.category_datas.subCategories[i]['name']);
            }
            let reqObj = {
                name: this.category_datas.name,
                subCategories: subClasses
            }
            console.log('reqob', reqObj);
            this.SettingService.calenderCreationSetting(reqObj).subscribe(
                data => {
                    if (data.statusCode == 201) {
                        this.onChangeTab();
                        this.rows.push(this.category_datas);
                        this.ErrorshowService.showRespMesg(data);
                    }
                    if (data.statusCode == 207) {
                        this.onChangeTab();
                        this.ErrorshowService.showRespMesg(data);
                    }
                },
                err => {
                    let showerror = JSON.parse(err._body);
                    // console.log('error recieved',showerror);
                    this.ErrorshowService.showRespMesg(showerror);
                }
            )
            this.updateMainTable();
            this.snackBar.open(MESSAGES.msg["class_added"], '', {
                duration: 1500
            });
            this.closeRightNav();
        }
        else {
            //console.log('this.category_datas', this.category_datas);
            //console.log(this.category_datas.subCategories);
            this.rows[this.cIndex] = this.category_datas;
            //console.log(this.rows);
            this.updateMainTable();
            let reqObj = {
                "catId": this.category_datas.id,
                "name": this.category_datas.name,
                "subCategoriesIdsToDelete": this.removeCategoaryList,
                "subCategoriesAddOrEdit": this.category_datas.subCategories
            };
            this.SettingService.updateCalenderSetting(reqObj).subscribe(
                data => {
                    if (data.statusCode == 200) {
                        // this.snackBar.open(MESSAGES.msg["class_upda ted"], '', {
                        //     duration: 1500
                        // });
                        this.closeRightNav();
                        this.ErrorshowService.showRespMesg(data);
                    }
                    if (data.statusCode == 207) {
                        this.onChangeTab();
                        this.ErrorshowService.showRespMesg(data);
                    }
                },
                err => {
                    let showerror = JSON.parse(err._body);
                    // console.log('error recieved',showerror);
                    this.ErrorshowService.showRespMesg(showerror);
                }
            )

        }

        this.category_datas = {
            name: '',
            cDate: new Date(),
            id: '',
            setindex: '',
            selectedColor: "",
            subCategories: [{ "name": "" }],
            color: [
                {
                    "name": "Air Force Blue",
                    "code": "bgColor-Air-Force-Blue",
                    "colorCoede": "#ADD8E6",
                    "checked": true
                },
                {
                    "name": "Absolute Zero",
                    "code": "bgColor-Absolute-Zero",
                    "colorCoede": "#00008B",
                    "checked": false
                },
                {
                    "name": "Ball Blue",
                    "code": "bgColor-Ball-Blue",
                    "colorCoede": "#39FF14",
                    "checked": false
                },
                {
                    "name": "Battery Charged Blue",
                    "code": "bgColor-Battery-Charged-Blue",
                    "colorCoede": "#228B22",
                    "checked": false
                },
                {
                    "name": "Bright Green",
                    "code": "bgColor-Bright-Green",
                    "colorCoede": "#FFFF00",
                    "checked": false
                }, {
                    "name": "Bright Yellow",
                    "code": "bgColor-Bright-Yellow",
                    "colorCoede": "#FFA500",
                    "checked": false
                },
                {
                    "name": "Cedar Chest",
                    "code": "bgColor-Cedar-Chest",
                    "colorCoede": "#FF0000",
                    "checked": false
                },
                {
                    "name": "Carnelian",
                    "code": "bgColor-Carnelian",
                    "colorCoede": "#FF69B4",
                    "checked": false
                },
                {
                    "name": "Carmine Red",
                    "code": "bgColor-Carmine-Red",
                    "colorCoede": "#000000",
                    "checked": false
                },
                {
                    "name": "Dim Gray",
                    "code": "bgColor-Dim-Gray",
                    "colorCoede": "#808080",
                    "checked": false
                }]
        }
        this.totalCount = this.rows.length;
        this.onActivate({ page: this.offsetValue });
    }
    /*
        New Created function
        In This function agian called updateMainTable() because refresh the in table
     */
    saveLink() {
        console.log('this.cIndex', this.cIndex, typeof this.cIndex);
        if (typeof this.cIndex == 'string') {
            this.link_datas;
            this.link_datas.isShared = this.link_datas.sharedStatus ? this.link_datas.sharedStatus : true;
            this.link_datas.linkAddress = this.link_datas.yourLink ? this.link_datas.yourLink : '';
            debugger
            this.SettingService.createLink(this.link_datas).subscribe(data => {
                this.closeRightNav();
                this.onChangeTab();
                //this.toastr.success(MESSAGES.msg["link_added"]);
                this.ErrorshowService.showRespMesg(data);
            }, err => {
                let showerror = JSON.parse(err._body);
                // console.log('error recieved',showerror);
                this.ErrorshowService.showRespMesg(showerror);
            })
            this.updateMainTable();
        }
        else {
            //console.log('this.link_datas' , this.link_datas);
            //console.log(this.link_datas);
            this.rows[this.cIndex] = this.link_datas;
            console.log(this.rows);
            this.updateMainTable();
            this.snackBar.open(MESSAGES.msg["link_updated"], '', {
                duration: 1500
            });
            this.closeRightNav();
        }
        this.link_datas = {
            title: '',
            cDate: new Date(),
            yourLink: '',
            id: '',
            setindex: ''
        }
        /* Edited Hareesh

         */
        this.totalCount = this.rows.length;
        this.onActivate({ page: this.offsetValue });
    }
    /*
        updateMainTable function fired at Curd operation time it is rised and refresh the data in
        table
     */
    updateMainTable() {
        // just to refresh table data, if we using api we can remove it.
        var copyRow = this.rows;
        this.rows = [];
        this.rows = copyRow;
        this.cIndex = '';
        this.rowList_musicDoc = [];
    }
    /*
     Click the cancel button then this function is fired
     */
    cancelfun() {
        // console.log("Cancel");
        this.openRightContainer = false;
    }

    /*
        This function is validate the entering new value and editing value in table
        user Services - MapService, MESSAGES
     */

    validations(vCode) {
        this.errorMap = new MapService();
        console.log('this.isNewDoc', this.isNewDoc);
        var regexp_empty = new RegExp(REGEX.replaceEmpty);
        if (this.selectedTabIndx == 0) {
            this.location_datas.name = this.location_datas.name.replace(regexp_empty, '');

            if (!this.location_datas['name'] || this.location_datas['name'] == '') {
                this.errorMap.put("locationName", MESSAGES.msg["ERR5"]);
            }
            if (!this.location_datas.floors || !this.location_datas.floors[0].name) {
                this.errorMap.put("floorName", MESSAGES.msg["Floor_required"]);
            }
        }
        // if (this.selectedTabIndx== 0) {
        //     alert(this.location_datas.floors.length);
        //     if (this.location_datas.floors.length == 0) {
        //         this.errorMap.put("floorName", MESSAGES.msg["Floor_required"]);
        //     }
        // } 
        else if (this.selectedTabIndx == 3 && this.isNewDoc) {
            if (this.rowList_musicDoc.length == 0) {
                console.log('errrr found...')
                this.errorMap.put("emptyArr", MESSAGES.msg["ERR10"]);
            }
        }
        else if (this.selectedTabIndx == 5 && this.isNewDoc) {
            console.log('errrr...')
            if (this.rowList_musicDoc.length == 0) {
                this.errorMap.put("emptyArr", MESSAGES.msg["ERR10"]);
            }
        }
        else if (this.selectedTabIndx == 4) {
            console.log('errr...');
            if (!this.link_datas['title'] && this.link_datas['title'] == '') {
                this.errorMap.put('linkTitle', MESSAGES.msg['ERR26']);
            }
            if (!this.link_datas['yourLink'] && this.link_datas['yourLink'] == '') {
                this.errorMap.put('yourLink', MESSAGES.msg['ERR27']);
            }
        } else if (this.selectedTabIndx == 1) {
            this.category_datas.name = this.category_datas.name.replace(regexp_empty, '');

            if (!this.category_datas['name'] || this.category_datas['name'] == '') {
                this.errorMap.put("locationName", MESSAGES.msg["ERR5"]);
            }
        }

        console.log('this.errorMap', this.errorMap);
        if (this.errorMap.isEmpty()) {
            return true;
        } else {
            return false;
        }
    }

    appendDatePickerIcon() {
        setTimeout(() => {
            var myDom = $('material-datepicker .datepicker');
            if (!myDom.hasClass("dtePicIconClr")) {
                myDom.append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-5"></span>');
            }
            var leftpanHeight = $('.tab-container').height() + 25;
            $('.custom-height').css({ height: leftpanHeight + "px" })
        }, 100)
    }
    getImage(code) {
        // alert(code);
        //return environment.apiHost+ 'file/' + code + "?authorization=" + localStorage.getItem("authorization");
        this.fileServices.getFile(code, 'USER').subscribe(data => {
            console.log('data', data);

            let res = JSON.parse(JSON.stringify(data));
            //this.image = 'data:image/jpeg;base64,'+res['_body'];
            var file = res['_body']; 
            this.getBase64(file).then(data => console.log(data));
             
                     
            //   this.image = domSanitizer.               
        }, err => {

        })
        //console.log('FileServices',  fileServices);

    }
    getBase64(file) { 
        return new Promise((resolve, reject) => {
             const reader = new FileReader(); 
             reader.readAsDataURL(file); 
             reader.onload = () => resolve(reader.result); 
             reader.onerror = error => reject(error); }); 
            }
    updateClubInfo() {
        if (this.clubUploadImg) {
            this.SettingService.saveFile(this.clubEvent).subscribe(
                data => {
                    if (data.statusCode == 200) {
                        let reqObj = {
                            "clubName": this.clubInfo.clubName,
                            "nameOfInsuerdOrg": this.clubInfo.clubName,
                            "ABN": this.clubInfo.abn,
                            "clubContact": this.clubInfo.contact,
                            "webSite": this.clubInfo.web,
                            "clubAddress": this.clubInfo.address,
                            "privacyPolicy": this.editor_privacyPolicy,
                            "absencePolicy": this.editor_absenceP,
                            "imageId": data.fileKey,
                            "aboutUs": this.editor_aboutUs
                        }
                        this.SettingService.UpdateClubInfo(reqObj).subscribe(
                            data => {
                                if (data.statusCode == 200) {
                                    this.ErrorshowService.showRespMesg(data);
                                }
                                if (data.statusCode == 207) {
                                    this.onChangeTab();
                                    this.ErrorshowService.showRespMesg(data);
                                }
                            },
                            err => {
                                let showerror = JSON.parse(err._body);
                                // console.log('error recieved',showerror);
                                this.ErrorshowService.showRespMesg(showerror);
                            }
                        )
                    }
                },
                err => {
                    let showerror = JSON.parse(err._body);
                    // console.log('error recieved',showerror);
                    this.ErrorshowService.showRespMesg(showerror);
                }
            );
        } else {
            let reqObj = {
                "clubName": this.clubInfo.clubName,
                "nameOfInsuerdOrg": this.clubInfo.clubName,
                "ABN": this.clubInfo.abn,
                "clubContact": this.clubInfo.contact,
                "webSite": this.clubInfo.web,
                "clubAddress": this.clubInfo.address,
                "privacyPolicy": this.editor_privacyPolicy,
                "absencePolicy": this.editor_absenceP
            }
            this.SettingService.UpdateClubInfo(reqObj).subscribe(
                data => {
                    if (data.statusCode == 200) {
                        this.ErrorshowService.showRespMesg(data);
                    }
                    if (data.statusCode == 207) {
                        this.onChangeTab();
                        this.ErrorshowService.showRespMesg(data);
                    }
                },
                err => {
                    let showerror = JSON.parse(err._body);
                    // console.log('error recieved',showerror);
                    this.ErrorshowService.showRespMesg(showerror);
                }
            )

        }

    }
    selectColor(row, rowChild): void {
        console.log('row', row);
        console.log('child', rowChild);
        row.color.forEach(colorObj => {
            colorObj['checked'] = colorObj.colorCoede == rowChild.colorCoede;
        });
        let reqObj = {
            "catId": row.id,
            "name": row.name,
            "colorCode": rowChild.colorCoede
        }
        this.SettingService.updateCalenderSetting(reqObj).subscribe(
            data => {
                this.ErrorshowService.showRespMesg(data);
            },
            err => {
                let showerror = JSON.parse(err._body);
                // console.log('error recieved',showerror);
                this.ErrorshowService.showRespMesg(showerror);
            }
        )
        // rowChild.checked = !rowChild.checked;
        // for (var i = 0; i < row.color.length; i++) {
        //     if (row.color[i].name == rowChild.name) {
        //         row.color[i].checked = true;
        //         row.selectedColor = row.color[i].code;
        //     } else {
        //         row.color[i].checked = false;
        //     }
        // }
        this.rows[row.setindex - 1] = row;
        this.updateMainTable();
    }
    onSelect({ selected }) {
        console.log('Select Event', selected, this.selected);
        this.selected.splice(0, this.selected.length);
        this.selected.push(...selected);
    }
    toggleExpandRow(row) {
        console.log('Toggled Expand Row!', row);
        row.expanded = !row.expanded;
        // this.toggleExpandRow = row;
        this.myTable.rowDetail.toggleExpandRow(row);
    }
    onDetailToggle(event) {
        console.log('Detail Toggled', event);
    }

    onActivate(event) {
        console.log('Activate Event', event);
        console.log('Activate Event', event);
        this.totalCount = this.rows.length;
        if (event.page) {
            this.rowsNumber = 0;
            this.offsetValue = event.page;
            console.log(event.page);
            if (event.page == 1 && this.totalCount >= 10) {
                this.rowsNumber = 10;
            } else if (event.page == 1 && this.totalCount < 10) {
                this.rowsNumber = this.totalCount;
            } else {
                console.log((this.totalCount - ((event.page - 1) * 10)));
                if ((this.totalCount - ((event.page - 1) * 10)) >= 10 || (this.totalCount - (event.page * 10)) >= 0) {
                    this.rowsNumber = 10 * (Number(event.page))
                } else {
                    this.rowsNumber = (10 * (Number(event.page) - 1)) + this.totalCount % 10;
                }

                console.log(this.rowsNumber);
            }
        } else {
            console.log(this.offsetValue);
        }

    }

    onChange(event: any): void {
        this.currentPage = event.offset;
    }

    trysetActive(e, ids) {
        console.log(ids);
        console.log('trysetActive', e);
        // e.css({'background': 'red'});
        $(".datatable-row-center.datatable-row-group").removeClass('highlightRow-custom');
        $(".link-click." + ids).parent().parent().parent().parent().addClass('highlightRow-custom');
    }
    /*
     add and remove floors
     */
    newFloor() {
        this.location_datas.floors.push({
            name: "",
            optional: true,
            isCreating: true
        })
    }
    removeFloor(floors, indx) {
        if (floors.id) {
            this.deleteIds.push(floors.id);
        }
        let getId = this.location_datas.floors[indx];
        this.location_datas.floors.splice(indx, 1);
    }
    /*
       add and remove subcategories
     */
    newSubCategory() {
        console.log('sub categories', this.category_datas.subCategories);
        this.category_datas.subCategories.push(
            {
                name: "",
                optional: true
            }
        )
    }
    removeSubCategory(indx, obj) {
        this.category_datas.subCategories.splice(indx, 1);
        this.removeCategoaryList.push(obj.id);
    }
    /*
        click the cancel button then this function is fired close side modal
     */
    closeRightNav() {
        console.log("Close");
        this.visibility = this.visibility == 'hidden' ? 'visible' : 'hidden';
    }
    // closeRightNavDelete(){
    //     if(this.visibility == 'hidden'){
    //         this.visibility = 'visible';
    //     }
    //
    // }

}
