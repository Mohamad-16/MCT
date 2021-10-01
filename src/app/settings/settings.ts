import { Component, ChangeDetectorRef, ViewChild, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MapService } from '../services/errMapServices/errMapService';
import { MESSAGES } from "../services/messages/messages.services";
import { REGEX } from "../services/regx.service";
import { SharedDataService } from '../services/sharedDataService';
import { LocationService } from "../services/locationService";
import { TeamService } from '../services/team.service';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { trigger, state, style, transition, animate, keyframes } from '@angular/animations';
import { FileReaderEvent } from "../interface/fileReader.interface";
import * as $ from "jquery";
import * as moment from 'moment';
import { MdSnackBar } from '@angular/material';
import { SettingService } from '../services/settingService';
import { ErrorshowService } from '../services/error_show.service';
import { ToastsManager } from 'ng2-toastr';
import { environment } from '../../environments/environment';
import { FileServices } from '../services/file.service';
import { DomSanitizer } from '@angular/platform-browser';
import { from } from 'rxjs/observable/from';
import * as _ from 'underscore';
import { INgxMyDpOptions, IMyDateModel } from 'ngx-mydatepicker';
import { getImageUrl } from "../shared/utilities/utils";
//season data object
export interface SeasonData {
    from: Date,
    to: Date,
    registrationOpen: Date,
    status: String
}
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
})
export class SettingComponent implements OnInit {
    showLoader: boolean = false;
    removeCategoaryList = [];
    toggleSubList: any;
    colorList: any;
    searchLocation: any;
    state: string = 'slideOut';
    errorMap: any;
    selectedTabIndx: number = 8;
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
    fileTypes_doc: any = ['pdf'];
    fileType_logo: any = ["jpg", "gif", "bmp", "png", "jpeg", "tiff"];
    fileSizes: any = [20, 400];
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
    isConfirmingEventTypeEdit: boolean = false
    image: any = false;
    rootUrl: String = environment.apiHost;
    rowCount: number = 0;
    curIndex: number;
    uploadProgressText = '';
    seasonData: any = {};
    actualIndex = 0;
    dateFormat = "DD-MM-YYYY";
    seasonValid = {
        startDate: new Date(new Date().setMonth(new Date().getMonth() - 1)),
        endDate: new Date(new Date().setMonth(new Date().getMonth() - 1)),
        regStartDate: new Date(new Date().setMonth(new Date().getMonth() - 1)),
        formattedDate: moment(new Date()).format("YYYY/MM/DD")
    }
    defaultEventType = ["Team", "Class", "Social Event", "Competitions"]
    public editor;
    public editor_privacyPolicy = `<h3>I am Example content</h3>`;
    public editor_absenceP = `<h3>I am Example content</h3>`;
    public editor_aboutUs = `<h3>I am Example content</h3>`;
    device: number = 1;
    /*
       Options for editor
     */
    public editorOptions = {
        placeholder: "insert content...",
        modules: {
            // toolbar: [
            //     ['bold', 'italic', 'underline', 'strike'],
            //     [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            //     [{ 'color': [] }, { 'background': [] }],
            //     [{ 'script': 'sub' }, { 'script': 'super' }],
            //     [{ 'font': [] }],
            //     [{ 'align': [] }],
            //     ['link', 'image'],
            //     ['clean']
            // ]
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
    tempLoactionObj: any;
    tempCategoryObj: any;
    tempClubInfoObj: any;
    ClubInfoObj: any;
    tempDocObj: any;
    tempMusicObj: any;
    tempLinkObj: any;
    tempSeasonobj: any;
    isDefaultEvent: boolean;
    // @ViewChild('myTable') table: any;
    isFloor: boolean;
    startDateOptions: INgxMyDpOptions = {
        // other options...
        dateFormat: 'dd/mm/yyyy',
        showTodayBtn: true,
        maxYear: 9999,
        //disableDateRanges: [{ end: { year: this.today.getFullYear(), month: this.today.getMonth() + 1, day: this.today.getDate() + 1 }, begin: { year: 1970, month: 1, day: 1 } }],
    };

    endDateOptions: INgxMyDpOptions = {
        // other options...
        dateFormat: 'dd/mm/yyyy',
        showTodayBtn: true,
        maxYear: 9999,
        //disableDateRanges: [{ end: { year: this.today.getFullYear(), month: this.today.getMonth() + 1, day: this.today.getDate() + 1 }, begin: { year: 1970, month: 1, day: 1 } }],
    };
    regDateOptions: INgxMyDpOptions = {
        // other options...
        dateFormat: 'dd/mm/yyyy',
        showTodayBtn: true,
        maxYear: 9999,
        //disableDateRanges: [{ end: { year: this.today.getFullYear(), month: this.today.getMonth() + 1, day: this.today.getDate() + 1 }, begin: { year: 1970, month: 1, day: 1 } }],
    };
    model: any = { jsdate: new Date() };
    formOptions: any;
    fileSizes2: any = [20, 400]
    docTypes: any = ['pdf'];

    getImageUrl = getImageUrl
    signupDocuments: any = []

    constructor(public toastr: ToastsManager,
        public ErrorshowService: ErrorshowService,
        private SettingService: SettingService,
        private TeamService: TeamService,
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
        //console.log('editor blur!', quill);
    }

    onEditorFocused(quill) {
        //console.log('editor focus!', quill);
    }

    onEditorCreated(quill) {
        this.editor = quill;
        //console.log('quill is ready! this is current quill instance object', quill);
    }

    onContentChanged({ quill, html, text }) {
        //console.log('quill content is changed!', quill, html, text);
    }

    ngOnInit() {
        //console.log("seasonValid == >", this.seasonValid.startDate);

        $('.mat-list-item').removeClass('open');  // remoce active class
        $('.Settings_state').addClass('open'); // add Active class

        /*
         This function is fired to new location click in dashboard
         services - sharedDataService
         callback - toShowRightContainer('new')
         */
        // setTimeout(() => {
        if (this.sharedDataService.get() == 1) {
            this.actualIndex = 1;
            setTimeout(() => {
                this.toShowRightContainer('new');
            }, 100)
        }
        // }, 100)


        this.clubInfo = {
            clubName: '',
            abn: '',
            contact: '',
            web: '',
            address: '',
            imageId: ''
        }

        this.metaJsonfile = [
            'getLocationList',
            'getCalenderSetting',
            'getClubInformation',
            'getDocumentList',
            'getLinksList',
            'getMusicList',
            '',
            '',
            'getSeasonDatesList'
        ];
        this.filterQuery = {
            "pagination": {
                "page": 0,
                "limit": 100,
                "index": 0
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": []
            }
        };

        this.globalColumnList = [
            {
                list: [
                    // {
                    //     key: "checkbox",
                    //     width: 30,
                    //     dynamicClass: 'width60px'
                    // },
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
                        //width: 300
                    },
                    {
                        label: 'Status',
                        key: 'isActive',
                        dynamicClass: 'text-center width76px',
                        // Modified
                        //width: 300

                    },
                    {
                        label: 'Visible in Sign up',
                        key: 'isHiddenInSignup',
                        // Modified
                        dynamicClass: 'width100px'
                    },
                    // {
                    //     label: '',
                    //     key: 'statusAction',
                    // },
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
                        key: 'name',
                        width: 480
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
                        width: 600
                    },
                    // {
                    //     label: 'Color',
                    //     key : 'selectedColor',
                    //     width: 300
                    // },
                    // {
                    //     label: 'Action',
                    //     key: 'deleteAction',
                    //     id: '_id',
                    //     //width:
                    //     dynamicClass: 'width76px'
                    // }
                ]
            },
            {
            },
            {
                list: [
                    // {
                    //     key: "checkbox",
                    //     // width : 30,
                    //     dynamicClass: 'width60px'
                    // },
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
                    // {
                    //     label: 'Club share status',
                    //     key: 'isShared'
                    // },
                    {
                        label: 'Uploaded On',
                        key: 'createdAt',
                        //width: 100
                    },
                    {
                        label: 'Viewed By',
                        key: 'isStaffOnly',
                        dynamicClass: 'text-center'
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
                    // {
                    //     key: "checkbox",
                    //     // width : 30,
                    //     dynamicClass: 'width60px'
                    // },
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
                        label: 'Viewed By',
                        key: 'isStaffOnly',
                        dynamicClass: 'text-center'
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
                    // {
                    //     key: "checkbox",
                    //     // width : 30,
                    //     dynamicClass: 'width60px'
                    // },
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
                    // {
                    //     label: 'Club share status',
                    //     key: 'isShared'
                    // },
                    {
                        label: 'Uploaded On',
                        key: 'createdAt',
                        //width: 100
                    },
                    {
                        label: 'Viewed By',
                        key: 'isStaffOnly',
                        dynamicClass: 'text-center'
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
                list: []
            },
            {
                list: []
            },
            {
                list: [
                    // {
                    //     key: "checkbox",
                    //     dynamicClass: 'width60px'
                    // },
                    {
                        label: '#',
                        key: 'setindex',
                        dynamicClass: 'width60px'
                    },
                    {
                        label: 'Start Date',
                        key: 'startDate',
                        type: 'date'
                    },
                    {
                        label: 'End Date',
                        key: 'endDate',
                        type: 'date'
                    },
                    {
                        label: 'Registration Open',
                        key: 'regStartDate',
                        type: 'date'
                    },
                    {
                        label: 'Status',
                        key: 'isActive',
                        dynamicClass: 'text-center'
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
            setindex: '',
            isActive: true
        };
        this.music_datas = {
            fileName: '',
            cDate: new Date(),
            isShared: true,
        };
        this.document_datas = {
            fileName: '',
            cDate: new Date(),
            isShared: true,
            isStaffOnly: false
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
        // this.isFloor = this.location_datas.floors.length > 0 ? true : false;
        this.startDateOptions = {
            // other options...
            dateFormat: 'dd/mm/yyyy',
            showTodayBtn: true,
            maxYear: 9999,
            disableUntil: {
                year: new Date().getFullYear(),
                month: new Date().getMonth() + 1,
                day: new Date().getDate() - 1
            },
            // disableSince: {
            //     year: new Date().getFullYear(),
            //     month: new Date().getMonth() + 1,
            //     day: new Date().getDate(),
            // }
            //disableDateRanges: [{ end: { year: this.today.getFullYear(), month: this.today.getMonth() + 1, day: this.today.getDate() + 1 }, begin: { year: 1970, month: 1, day: 1 } }],
        }
        this.endDateOptions = {
            // other options...
            dateFormat: 'dd/mm/yyyy',
            showTodayBtn: true,
            maxYear: 9999,
            disableUntil: {
                year: new Date().getFullYear(),
                month: new Date().getMonth() + 1,
                day: new Date().getDate() - 1,
            }

            //disableDateRanges: [{ end: { year: this.today.getFullYear(), month: this.today.getMonth() + 1, day: this.today.getDate() + 1 }, begin: { year: 1970, month: 1, day: 1 } }],
        }
        this.regDateOptions = {
            // other options...
            dateFormat: 'dd/mm/yyyy',
            showTodayBtn: true,
            maxYear: 9999,
            disableUntil: {
                year: new Date().getFullYear(),
                month: new Date().getMonth() + 1,
                day: new Date().getDate() - 1
            },
            // disableSince: {
            //     year: new Date().getFullYear(),
            //     month: new Date().getMonth() + 1,
            //     day: new Date().getDate(),
            // }
            //disableDateRanges: [{ end: { year: this.today.getFullYear(), month: this.today.getMonth() + 1, day: this.today.getDate() + 1 }, begin: { year: 1970, month: 1, day: 1 } }],
        }
        this.onChangeTab();

    };

    //log amplitude event 
    logAmplitudeEvent(eventName): void {
        let metaEvents = {
            0: "ADMIN_SETTINGS_Location_VISIT",
            1: "ADMIN_SETTINGS_CALENDAR_SETTINGS_VISIT",
            2: "ADMIN_SETTINGS_CLUB_INFO_VISIT",
            3: "ADMIN_SETTINGS_DOCUMENTS_VISIT",
            4: "ADMIN_SETTINGS_LINKS_VISIT",
            5: "ADMIN_SETTINGS_MUSIC_VISIT",
        }
        let amplitudeData = {
            eventName: eventName ? eventName : metaEvents[this.selectedTabIndx],
            eventProperties: {}
        }
        this.ErrorshowService.logAmplitudeEvent(amplitudeData);
    };





    getInitialData(cb) {
        this.showLoader = true;
        //console.log('ineex', this.selectedTabIndx, this.metaJsonfile[this.selectedTabIndx]);
        if (this.selectedTabIndx != 0 && this.selectedTabIndx != 5 && this.selectedTabIndx != 2 && this.selectedTabIndx != 3 && this.selectedTabIndx != 1 && this.selectedTabIndx != 4 && this.selectedTabIndx != 8) {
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
            this.SettingService[this.metaJsonfile[this.selectedTabIndx]](this.filterQuery).subscribe(
                data => {
                    if (data.result.pageInfo && data.result.pageInfo[0]) {
                        this.totalCount = data.result.pageInfo[0].count;
                        this.rowCount = data.result.pageInfo[0].count;
                        this.rowsNumber = data.result.pageInfo[0].count > 10 ? 10 : data.result.data.length;
                    } else {
                        this.totalCount = 0;
                        this.rowCount = 0;
                        this.rowsNumber = 0;
                    }
                    cb(data.result.data);
                },
                err => { this.errFunc(err); }
            )
        } else if (this.selectedTabIndx == 3) {
            //console.log('this.filterQuery', this.filterQuery);
            this.SettingService[this.metaJsonfile[this.selectedTabIndx]](this.filterQuery).subscribe(
                data => {
                    if (data.result.pageInfo && data.result.pageInfo[0]) {
                        this.totalCount = data.result.pageInfo[0].count;
                        this.rowCount = data.result.pageInfo[0].count;
                        this.rowsNumber = data.result.pageInfo[0].count > 10 ? 10 : data.result.data.length;
                    } else {
                        this.totalCount = 0;
                        this.rowCount = 0;
                        this.rowsNumber = 0;
                    }
                    cb(data.result.data);
                },
                err => { this.errFunc(err); }
            )
        } else if (this.selectedTabIndx == 4) {
            this.SettingService[this.metaJsonfile[this.selectedTabIndx]](this.filterQuery).subscribe(
                data => {
                    if (data.result.pageInfo && data.result.pageInfo[0]) {
                        this.totalCount = data.result.pageInfo[0].count;
                        this.rowCount = data.result.pageInfo[0].count;
                        this.rowsNumber = data.result.pageInfo[0].count > 10 ? 10 : data.result.data.length;
                    } else {
                        this.totalCount = 0;
                        this.rowCount = 0;
                        this.rowsNumber = 0;
                    }
                    cb(data.result.data);
                },
                err => { this.errFunc(err); }
            )
        } else if (this.selectedTabIndx == 8) {
            //console.log('this.filterQuery', this.filterQuery);
            this.SettingService[this.metaJsonfile[this.selectedTabIndx]](this.filterQuery).subscribe(
                data => {
                    if (data.result.pageInfo && data.result.pageInfo[0]) {
                        this.totalCount = data.result.pageInfo[0].count;
                        this.rowCount = data.result.pageInfo[0].count;
                        this.rowsNumber = data.result.pageInfo[0].count > 10 ? 10 : data.result.data.length;
                    } else {
                        this.totalCount = 0;
                        this.rowCount = 0;
                        this.rowsNumber = 0;
                    }
                    cb(data.result.data);
                },

                err => {
                    //console.log('err', err);
                    this.errFunc(err);
                }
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
                    //console.log('color clist', this.colorList);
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
                        element['color'] = this.colorList;

                        if (element.name == 'Class') {
                            element['toolTipText'] = "Casual &/or Regular Classes"
                        }
                        else if (element.name == 'Team') {
                            element['toolTipText'] = "Events for your Teams"
                        }
                        else if (element.name == 'Social Event') {
                            element['toolTipText'] = "Club Events"
                        }
                        else if (element.name == 'Competitions') {
                            element['toolTipText'] = "Assign these to Teams"
                        }
                        // else {
                        //     element['toolTipText'] = "Regular Event Properties"
                        // }
                    });
                    setTimeout(() => {
                        // data.result.push(this)
                        cb(data.result);
                    }, 1500);

                },
                err => { this.errFunc(err); }
            )
        } else if (this.selectedTabIndx == 2) {
            this.SettingService[this.metaJsonfile[this.selectedTabIndx]]().subscribe(
                data => {
                    //console.log('data response clubinfo', data);


                    // if (data.result.length > 10) {
                    //     this.rowsNumber = 10;
                    // } else {
                    //     this.rowsNumber = data.result.length;
                    // }
                    // let resultObj=[];
                    // //console.log('color clist',this.colorList);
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
        this.showLoader = false;
        //let showerror = JSON.parse(err._body);
        //this.ErrorshowService.Showerror(showerror);
    }
    /*
     Select the tab in location(in:0), Documents(in:1), Music(in:2), ClubInfo(in:3) in table view
     in column list and data (respective to set the data)
     Fired function : getInitialData
     */
    onChangeTab() {
        //console.log('this.selectedTabIndx', this.actualIndex, this.selectedTabIndx);
        if (this.actualIndex == 0) {
            this.selectedTabIndx = 8;
        } else {
            this.selectedTabIndx = this.actualIndex - 1;
        }
        //console.log('this.selectedTabIndx', this.actualIndex, this.selectedTabIndx);

        this.errorMap = new MapService();
        this.showLoader = true;
        this.selected = [];
        this.openRightContainer = false;
        this.visibility = 'hidden';
        this.cIndex = '';
        this.rowList_musicDoc = [];

        if (this.curIndex != this.selectedTabIndx) {
            this.currentPage = 0;
            this.offsetValue = 1;
            //console.log('this.offsetValue', this.offsetValue, this.offset);
            this.filterQuery.pagination.page = 0;
            this.filterQuery.pagination.index = 0;
            this.logAmplitudeEvent(false)
        }
        if (this.selectedTabIndx != 2) {
            this.showLoader = true;
            this.columnList = this.globalColumnList[this.selectedTabIndx]['list'];
            //console.log(this.columnList);
            this.getInitialData((data) => {
                if (this.selectedTabIndx != 3 && this.selectedTabIndx != 4 && this.selectedTabIndx != 5) {
                    //console.log('data', data)
                    let i = 1;
                    this.rows = [];
                    this.temp = [];
                    for (let obj of data) {
                        obj['setindex'] = i;
                        this.rows.push(obj);
                        this.temp.push(obj);
                        i++;
                    }
                    //this.totalCount = this.rows.length;
                    this.onActivate({ page: this.filterQuery.pagination.page + 1 })
                } else {
                    //console.log('data', data, this.filterQuery.pagination)
                    let i = this.filterQuery.pagination.index + 1;
                    this.rows = [];
                    this.temp = [];
                    for (let obj of data) {
                        obj['setindex'] = i;
                        this.rows.push(obj);
                        this.temp.push(obj);
                        i++;
                    }

                    this.onActivate({ page: this.filterQuery.pagination.page + 1 })
                }
                // //console.log('this.rowsthis.rowsthis.rowsthis.rows', this.rows, this.showLoader);
                // alert(this.showLoader);
                this.showLoader = false;
            });
        }
        else {
            this.SettingService[this.metaJsonfile[this.selectedTabIndx]]().subscribe(
                data => {
                    //console.log('data response', data);
                    this.tempClubInfoObj = JSON.parse(JSON.stringify(data.result));
                    this.clubInfo.clubName = data.result.clubName;
                    this.clubInfo.abn = data.result.ABN;
                    this.clubInfo.contact = data.result.clubContact;
                    this.clubInfo.web = data.result.webSite;
                    this.clubInfo.address = data.result.clubAddress;
                    this.clubInfo.imageId = data.result.imageId
                    this.clubInfo.hideAASCFWaiver = data.result.hideAASCFWaiver
                    this.clubInfo.hideAASCFRegistration = data.result.hideAASCFRegistration
                    this.clubInfo.hideAttendancePolicy = data.result.hideAttendancePolicy
                    this.clubInfo.signupDocuments = _.isEmpty(data.result.signupDocuments) ? [] : data.result.signupDocuments
                    this.editor_privacyPolicy = data.result.privacyPolicy;
                    this.editor_absenceP = data.result.absencePolicy;
                    this.editor_aboutUs = data.result.aboutUs;
                    this.getImageUrl(this.clubInfo.imageId);
                    this.signupDocuments = this.clubInfo.signupDocuments
                    // if (data.result.length > 10) {
                    //     this.rowsNumber = 10;
                    // } else {
                    //     this.rowsNumber = data.result.length;
                    // }
                    // let resultObj=[];
                    // //console.log('color clist',this.colorList);
                    // data.result.forEach(element => {
                    //     element['color'] = this.colorList;
                    // });
                    // setTimeout(()=>{
                    //     data.result.push(this)
                    //     cb(data.result);
                    // },1500);

                },
                err => {
                    //console.log('test');

                    this.errFunc(err);
                }
            )
            //console.log();

            this.showLoader = false;
        }


        // //console.log('this.rows', this.rows);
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

    changeLocationStatus(locationID, activate) {
        var url = "web/api/v1/settings/locations/" + locationID
        var reqObject = {
            "isActivate": activate
        }
        this.uploadingDoc = true;
        this.SettingService.changeLocationStatus(reqObject, url).subscribe(
            data => {
                this.ErrorshowService.showRespMesg(data);
                this.uploadingDoc = false;
                this.onChangeTab()
            },
            err => {
                let showerror = JSON.parse(err._body);
                this.uploadingDoc = false;
                this.ErrorshowService.showRespMesg(showerror);
            }
        )
    }

    deleteAction(event, res) {
        var url = '';
        //console.log('event, res', event, res);
        //console.log('this.selectedTabIndx', this.selectedTabIndx);

        if (this.selectedTabIndx == 0) {
            this.logAmplitudeEvent('ADMIN_SETTINGS_LOCATIONS_DELETE')
            url = 'web/api/v1/settings/locations/' + res.id;
        } else if (this.selectedTabIndx == 1) {
            url = '';
        } else if (this.selectedTabIndx == 3) {
            this.logAmplitudeEvent('ADMIN_SETTINGS_DOCUMENTS_DELETE')
            url = 'web/api/v1/settings/documents/delete';
        } else if (this.selectedTabIndx == 2) {
            url = '';
        } else if (this.selectedTabIndx == 4) {
            this.logAmplitudeEvent('ADMIN_SETTINGS_LINK_DELETE')
            url = 'web/api/v1/settings/links/delete';
        } else if (this.selectedTabIndx == 5) {
            this.logAmplitudeEvent('ADMIN_SETTINGS_MUSIC_DELETE')
            url = 'web/api/v1/settings/music_file/delete';
        } else if (this.selectedTabIndx == 8) {
            this.logAmplitudeEvent('ADMIN_SETTINGS_SEASON_DELETE')
            url = 'web/api/v1/seasons/' + res._id;
        }
        this.uploadingDoc = true;

        if (this.selectedTabIndx == 0 || this.selectedTabIndx == 8) {
            this.SettingService.delete(url).subscribe(
                data => {
                    this.ErrorshowService.showRespMesg(data);
                    this.uploadingDoc = false;
                    if (this.currentPage > 0) {
                        this.currentPage = (this.rows.length % 10 == 1) ? this.currentPage - 1 : this.currentPage
                    }

                    this.onChangeTab()
                },
                err => {
                    let showerror = JSON.parse(err._body);
                    this.uploadingDoc = false;
                    this.ErrorshowService.showRespMesg(showerror);
                }
            )
        }
        else {
            let reqObj = {
                "id": res._id,
                "isDeleteAll": false
            }
            this.SettingService.deleteSettings(reqObj, url).subscribe(
                data => {
                    this.ErrorshowService.showRespMesg(data);
                    this.uploadingDoc = false;
                    this.onChangeTab()
                    //this.rows.splice(res.$$index, 1);
                },
                err => {
                    let showerror = JSON.parse(err._body);
                    this.uploadingDoc = false;
                    this.ErrorshowService.showRespMesg(showerror);
                }
            )
        }
    }
    deleteSubCategory(event, res, row, value, indx) {
        // //console.log(event);
        // //console.log(res);
        //console.log(row);
        //console.log(value);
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
        this.logAmplitudeEvent('ADMIN_SETTINGS_SUBCAT_DELETE')
        this.SettingService.updateCalenderSetting(reqObj).subscribe(
            data => {
                if (data.statusCode == 200) {
                    row.subCategories.splice(indx, 1);
                    this.rows[event - 1] = row;
                    this.ErrorshowService.showRespMesg(data);
                    this.onChangeTab();
                }
                if (data.statusCode == 207) {
                    this.onChangeTab();
                    this.ErrorshowService.showRespMesg(data);
                }
            },
            err => {
                let showerror = JSON.parse(err._body);
                // //console.log('error recieved',showerror);
                this.ErrorshowService.showRespMesg(showerror);
            }
        )

        // this.updateMainTable();
        // var afterDelete =  JSON.parse(JSON.stringify(this.rows));
        // var deleteSubCategory = afterDelete.splice()
    }

    delete_musicDoc(res) {
        //console.log('ressss', res);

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
        // ////console.log("DeleteAll");
        // var deleteAllAfterRows = JSON.parse(JSON.stringify(this.rows));
        // ////console.log(this.selected.length);
        // for (var i = (this.selected.length - 1); i >= 0; i--) {
        //     for (var j = (deleteAllAfterRows.length - 1); j >= 0; j--) {
        //         if (this.selected[i].id == deleteAllAfterRows[j].id && this.selected[i].title == deleteAllAfterRows[j].title && this.selected[i].setindex == deleteAllAfterRows[j].setindex) {
        //             //console.log(deleteAllAfterRows[j]);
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
            url = '';
        } else if (this.selectedTabIndx == 2) {
            url = '';
        } else if (this.selectedTabIndx == 3) {
            url = 'web/api/v1/settings/documents/delete';
        } else if (this.selectedTabIndx == 4) {
            url = 'web/api/v1/settings/links/delete';
        } else if (this.selectedTabIndx == 5) {
            url = 'web/api/v1/settings/music_file/delete';
        }
        let reqObj = {
            "isDeleteAll": true
        }
        this.SettingService.deleteSettings(reqObj, url).subscribe(
            data => {
                this.ErrorshowService.showRespMesg(data);
                this.rows = [];
                this.onChangeTab();
            },
            err => {
                let showerror = JSON.parse(err._body);
                // //console.log('error recieved',showerror);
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
        //console.log()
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
        //console.log('res', res.target.files[0].size);
        //console.log('res', res.target.files[0].size <= 2e+7);
        this.errorMap = new MapService();
        var obj;
        if (this.selectedTabIndx == 2) {
            if (res.target.files[0].size <= 2e+7) {
                //console.log('check file size', res.target.files[0].size)
                obj = {
                    fileName: res.target.files[0].name,
                    fileEvent: res.target.files[0],
                    cDate: new Date(),
                    setindex: this.rowList_musicDoc.length + 1,
                    sharedStatus: true
                }


                this.rowList_musicDoc.push(obj)

            } else {
                this.ErrorshowService.showRespMesg({ statusCode: 400, statusMessage: "Please upload file size below 20Mb" });
                this.snackBar.open('File size exceeds the limit', '', {
                    duration: 1500,
                    extraClasses: ['blue-snackbar']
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
                // obj.fileName = `${obj.fileNameAlone}.${obj.fileNameExtenstion}`;

                this.rowList_musicDoc.push(obj)
            } else {
                this.ErrorshowService.showRespMesg({ statusCode: 400, statusMessage: 'Please upload file size below 20Mb' });
                this.snackBar.open('File size exceeds the limit', '', {
                    duration: 1500,
                    extraClasses: ['blue-snackbar']
                });
            }
        }

        //rowList_musicDoc
        //this.contractFiles.push(res.target.files[0].name);
    }
    checkSharedStatus(event, i) {
        //console.log('event', event);

    }
    updateFilter(event) {
        //console.log('event triggered', event.target.value.toLowerCase());
        const val = event.target.value.toLowerCase();

        // filter our data
        const temp = this.temp.filter(function (d) {
            //console.log('tempvalue', d);
            if (d.name) {
                return d.name.toLowerCase().indexOf(val) !== -1 || !val;
            } else if (d.fileName) {
                return d.fileName.toLowerCase().indexOf(val) !== -1 || !val;

            }
            else if (d.title) {
                return d.title.toLowerCase().indexOf(val) !== -1 || !val;

            }
        });

        // update the rows
        this.rows = temp;
        // Whenever the filter changes, always go back to the first page
        // this.table.offset = 0;
    }

    fileUpload_clubLogo(event: any, res) {
        //console.log('res', res);
        var reader = new FileReader();
        this.clubUploadImg = true;
        reader.onload = (e: FileReaderEvent) => {
            //console.log(e.target)
            this.clubLogo = e.target.result;
        };
        reader.readAsDataURL(event.target.files[0]);
        this.clubEvent = event.target.files[0];
    }

    toShowRightContainer(obj, index?: any) {
        //console.log(obj, index);
        // this.tempObj = obj;


        //console.log(this.tempLoactionObj);
        this.sharedDataService.set(0);
        this.openRightContainer = true;
        this.visibility = 'visible';
        this.isNewDoc = obj == 'new' ? true : false;
        if (obj == 'new') {
            this.seasonData.startDate = null
            this.seasonData.endDate = null
            this.seasonData.regStartDate = null
        }
        this.cIndex = index ? index - 1 : '';
        this.errorMap = new MapService();
        //console.log(this.cIndex);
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
                this.tempLoactionObj = JSON.parse(JSON.stringify(obj));
                this.location_datas = {
                    name: obj.name,
                    cDate: new Date(obj.cDate),
                    id: obj.id,
                    setindex: obj.setindex,
                    floors: obj.floors,
                    isActive: obj.isActive
                }
            }
        }
        else if (this.selectedTabIndx == 3) {
            if (obj == 'new') {
                this.document_datas = {
                    fileName: '',
                    cDate: new Date(),
                    isShared: true,
                    id: obj.id,
                    setindex: obj.setindex,
                    isStaffOnly: false
                }
            }
            else {
                this.tempDocObj = JSON.parse(JSON.stringify(this.document_datas))
                this.document_datas = {
                    fileNameWOExtenstion: obj.fileName.split('.').slice(0, -1).join('.'),
                    ex: obj.fileName.split('.').pop(),
                    cDate: new Date(obj.cDate),
                    isShared: obj.isShared,
                    id: obj._id,
                    setindex: obj.setindex,
                    isStaffOnly: obj.isStaffOnly
                }
                this.document_datas.fileName = this.document_datas.fileNameWOExtenstion + "." + obj.fileName.split('.').pop()


            }
        }
        else if (this.selectedTabIndx == 5) {
            if (obj == 'new') {
                delete this.music_datas;
                this.music_datas = {
                    fileName: '',
                    cDate: new Date(),
                    isShared: true,
                    id: obj.id,
                    setindex: obj.setindex,
                    isStaffOnly: false,
                    haveRights: false
                }
            }
            else {
                this.tempMusicObj = JSON.parse(JSON.stringify(obj))
                //console.log("---->", obj)
                this.music_datas = {
                    fileNameWOExtenstion: obj.fileName.split('.').slice(0, -1).join('.'),
                    ex: obj.fileName.split('.').pop(),
                    cDate: new Date(obj.cDate),
                    isShared: obj.isShared,
                    id: obj._id,
                    setindex: obj.setindex,
                    isStaffOnly: obj.isStaffOnly
                }

                this.music_datas.fileName = this.music_datas.fileNameWOExtenstion + "." + obj.fileName.split('.').pop()

            }
            //console.log("this.music_datas['fileName']", this.music_datas['fileName']);

        }
        //for season dates
        else if (this.selectedTabIndx == 8) {
            if (obj == 'new') {
                delete this.seasonData;
                // this.seasonData = {

                // }
                this.seasonData = {
                    startDate: null,
                    endDate: null,
                    regStartDate: null,
                    startDateModel: null,
                    endDateModel: null,
                    regStartDateModel: null
                }
            }
            else {
                this.tempSeasonobj = JSON.parse(JSON.stringify(obj))
                // this.seasonData = {
                //     startDate: new Date(obj.startDate),
                //     endDate: new Date(obj.endDate),
                //     regStartDate: new Date(obj.regStartDate),
                //     id: obj._id,
                //     setindex: obj.setindex,
                //     //isActive: obj.isActive
                // }
                this.seasonData = {
                    startDate: new Date(obj.startDate),
                    endDate: new Date(obj.endDate),
                    regStartDate: new Date(obj.regStartDate),

                    startDateModel: { jsdate: new Date(obj.startDate) },
                    endDateModel: { jsdate: new Date(obj.endDate) },
                    regStartDateModel: { jsdate: new Date(obj.regStartDate) },
                    id: obj._id,
                    setindex: obj.setindex,
                    //isActive: obj.isActive
                }
            }
            // //console.log('this.seasonData', this.seasonData);

        }
        else if (this.selectedTabIndx == 4) {
            if (obj == 'new') {
                this.link_datas = {
                    title: '',
                    cDate: new Date(),
                    yourLink: '',
                    isShared: true,
                    id: '',
                    setindex: '',
                    isStaffOnly: false
                }
            }
            else {
                this.tempLinkObj = JSON.parse(JSON.stringify(obj));
                this.link_datas = {
                    title: obj.title,
                    cDate: new Date(),
                    yourLink: obj.linkAddress,
                    sharedStatus: obj.isShared,
                    id: obj._id,
                    setindex: obj.setindex,
                    isShared: obj.isShared,
                    isStaffOnly: obj.isStaffOnly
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
                this.isConfirmingEventTypeEdit = false
                this.tempCategoryObj = JSON.parse(JSON.stringify(obj));
                this.category_datas = JSON.parse(JSON.stringify(obj));

            }
        }
        else {

        }
        this.appendDatePickerIcon();
        ////console.log(this.music_datas , this.document_datas, this.location_datas);
    }
    /*
        Create new
     */
    updateLocationNotify() {
        if ((this.tempLoactionObj) && ((!_.isEqual(this.tempLoactionObj.name, this.location_datas.name)) || (!_.isEqual(this.tempLoactionObj.floors, this.location_datas.floors)))) {
            return true;
        }
        else
            return false;
    }
    updateEventNotify() {
        if ((this.tempCategoryObj) && ((!_.isEqual(this.tempCategoryObj.name, this.category_datas.name)) || (!_.isEqual(this.tempCategoryObj.subCategories, this.category_datas.subCategories)))) {
            return true;
        }
        else
            return false;
    }

    updateDocumentNotify() {
        this.document_datas.fileName = this.document_datas.fileNameWOExtenstion + "." + this.document_datas.ex;

        if ((this.tempDocObj) && ((!_.isEqual(this.tempDocObj.fileName.trim(), this.document_datas.fileName.trim())) || (!_.isEqual(this.tempDocObj.isStaffOnly, this.document_datas.isStaffOnly)))) {
            return true;
        }
        else
            return false;


    }

    updateLinkNotify() {

        if ((this.tempLinkObj) && ((!_.isEqual(this.tempLinkObj.title, this.link_datas.title)) || (!_.isEqual(this.tempLinkObj.isStaffOnly, this.link_datas.isStaffOnly)))) {
            return true;
        }
        else
            return false;
    }
    updateMusicNotify() {
        this.music_datas.fileName = this.music_datas.fileNameWOExtenstion + "." + this.music_datas.ex;

        if ((this.tempMusicObj) && ((!_.isEqual(this.tempMusicObj.fileName.trim(), this.music_datas.fileName.trim())) || (!_.isEqual(this.tempMusicObj.isStaffOnly, this.music_datas.isStaffOnly)))) {
            return true;
        }
        else
            return false;
    }

    updateSeasonNotify() {
        // //console.log("updateSeasonNotify", this.tempSeasonobj, this.seasonData)
        var sd = moment(this.tempSeasonobj.startDate);
        var ed = moment(this.tempSeasonobj.endDate);
        var rd = moment(this.tempSeasonobj.regStartDate);
        // //console.log(sd.isSame(moment(this.seasonData.startDate)),
        //     ed.isSame(moment(this.seasonData.endDate)),
        //     rd.isSame(moment(this.seasonData.regStartDate)));

        if (
            !sd.isSame(moment(this.seasonData.startDate)) ||
            !ed.isSame(moment(this.seasonData.endDate)) ||
            !rd.isSame(moment(this.seasonData.regStartDate))
        ) {
            return true;
        }
        else {
            return false;
        }
    }
    savefun() {

        //console.log('savefunc In');
        if (this.selectedTabIndx == 0) {
            //console.log('selected location', this.location_datas);
            if (this.validations(0)) {
                this.saveLoaction();
            }
        }
        else if (this.selectedTabIndx == 1) {
            //console.log('selection calender');
            if (this.validations(5)) {
                this.saveCategory();
            }
        }
        else if (this.selectedTabIndx == 3) {
            //console.log('selection document');
            if (this.validations(1)) {
                //console.log('savefunc succ valdidation');
                this.saveDocument();

            }
        }
        else if (this.selectedTabIndx == 4) {
            ////console.log('savefunc sent validation' + this.selectedTabIndx);
            //console.log('selection link');
            if (this.validations(5)) {
                //console.log('savefunc success validation');
                this.saveLink();
            }
        }
        else if (this.selectedTabIndx == 5) {
            if (this.validations(2)) {
                //console.log('savefunc success validation');
                this.saveMusic();
            }
        } else if (this.selectedTabIndx == 8) {
            if (this.validations(8)) {
                //console.log('savefunc success validation');
                this.saveSeasonDates();
            }

        }
    }
    /*
     location dropdown it set the data
     */
    onChaneFloor(floor): void {
        //console.log(floor);
        this.location_datas.floors = floor;
    }

    async formEditLocation(editLocation) {
        return new Promise((resolve, reject) => {
            editLocation.updatingFloors = [];
            editLocation.newFloors = [];
            if (editLocation.floors && editLocation.floors.length > 0) {
                resolve(editLocation);
            }
            _.each(editLocation.floors, (floor, idx) => {
                if (floor && floor['id']) {
                    editLocation.updatingFloors.push(
                        {
                            id: floor['id'],
                            name: floor['name']
                        });
                } else {
                    editLocation.newFloors.push(floor['name'])
                }
                if (idx == editLocation.floors.length - 1) {
                    resolve(editLocation);
                }
            })
        });
    }
    async saveLoaction() {

        //console.log("****this.location_datas.floors****", this.location_datas);
        let locationObj = Object.assign({}, this.location_datas);
        if (typeof this.cIndex == 'string') {
            this.uploadingDoc = true;
            let floorList = _.pluck(this.location_datas.floors, 'name');
            locationObj['floors'] = floorList;
            this.logAmplitudeEvent('ADMIN_SETTINGS_LOCATION_CREATE')
            this.SettingService.locationCreate(locationObj).subscribe(
                data => {
                    this.uploadingDoc = false;
                    this.closeRightNav();
                    this.location_datas = {
                        name: "",
                        cDate: new Date(),
                        id: "",
                        setindex: "",
                        floors: []
                    }
                    this.TeamService.refreshTeamList();
                    this.ErrorshowService.showRespMesg(data);
                    this.onChangeTab();
                },
                err => {
                    this.uploadingDoc = false;
                    let showerror = JSON.parse(err._body);
                    this.ErrorshowService.showRespMesg(showerror);
                }
            )
        }
        else {
            if (this.deleteIds.length > 0) {
                locationObj['deletingdFloors'] = this.deleteIds;
            }
            locationObj = await this.formEditLocation(locationObj);
            this.uploadingDoc = true;
            this.logAmplitudeEvent('ADMIN_SETTINGS_LOCATION_UPDATE')
            this.SettingService.updateLocation(locationObj).subscribe(
                data => {
                    this.uploadingDoc = false;
                    this.ErrorshowService.showRespMesg(data);
                    this.location_datas = {
                        name: "",
                        cDate: new Date(),
                        id: "",
                        setindex: "",
                        floors: []
                    }
                    this.TeamService.refreshTeamList();
                    this.closeRightNav();
                    this.onChangeTab();
                },
                err => {
                    this.uploadingDoc = false;

                    let showerror = JSON.parse(err._body);
                    this.ErrorshowService.showRespMesg(showerror);
                    // this.closeRightNav();
                    // this.onChangeTab();
                }
            )
        }
    }
    checklength(event, obj) {
        //console.log('event, obj', event, obj);

        const val = event.target.value.toLowerCase();
        if (val.length < 3) {
            obj['error'] = 'Floor name should be minimum 3 letter';
        } else if (val.length > 20) {
            obj['error'] = 'Floor name should be maximum 20 letter'
        } else {
            delete obj.error;
        }
    }

    async saveDocument() {


        this.uploadingDoc = true;
        this.document_datas.fileName = this.document_datas.fileNameWOExtenstion + "." + this.document_datas.ex;

        if (typeof this.cIndex == 'string') {
            var reqDoc = [];
            //console.log('save doc', this.rowList_musicDoc);

            var i = 1
            for (var document of this.rowList_musicDoc) {
                let progressSubsription = this.SettingService.subscribeForProgress().subscribe((progress) => {
                    this.uploadProgressText = this.rowList_musicDoc.length > 1 ? "Uploading document " + i + " of " + this.rowList_musicDoc.length + " - " + progress + "%"
                        : "Uploading document - " + progress + "%"
                })
                var fileKey = await this.uploadFile(document.fileEvent);
                progressSubsription.unsubscribe()
                i++;
                reqDoc.push({
                    "fileName": document.fileName,
                    "s3DocumentId": fileKey,
                    "isShared": document.sharedStatus,
                    "isStaffOnly": this.document_datas.isStaffOnly
                });
            }

            let req = {
                entries: reqDoc
            }
            this.logAmplitudeEvent('ADMIN_SETTINGS_DOCUMENT_CREATE')
            this.SettingService.createDocument(req).subscribe(
                data => {
                    this.uploadingDoc = false;
                    this.uploadProgressText = ''
                    this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: "Document(s) successfully added." });
                    this.closeRightNav();
                    this.onChangeTab();
                },
                err => {
                    this.uploadingDoc = false;
                    let showerror = JSON.parse(err._body);
                    this.ErrorshowService.showRespMesg(showerror);
                }
            )
        }
        else {
            //console.log('else');
            this.rows[this.cIndex] = this.document_datas;
            this.logAmplitudeEvent('ADMIN_SETTINGS_DOCUMENT_UPDATE')
            this.SettingService.updateDocument(this.document_datas).subscribe(
                data => {
                    this.uploadingDoc = false;
                    this.closeRightNav();
                    this.ErrorshowService.showRespMesg(data);
                    this.onChangeTab();
                },
                err => {
                    this.uploadingDoc = false;
                    let showerror = JSON.parse(err._body);
                    this.ErrorshowService.showRespMesg(showerror);

                }
            )
        }
    }

    async saveMusic() {
        this.uploadingDoc = true;
        this.music_datas['fileName'] = `${this.music_datas.fileNameWOExtenstion}.${this.music_datas.ex}`;

        if (typeof this.cIndex == 'string') {
            //console.log('thisrowlistdocmusic', this.rowList_musicDoc);
            var i = 1
            for (var music of this.rowList_musicDoc) {
                let progressSubsription = this.SettingService.subscribeForProgress().subscribe((progress) => {
                    this.uploadProgressText = this.rowList_musicDoc.length > 1 ? "Uploading music " + i + " of " + this.rowList_musicDoc.length + " - " + progress + "%"
                        : "Uploading music - " + progress + "%"
                })
                music['s3DocumentId'] = await this.uploadFile(music.fileEvent);
                music['isShared'] = music.sharedStatus;
                music['isStaffOnly'] = this.music_datas.isStaffOnly
                progressSubsription.unsubscribe()
                i++;
            }
            //console.log('else', this.music_datas);
            let req = {
                entries: this.rowList_musicDoc
            }

            this.logAmplitudeEvent('ADMIN_SETTINGS_MUSIC_CREATE')
            this.SettingService.createMp3(req).subscribe(
                data => {
                    this.uploadingDoc = false;
                    this.uploadProgressText = ''
                    this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: "Music(s) successfully added" });
                    this.closeRightNav();
                    this.onChangeTab();
                },
                err => {
                    this.uploadingDoc = false;
                    let showerror = JSON.parse(err._body);
                    this.ErrorshowService.showRespMesg(showerror);
                }
            )

        }
        else {
            //console.log('else', this.music_datas);
            this.rows[this.cIndex] = this.music_datas;

            this.logAmplitudeEvent('ADMIN_SETTINGS_MUSIC_UPDATE')
            this.SettingService.updateMusicData(this.music_datas).subscribe(
                data => {
                    this.uploadingDoc = false;
                    this.closeRightNav();
                    this.ErrorshowService.showRespMesg(data);
                    this.onChangeTab();
                },
                err => {
                    this.uploadingDoc = false;
                    let showerror = JSON.parse(err._body);
                    this.ErrorshowService.showRespMesg(showerror);

                }
            )

        }


    }

    async saveSeasonDates() {
        let seasonObj = {
            startDate: moment(this.seasonData.startDate).set({ hours: 0, minutes: 0, seconds: 0 }).toISOString(),
            // startDate:    moment().add(2,'minutes').toISOString(),
            endDate: moment(this.seasonData.endDate).set({ hours: 23, minutes: 59, seconds: 59 }).toISOString(),
            // endDate:    moment().add(4,'minutes').toISOString(),
            regStartDate: moment(this.seasonData.regStartDate).set({ hours: 0, minutes: 0, seconds: 0 }).toISOString(),
            //isActive: true
        }
        if (typeof this.cIndex == 'string') {
            this.uploadingDoc = true;
            this.logAmplitudeEvent('ADMIN_SETTINGS_SEASON_CREATE')
            this.SettingService.createSeasonDates(seasonObj).subscribe(
                data => {
                    this.uploadingDoc = false;
                    this.closeRightNav();
                    this.seasonData = {
                        startDate: '',
                        endDate: '',
                        regStartDate: '',
                        //isActive: false
                    }
                    this.endDateOptions.disableUntil = { year: 0, month: 0, day: 0 }
                    this.ErrorshowService.showRespMesg(data);
                    this.onChangeTab();
                },
                err => {
                    this.uploadingDoc = false;
                    let showerror = JSON.parse(err._body);
                    this.ErrorshowService.showRespMesg(showerror);
                }
            )
        }
        else {

            this.uploadingDoc = true;
            this.logAmplitudeEvent('ADMIN_SETTINGS_SEASONN_UPDATE')
            this.SettingService.updateSeasonDates(seasonObj, this.seasonData.id).subscribe(
                data => {
                    this.uploadingDoc = false;
                    this.ErrorshowService.showRespMesg(data);
                    this.seasonData = {
                        startDate: '',
                        endDate: '',
                        regStartDate: ''
                    }
                    this.closeRightNav();
                    this.onChangeTab();
                },
                err => {
                    this.uploadingDoc = false;

                    let showerror = JSON.parse(err._body);
                    this.ErrorshowService.showRespMesg(showerror);
                }
            )
        }
    }

    uploadFile(file) {
        return new Promise((resolve, reject) => {
            try {
                this.SettingService.saveFile(file).subscribe(
                    data => {
                        //console.log("")
                        resolve(data.fileKey);
                        //console.log("File uploaded");
                    }, err => {
                        reject(JSON.parse(err._body));
                        this.ErrorshowService.Showerror(JSON.parse(err._body));
                    }
                )
            }
            catch (e) {
                //console.log("File upload error " + e);
            }
        });

    }

    saveCategory() {
        if (typeof this.cIndex == 'string') {
            this.category_datas['setindex'] = this.rows.length + 1;
            this.category_datas['id'] = 'L00' + (this.rows.length + 1);
            this.category_datas['cDate'] = moment().format('DD MMM YYYY');
            let subClasses = [];
            for (let i = 0; i < this.category_datas.subCategories.length; i++) {
                subClasses.push(this.category_datas.subCategories[i]['name'].trim());
            }
            let reqObj = {
                name: this.category_datas.name,
                subCategories: subClasses
            }
            //console.log('reqob', reqObj);
            this.logAmplitudeEvent('ADMIN_SETTINGS_CATEGORY_CREATE')
            this.SettingService.calenderCreationSetting(reqObj).subscribe(
                data => {
                    this.closeRightNav();
                    this.onChangeTab();
                    this.ErrorshowService.showRespMesg(data);
                },
                err => {
                    let showerror = JSON.parse(err._body);
                    this.ErrorshowService.showRespMesg(showerror);
                }
            )
        }
        else {
            this.rows[this.cIndex] = this.category_datas;
            // this.updateMainTable();
            let subClasses = [];

            subClasses = this.category_datas.subCategories.map(category => {
                category.name = category.name.trim()
                return category
            })

            let reqObj = {
                "catId": this.category_datas.id,
                "name": this.category_datas.name.trim(),
                "subCategoriesIdsToDelete": this.removeCategoaryList,
                "subCategoriesAddOrEdit": subClasses
            };
            this.logAmplitudeEvent('ADMIN_SETTINGS_MUSIC_UPDATE')
            this.SettingService.updateCalenderSetting(reqObj).subscribe(
                data => {
                    this.closeRightNav();
                    this.onChangeTab();
                    this.ErrorshowService.showRespMesg(data);
                },
                err => {
                    let showerror = JSON.parse(err._body);
                    this.ErrorshowService.showRespMesg(showerror);
                }
            )

        }

        /*this.category_datas = {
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
        }*/
        //this.totalCount = this.rows.length;
        this.onActivate({ page: this.offsetValue });
    }
    /*
        New Created function
        In This function agian called updateMainTable() because refresh the in table
     */
    saveLink() {
        //console.log('this.cIndex', this.cIndex, typeof this.cIndex);
        if (typeof this.cIndex == 'string') {
            this.uploadingDoc = true;
            this.link_datas.isShared = true;
            this.link_datas.linkAddress = this.link_datas.yourLink ? this.link_datas.yourLink : '';
            this.logAmplitudeEvent('ADMIN_SETTINGS_LINK_CREATE')
            this.SettingService.createLink(this.link_datas).subscribe(data => {
                this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: "Link successfully added" });
                //this.closeRightNav();
                this.uploadingDoc = false;
                this.onChangeTab();
            }, err => {
                //console.log('errrrrrrrrrrrrr', err);
                this.uploadingDoc = false;
                let showerror = JSON.parse(err._body);
                // //console.log('error recieved',showerror);
                this.ErrorshowService.showRespMesg(showerror);
            })
            this.updateMainTable();
        }
        else {
            //console.log('else');
            this.rows[this.cIndex] = this.link_datas;
            this.link_datas.isShared = true;
            this.link_datas.linkAddress = this.link_datas.yourLink ? this.link_datas.yourLink : '';
            this.logAmplitudeEvent('ADMIN_SETTINGS_LINK_UPDATE')
            this.SettingService.updateLink(this.link_datas).subscribe(
                data => {
                    this.uploadingDoc = false;
                    this.closeRightNav();
                    this.ErrorshowService.showRespMesg(data);
                    this.onChangeTab();
                },
                err => {
                    this.uploadingDoc = false;
                    let showerror = JSON.parse(err._body);
                    this.ErrorshowService.showRespMesg(showerror);

                }
            )
        }
        // this.link_datas = {
        //     title: '',
        //     cDate: new Date(),
        //     yourLink: '',
        //     id: '',
        //     setindex: ''
        // }
        // /* Edited Hareesh

        //  */
        // this.totalCount = this.rows.length;
        // this.onActivate({ page: this.offsetValue });
    }
    /*
        updateMainTable function fired at Curd operation time it is rised and refresh the data in
        table
     */
    updateMainTable() {
        // just to refresh table data, if we using api/v1 we can remove it.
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
        // //console.log("Cancel");
        this.openRightContainer = false;
        this.endDateOptions = {
            // other options...
            dateFormat: 'dd/mm/yyyy',
            showTodayBtn: true,
            maxYear: 9999,
            disableUntil: { year: 0, month: 0, day: 0 }

            //disableDateRanges: [{ end: { year: this.today.getFullYear(), month: this.today.getMonth() + 1, day: this.today.getDate() + 1 }, begin: { year: 1970, month: 1, day: 1 } }],
        }
    }

    /*
        This function is validate the entering new value and editing value in table
        user Services - MapService, MESSAGES
     */

    validations(vCode) {
        this.errorMap = new MapService();
        //console.log('this.isNewDoc', this.isNewDoc);
        var regexp_empty = new RegExp(REGEX.replaceEmpty);
        let phoneNumberRegex = new RegExp(REGEX.australianPhoneNumber);
        if (this.selectedTabIndx == 0) {
            this.location_datas.name = this.location_datas.name.replace(regexp_empty, '');

            if (!this.location_datas['name'] || this.location_datas['name'] == '') {
                this.errorMap.put("locationName", MESSAGES.msg["ERR5"]);
            }
            if (!this.location_datas.floors || this.location_datas.floors.length == 0 || (this.location_datas.floors.length >= 1 && this.location_datas.floors[0].name == '')) {
                this.errorMap.put("floorName", MESSAGES.msg["Floor_required"]);
            }

            var floorHasError = false
            this.location_datas.floors = this.location_datas.floors.map((floor) => {
                if (floor.name.length < 3 || floor.name.trim() == "") {
                    floor['error'] = 'Floor name should be minimum 3 letter';
                    floorHasError = true
                } else if (floor.name.length > 20) {
                    floor['error'] = 'Floor name should be maximum 20 letter'
                    floorHasError = true
                } else {
                    delete floor.error;
                }
                return floor
            })

            if (floorHasError) {
                this.errorMap.put("floorName", "");
            }



        }
        else if (this.selectedTabIndx == 3) {
            if (this.isNewDoc) {
                if (this.rowList_musicDoc.length == 0) {
                    //console.log('errrr found...')
                    this.errorMap.put("emptyArr", MESSAGES.msg["ERR10"]);
                }
            }
            else {
                if (_.isEmpty(this.document_datas.fileName.trim())) {
                    this.document_datas['error'] = "Filename cannot be empty"
                    return false
                }
                else {
                    delete this.document_datas['error']
                }
            }

        }
        else if (this.selectedTabIndx == 5) {
            if (this.isNewDoc) {
                //console.log('errrr...')
                if (this.rowList_musicDoc.length == 0) {
                    this.errorMap.put("emptyArr", MESSAGES.msg["ERR10"]);
                }
                else if (!this.music_datas.haveRights) {
                    this.errorMap.put("noRights", "Please confirm that you have the rights to share");
                }
            }
            else {
                //console.log(this.music_datas.fileName);

                if (this.music_datas.fileName && _.isEmpty(this.music_datas.fileName)) {
                    this.music_datas['error'] = "Filename cannot be empty"
                    return false
                }
                else {
                    delete this.music_datas['error']
                }
            }


        }
        else if (this.selectedTabIndx == 4) {
            //console.log('errr...');
            // var UrlExp = /((([A-Za-z]{3,9}:(?:\/\/)?)(?:[-;:&=\+\$,\w]+@)?[A-Za-z0-9.-]+|(?:www.|[-;:&=\+\$,\w]+@)[A-Za-z0-9.-]+)((?:\/[\+~%\/.\w-_]*)?\??(?:[-\+=&;%@.\w_]*)#?(?:[\w]*))?)/
            // let regexp_url = new RegExp(UrlExp);
            let regexp_url = new RegExp(REGEX.url);
            if (!this.link_datas['title'] || this.link_datas['title'] == '' || _.isEmpty(this.link_datas['title'].trim())) {
                this.errorMap.put('linkTitle', MESSAGES.msg['ERR26']);
            }
            if (!this.link_datas['yourLink'] || this.link_datas['yourLink'] == '' || _.isEmpty(this.link_datas['yourLink'].trim())) {
                this.errorMap.put('yourLink', MESSAGES.msg['ERR27']);
            }

            if (!regexp_url.test(this.link_datas.yourLink)) {
                this.errorMap.put("yourLink", MESSAGES.msg["ERR19"]);
            }
        } else if (this.selectedTabIndx == 1) {
            this.category_datas.name = this.category_datas.name.replace(regexp_empty, '');

            if (!this.category_datas['name'] || this.category_datas['name'] == '') {
                this.errorMap.put("locationName", MESSAGES.msg["ERR5"]);
            }
            if (this.category_datas['subCategories'].length == 0 ||
                (this.category_datas['subCategories'].length >= 1 && this.category_datas.subCategories[0].name == '')) {
                this.errorMap.put("subcategory", MESSAGES.msg["Subcategory"]);
            }
            var subCategoriesHasError = false
            this.category_datas.subCategories = this.category_datas.subCategories.map((subcat) => {
                if (subcat.name.trim().length < 1) {
                    subcat['error'] = '';
                    floorHasError = true
                }
                else {
                    delete subcat.error;
                }
                return subcat
            })

            if (subCategoriesHasError) {
                this.errorMap.put("subcategory", "");
            }

            for (let item of this.category_datas.subCategories) {
                //console.log("item-->", item);

                if (_.isEmpty(item['name'])) {
                    this.errorMap.put("subcategory", MESSAGES.msg["Subcategory"]);
                }
                else if (_.isEmpty(item['name'].trim())) {
                    //console.log("item--trim");
                    this.errorMap.put("subcategory", MESSAGES.msg["Subcategorysp"]);
                }
            }

        }
        else if (this.selectedTabIndx == 8) {
            if (!this.seasonData['startDate'] || this.seasonData['startDate'] == null) {
                this.errorMap.put("seasonStartDate", MESSAGES.msg["seasonStartDate"]);
            }
            // else if (!moment(this.seasonData['startDate']).isSameOrAfter(moment().startOf('day'))) {
            //     this.errorMap.put("seasonStartDateMin", MESSAGES.msg["seasonStartDateMin"]);
            // }

            if (!this.seasonData['endDate'] || this.seasonData['endDate'] == null) {
                this.errorMap.put("seasonEndDate", MESSAGES.msg["seasonEndDate"]);
            } else if (moment(this.seasonData['startDate']).isAfter(this.seasonData['endDate'])) {
                this.errorMap.put("seasonEndDateMin", MESSAGES.msg["seasonEndDateMin"]);
                this.errorMap.put("seasonStartDateMin", MESSAGES.msg["seasonStartDateMin"]);
            }
            if (!this.seasonData['regStartDate'] || this.seasonData['regStartDate'] == null) {
                this.errorMap.put("regStartDate", MESSAGES.msg["regStartDate"]);
            } else if (!moment(this.seasonData['startDate']).isSameOrAfter(this.seasonData['regStartDate'])) {
                this.errorMap.put("regStartDateMin", MESSAGES.msg["regStartDateMin"]);
            }
        }
        else if (this.selectedTabIndx == 2) {
            let phoneNumberRegex = new RegExp(REGEX.contactRegex);
            let regexp_url = new RegExp(REGEX.url);
            let regExpUrl = new RegExp(REGEX.websiteValidator);
            if (this.clubInfo.clubName.replace(regexp_empty, '') == '') {
                this.errorMap.put("clubName", MESSAGES.msg["clubName"]);
            }
            if (this.clubInfo.abn.replace(regexp_empty, '') == '') {
                this.errorMap.put("clubABN", MESSAGES.msg["clubABN"]);
            }
            if (this.clubInfo.contact.replace(regexp_empty, '') == '') {
                this.errorMap.put("clubContact", MESSAGES.msg["clubContact"]);
            }
            if (!phoneNumberRegex.test(this.clubInfo.contact)) {
                this.errorMap.put("clubContact", 'Please enter valid contact number');
            }
            else if (!phoneNumberRegex.test(this.clubInfo.contact)) {
                this.errorMap.put("clubContact", 'Please enter valid contact number');
            }
            if (this.clubInfo.web.replace(regexp_empty, '') == '') {
                this.errorMap.put("clubWebsite", MESSAGES.msg["clubWebsite"]);
            }
            else if (!regExpUrl.test(this.clubInfo.web)) {
                this.errorMap.put("clubWebsite", 'Please enter valid URL');
            }
            this.clubInfo.signupDocuments.forEach((doc, i) => {
              if (!doc.hidden) {
                if (_.isEmpty(doc.title) || _.isEmpty(doc.document.filename)) {
                  this.errorMap.put('docTitle'+i, 'Title and document is required')
                }
              }
            })
            
            //console.log("----------", this.clubInfo.web);
            var expression = /[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)?/gi;

            var regex = new RegExp(expression);
            //console.log("-----------=", this.clubInfo.web.match(regex))
            if ((this.clubInfo.web.match(regex))) {

            }
            else {
                //console.log("err=============");

                this.errorMap.put("clubWebsite", MESSAGES.msg["ERR19"]);
            }
            // if (!regexp_url.test(this.clubInfo.web)) {

            //     this.errorMap.put("clubWebsite" , MESSAGES.msg["ERR19"]);
            // }
            if (this.clubInfo.address.replace(regexp_empty, '') == '') {
                this.errorMap.put("clubAddress", MESSAGES.msg["clubAddress"]);
            }
            if (!this.editor_privacyPolicy) {
                this.errorMap.put("clubPrivacy", MESSAGES.msg["clubPrivacy"]);
            }
        }

        //console.log('this.errorMap', this.errorMap);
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
            //$('.custom-height').css({ height: leftpanHeight + "px" })
        }, 100)
    }

    getBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = error => reject(error);
        });
    }

    async updateClubInfo() {
        if (this.validations(2)) {
            this.showLoader = true;
            let reqObj = {
                "clubName": this.clubInfo.clubName,
                "ABN": this.clubInfo.abn,
                "clubContact": this.clubInfo.contact,
                "webSite": this.clubInfo.web,
                "clubAddress": this.clubInfo.address,
                "privacyPolicy": this.editor_privacyPolicy,
                "absencePolicy": _.isNull(this.editor_absenceP) ? '' : this.editor_absenceP,
                "aboutUs": _.isNull(this.editor_aboutUs) ? '' : this.editor_aboutUs,
                signupDocuments: this.clubInfo.signupDocuments,
                hideAASCFWaiver: this.clubInfo.hideAASCFWaiver,
                hideAASCFRegistration: this.clubInfo.hideAASCFRegistration,
                hideAttendancePolicy: this.clubInfo.hideAttendancePolicy,
            }
            if (this.clubUploadImg) {
                var logoFileKey = await this.uploadFile(this.clubEvent)
                reqObj["imageId"] = logoFileKey
            }
            //removing empty fields from signupDocuments
            reqObj.signupDocuments = this.signupDocuments.filter(doc => {
                if(!_.isEmpty(doc.title) && !_.isEmpty(doc.document.filename)){
                    return true
                }
            })
            for (let doc of reqObj.signupDocuments) {
              if (!_.isUndefined(doc.document.file)) {
                doc.document.fileKey = await this.uploadFile(doc.document.file)
                delete doc.document.file
              }
            }
            this.logAmplitudeEvent('ADMIN_SETTINGS_CLUB_UPDATE')
            this.SettingService.UpdateClubInfo(reqObj).subscribe(
                data => {
                    this.showLoader = false;
                    if (data.statusCode == 200) {
                        localStorage.setItem('clubName', this.clubInfo.clubName)
                        this.SettingService.refreshClubName();
                        this.ErrorshowService.showRespMesg(data);
                    }
                    if (data.statusCode == 207) {
                        this.onChangeTab();
                        this.ErrorshowService.showRespMesg(data);
                    }
                },
                err => {
                    this.showLoader = false;
                    let showerror = JSON.parse(err._body);
                    this.ErrorshowService.showRespMesg(showerror);
                }
            )
        }
    }
    selectColor(row, rowChild): void {
        //console.log('row', row);
        //console.log('child', rowChild);
        row.color.forEach(colorObj => {
            colorObj['checked'] = colorObj.colorCoede == rowChild.colorCoede;
        });
        let reqObj = {
            "catId": row.id,
            "name": row.name,
            "colorCode": rowChild.colorCoede
        }
        this.logAmplitudeEvent('ADMIN_SETTINGS_CALENDAR_SETTING_UPDATE')
        this.SettingService.updateCalenderSetting(reqObj).subscribe(
            data => {
                this.ErrorshowService.showRespMesg(data);
            },
            err => {
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.showRespMesg(showerror);
            }
        )
        this.rows[row.setindex - 1] = row;
        this.updateMainTable();
    }
    onSelect({ selected }) {
        //console.log('Select Event', selected, this.selected);
        this.selected.splice(0, this.selected.length);
        this.selected.push(...selected);
    }
    toggleExpandRow(row) {
        //console.log('Toggled Expand Row!', row);
        row.expanded = !row.expanded;
        // this.toggleExpandRow = row;
        this.myTable.rowDetail.toggleExpandRow(row);
    }
    onDetailToggle(event) {
        //console.log('Detail Toggled', event);
    }

    onActivate(event) {
        //console.log('Activate Event', event, event.page);
        if (this.selectedTabIndx == 0 || this.selectedTabIndx == 1) {
            this.rowsNumber = event.page * 10 >= this.totalCount ? this.totalCount : event.page * 10;
        } else {
            if (event.page) {
                this.rowsNumber = 0;
                this.offsetValue = event.page;
                //console.log(event.page);
                if (event.page == 1 && this.totalCount >= 10) {
                    this.rowsNumber = 10;
                } else if (event.page == 1 && this.totalCount < 10) {
                    this.rowsNumber = this.totalCount;
                } else {
                    if ((this.totalCount - ((event.page - 1) * 10)) >= 10 || (this.totalCount - (event.page * 10)) >= 0) {
                        this.rowsNumber = 10 * (Number(event.page))
                    } else {
                        this.rowsNumber = (10 * (Number(event.page) - 1)) + this.totalCount % 10;
                    }
                }
            }
        }
        this.rowCount = this.totalCount
    }

    onChange(event: any): void {
        // //console.log("event", event);

        // this.showLoader = true;
        // this.rows.length = 0;

        // let offsetValue = event.offset
        // offsetValue = offsetValue + 1

        // this.filterQuery.pagination.index = (offsetValue - 1) * this.filterQuery.pagination.limit;
        // this.filterQuery.pagination.page = event.offset;
        // this.currentPage = event.offset;
        // //console.log('this.filterQuery', this.filterQuery);
        // this.curIndex = this.selectedTabIndx;
        // this.onChangeTab();
    }

    trysetActive(e, ids) {
        //console.log(ids);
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
        //console.log('sub categories', this.category_datas.subCategories);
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
        //console.log("Close");
        this.visibility = this.visibility == 'hidden' ? 'visible' : 'hidden';

        this.endDateOptions = {
            // other options...
            dateFormat: 'dd/mm/yyyy',
            showTodayBtn: true,
            maxYear: 9999,
            disableUntil: { year: 0, month: 0, day: 0 }

            //disableDateRanges: [{ end: { year: this.today.getFullYear(), month: this.today.getMonth() + 1, day: this.today.getDate() + 1 }, begin: { year: 1970, month: 1, day: 1 } }],
        }
    }

    onSeasStartDtSel() {
        this.seasonValid.endDate = new Date(new Date(this.seasonData.startDate).setMonth(new Date(this.seasonData.startDate).getMonth() - 1));
        this.seasonValid.regStartDate = new Date(new Date(this.seasonData.startDate).setMonth(new Date(this.seasonData.startDate).getMonth() - 1));
        //console.log(this.seasonValid, this.seasonData);

    }

    changeSeasonStatus(e, data) {
        const reqObj = {
            isActive: data.isActive ? false : data.isActive
        };

        this.SettingService.changeSeasonStatus(reqObj, data.id).subscribe(res => {
            this.ErrorshowService.showRespMesg(data);
            this.uploadingDoc = false;
            this.onChangeTab()
        }, err => {
            let showerror = JSON.parse(err._body);
            this.uploadingDoc = false;
            this.ErrorshowService.showRespMesg(showerror);
        });
    };

    checkDefaultEvent(data) {
        this.isDefaultEvent = this.defaultEventType.indexOf(data) > -1;
        if (this.isDefaultEvent) {
            return true
        }
        else {
            return false
        }
    }

    omit_special_char(event) {
        var k;
        k = event.charCode;  //         k = event.keyCode;  (Both can be used)
        return ((k > 64 && k < 91) || (k > 96 && k < 123) || k == 8 || k == 32 || (k >= 48 && k <= 57));
    }
    selectDateFrom(event, i) {

        setTimeout(() => {

            this.seasonData.startDate = this.seasonData.startDateModel.jsdate;
            if (this.isNewDoc && this.seasonData.endDate == null) {
                // this.seasonData.endDateModel = { jsdate: this.seasonData.startDate }
                this.seasonData.startDate = new Date(this.seasonData.startDate)
                this.seasonData.endDateModel = { jsdate: new Date(this.seasonData.startDate) }
                this.seasonData.endDate = this.seasonData.startDate;

            }
            if (moment(this.seasonData.endDate).isBefore(moment(this.seasonData.startDate))) {
                this.seasonData.endDateModel = { jsdate: this.seasonData.startDateModel.jsdate }
                this.seasonData.endDate = this.seasonData.startDate;
            }
            this.endDateOptions = {
                // other options...
                dateFormat: 'dd/mm/yyyy',
                showTodayBtn: true,
                maxYear: 9999,
                disableUntil: {
                    year: new Date(this.seasonData.startDateModel.jsdate).getFullYear(),
                    month: new Date(this.seasonData.startDateModel.jsdate).getMonth() + 1,
                    day: new Date(this.seasonData.startDateModel.jsdate).getDate() - 1
                }

                //disableDateRanges: [{ end: { year: this.today.getFullYear(), month: this.today.getMonth() + 1, day: this.today.getDate() + 1 }, begin: { year: 1970, month: 1, day: 1 } }],
            }


        }, 500);

    }
    selectEndDate(event, i) {

        setTimeout(() => {

            this.seasonData.endDate = this.seasonData.endDateModel.jsdate
            if (moment(this.seasonData.startDate).isAfter(moment(this.seasonData.endDate))) {

                this.seasonData.startDateModel = { jsdate: this.seasonData.endDateModel.jsdate }
                this.seasonData.startDate = this.seasonData.endDate
            }
        }, 500);

    }
    selectRegDate(event, i) {

        setTimeout(() => {

            this.seasonData.regStartDate = this.seasonData.regStartDateModel.jsdate

        }, 500);
    }
    // onToggleChange(event, row) {
    //     console.log(event, row);

    // }
    onToggleChange(event, row) {
        console.log(event);

        if (event) {
            var url = "web/api/v1/settings/locations/visiblity/" + row.id
            if (event.checked == true) {
                var reqObject = {
                    "isHiddenInSignup": false
                }
            } else {
                var reqObject = {
                    "isHiddenInSignup": true
                }
            }
            this.SettingService.changeLocationVisiblityStatus(reqObject, url).subscribe(
                data => {
                    this.ErrorshowService.showRespMesg(data);

                },
                err => {
                    let showerror = JSON.parse(err._body);
                    this.ErrorshowService.showRespMesg(showerror);
                }
            )
        }

    }

    /**
     * @param {object} event angular event emitter
     * @param {string} property exact clubInfo property
     * @description show/hide club info properties in mobile sign up need to updated after toggle
     */
    async openSnackBar(event, property:string){
        this.clubInfo[property] = !event.checked
        this.snackBar.open('Click update to save your changes', '', {
            duration: 1500,
            extraClasses: ['blue-snackbar']
        })
    }
    async signupDocSnackbar(event, i:number){
        this.clubInfo.signupDocuments[i].hidden = !event.checked
        this.snackBar.open('Click update to save your changes', '', {
            duration: 1500,
            extraClasses: ['blue-snackbar']
        })
    }

    /**
     * 
     * @param event angular event emitter
     */
    uploadDoc(event: any, doc) {
        let index = +event.index
        this.clubInfo.signupDocuments[index].document.filename = event.event.target.files[0].name
        this.clubInfo.signupDocuments[index].document.file = event.event.target.files[0]
    }

    removeDoc(index){
        this.clubInfo.signupDocuments[index].document = {}
    }

    addSignupDoc(){
        let doc = {
            title: '',
            document: {
                filename: '',
                fileKey: ''
            },
            hidden: false
        }
        this.clubInfo.signupDocuments.push(doc)
    }

}


