import { Component, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { MapService } from '../services/errMapServices/errMapService';
import { MESSAGES } from "../services/messages/messages.services";
import { REGEX } from "../services/regx.service";
import { AbsenceReqModel, ApprovRejComponent } from "../shared/dialouges/adsence_approvNreject/approvRejectDialouge";
import { NewFamilyModel, NewFamilyModelDialoueComponet } from "../shared/newFamily/newFamilyDialouge";
import { MdSnackBar } from '@angular/material';
import * as $ from 'jquery';
import { Location } from '@angular/common';
import { SettingService } from '../services/settingService';
import { StaffService } from '../services/staffService';
import { ToastsManager } from 'ng2-toastr'
import { from } from 'rxjs/observable/from';
import * as _ from 'underscore';
import { ErrorshowService } from '../services/error_show.service';
import { environment } from '../../environments/environment';
import * as moment from 'moment';
import { AthleteService } from '../services/athleteService';
import { CalenderService } from '../services/calenderService';
import { loginService } from '../services/login.service';
import { INgxMyDpOptions } from 'ngx-mydatepicker';
import { FileReaderEvent } from 'app/interface/fileReader.interface';
import { DomSanitizer } from '@angular/platform-browser';
import { ViewPDFandImageModel, ViewPDFandImageDialogueComponent } from '../shared/viewPDFandImage/viewPDFandImage'
import { Lightbox, LightboxConfig, LightboxEvent, LIGHTBOX_EVENT, IEvent, IAlbum } from 'angular2-lightbox';
import { ConfirmBackModel } from 'app/shared/dialouges/newEventConfirmBack/confirmBackDialogue';
import { fileUpload1 } from 'app/shared/fileUpload/fileUplod';
import { historyMsg } from 'app/services/history.service';


@Component({
    selector: 'staffDetail',
    templateUrl: './staffDetail.html',
    styleUrls: ['./staffDetail.scss']
})

export class StaffDetailComponent {
    rootUrl: string = environment.apiHost;
    season
    activeSeason
    seasons
    errorMap: any;
    selectedTabIndx: number = 0;
    columnList: any;
    totalCount: number = 0;
    filterQuery: any;
    metaJsonfile: any;
    metaColumnList: any;
    dte_dob: any;
    count = 0;
    rows = [];
    drawAgain: boolean = false;
    tabsDisabled: boolean = false;
    param: any;
    sub: any;
    setValToDialogue: any = {};
    ansRadio_1: string;
    docTypes: any = ['pdf', 'PDF'];
    imageTypes: any = ["jpg", "gif", "bmp", "png", "jpeg", "tiff"]
    fileSizes: any = [20, 20];
    radioBtn_1: any = [
        {
            label: 'Active',
            value: 'active'
        },
        {
            label: 'Inactive',
            value: 'inactive'
        }
    ];
    coachOrRecp: string = 'coach';
    tabListArr: any = ['Teams', 'Classes', 'Upcoming Events', 'Absence Requests', 'Attendance', 'Family Unit', 'History'];
    tabsDisabledForPendingCoach: any = ['Absence Requests', 'Attendance', 'Family Unit'];
    tabDisabledForInactiveUser: any = ['Teams', 'Classes', 'Upcoming Events', 'Family Unit'];
    staffDetail: any;
    scopeChangeRequestDetail: any
    coachLevel: string = 'coach';
    headerLabel: string = 'Coach';
    toEnableEditLink: any = [0, 3];
    alreadySelectedTeam: any = [];
    formData: any = [];
    loading: boolean = false;
    listLoader: boolean = false;
    selectedFilter: any = "false";
    selectedFilter2: any = "false";
    @ViewChild(AbsenceReqModel) absenceReqModel: AbsenceReqModel;
    @ViewChild(NewFamilyModel) newFamilyModel: NewFamilyModel;
    @ViewChild(ViewPDFandImageModel) viewPDFModel: ViewPDFandImageModel;
    contractFiles: any = [];
    WCCFiles: any = null
    firstAidFiles: any = null
    contractUploaded: boolean = false
    WCCUploaded: boolean = false
    firstAidUploaded: boolean = false
    dateFilterApplied: boolean;
    fromDate: any;
    toDate: any;
    usasf_exp: any;
    buildingSkillLevels: { level: string; value: string; active: boolean; }[];
    tumblingLevels: { level: string; value: string; active: boolean; }[];
    WCCExpDate: any;
    FirstAidExpDate: any;
    today = new Date()
    myOptions: INgxMyDpOptions = {
        // other options...
        dateFormat: 'dd/mm/yyyy',
        showTodayBtn: true,
        maxYear: 9999,
        disableDateRanges: [{ begin: { year: this.today.getFullYear(), month: this.today.getMonth() + 1, day: this.today.getDate() + 1 }, end: { year: 9999, month: 12, day: 31 } }],
    };

    myOptionsExp: INgxMyDpOptions = {
        // other options...
        dateFormat: 'dd/mm/yyyy',
        showTodayBtn: true,
        maxYear: 9999,
        disableDateRanges: [{ end: { year: this.today.getFullYear(), month: this.today.getMonth() + 1, day: this.today.getDate() }, begin: { year: 1970, month: 1, day: 1 } }],
    };

    pdfUrl;
    pdfView: Boolean = false;
    @ViewChild('myTable') table: any;
    staffSeason: any;
    filterForAddingEvents: any;
    filterForAddingClass = {
        "searchKey": "",
        "sort": [
            "+tittle"
        ],
        "pagination": {
            "page": 0,
        },
        "filters": {
            "type": "BOTH",
            "valueFilters": [
                {
                    "key": "isActive",
                    "value": true
                },
                {
                    "key": "type.name",
                    "value": 'Class'
                }
            ],
            "rangeFilter": []
        }
    };


    // After approval
    teamsToDelete = []
    teamsToAdd = []
    classesToDelete = []
    classesToAdd = []
    subTypes: any;
    historyColumns: any;
    historyTypes = {
        membershipHistory: "membershipHistory",
        teamHistory: "teamHistory",
        eventHistory: "eventHistory"
    }
    historyData: any;
    selectedHistoryType: String = this.historyTypes.membershipHistory
    @ViewChild("saveConfirm") saveConfirmModel: ConfirmBackModel;
    @ViewChild("approveConfirm") appoveConfirmModel: ConfirmBackModel;
    mainType: string;
    currentRowLimit = 100;
    paramStatus: any;
    isInactive: boolean = false;
    constructor(private _lighboxConfig: LightboxConfig, private _lightbox: Lightbox, public sanitizer: DomSanitizer, public loginService: loginService, private CalenderService: CalenderService, private router: Router, private route: ActivatedRoute, public snackBar: MdSnackBar, private _location: Location, private SettingService: SettingService, private toastr: ToastsManager, private staffService: StaffService, private ErrorshowService: ErrorshowService, private AthleteService: AthleteService) {
        this.errorMap = new MapService();
        _lighboxConfig.disableScrolling = true
        _lighboxConfig.centerVertically = true
        _lighboxConfig.fadeDuration = 0.5;
        _lighboxConfig.resizeDuration = 0.2
    }

    ngOnInit() {
        const filters = {
            "pagination": {
                "page": 0,
                "index": 0,
                "limit": 0
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": []
            },
            "sort": [
                "+startDate"
            ]
        }
        this.season = localStorage.getItem('selectedSeasonId')
        this.SettingService.getSeasonDatesList(filters).subscribe(res => {
            this.loading = false;
            if (res && res['result'] && res['result']['data']) {
                this.seasons = res['result']['data']
                this.activeSeason= this.seasons.filter(val => val.isActive == true)[0]

            }
        })
        $('.mat-list-item').removeClass('open');  // remoce active class
        $('.Staff_state').addClass('open');  // set active route class

        this.staffDetail = {};
        this.route.params.subscribe(params => { this.param = params; this.paramStatus = this.param.status }

        );
        console.log("this.paramStatus", this.param, this.paramStatus);
        if (this.paramStatus == "inactive") {
            console.log("ngOnint - >this.paramStatus", this.paramStatus);

            this.isInactive = true;
            this.selectedTabIndx = 6;
        }
        this.historyColumns = {
            teamHistory: [
                {
                    label: '#',
                    key: 'setindex',
                    width: 10,
                    dynamicClass: 'width60px'
                },
                {
                    label: 'Team name',
                    key: 'name'
                },
                {
                    label: 'Date Joined',
                    key: 'createdAt'
                },
                {
                    label: 'Season',
                    key: 'season'
                }
            ],
            eventHistory: [
                {
                    label: '#',
                    key: 'setindex',
                    width: 10,
                    dynamicClass: 'width60px'
                },
                {
                    label: 'Event name',
                    key: 'name'
                },
                {
                    label: 'Date Range',
                    key: 'createdAt'
                },
                {
                    label: 'Season',
                    key: 'season'
                }
            ],
            membershipHistory: [
                {
                    label: '#',
                    key: 'setindex',
                    width: 10,
                    dynamicClass: 'width60px'
                },
                {
                    label: 'Action',
                    key: 'Action'
                },
                {
                    label: 'Date',
                    key: 'createdAt'
                },
                {
                    label: 'Season',
                    key: 'season'
                }
            ]
        }
        console.log('this.param', this.param.type)
        if (this.param.type == 'Receptionist') {
            this.headerLabel = 'Receptionist ID';
            this.coachOrRecp = 'receptionist';
            this.tabListArr = ['Absence Requests'];
            this.toEnableEditLink = [0];
            this.metaColumnList = [
                {
                    mycolumn: [
                        {
                            label: '#',
                            key: 'setindex',
                            width: 5
                        },
                        {
                            label: 'From',
                            key: 'fDte'
                        },
                        {
                            label: 'To',
                            key: 'toDte'
                        },
                        {
                            label: 'Notes',
                            key: 'notes'
                        },
                        {
                            label: 'Coach Remark',
                            key: 'coachRemark'
                        },
                        {
                            label: 'Status',
                            key: 'status',
                            width: 30
                        },
                    ]
                }
            ];
            this.metaJsonfile = ['assets/data/staffDetail/absenceRequest.json']
        }
        else {

            console.log('inside Receptionist');
            this.metaColumnList = [
                {
                    mycolumn: [
                        {
                            label: '#',
                            key: 'setindex',
                            width: 10,
                            dynamicClass: 'width60px'
                        },
                        {
                            label: 'Team Name',
                            key: 'name'
                        },
                        {
                            label: '',
                            key: 'deleteAction',
                            width: 30
                        },
                    ]
                },
                {
                    mycolumn: [
                        {
                            label: '#',
                            key: 'setindex',
                            width: 10,
                            dynamicClass: 'width60px'
                        },
                        {
                            label: 'Class Name',
                            key: 'tittle'
                        },
                        {
                            label: 'From',
                            key: 'from'
                        },
                        {
                            label: 'To',
                            key: 'to'
                        },
                        {
                            label: 'Time',
                            key: 'time'
                        },
                        {
                            label: '',
                            key: 'deleteAction',
                            width: 30
                        }

                    ]
                },
                {
                    mycolumn: [
                        {
                            label: '#',
                            key: 'setindex',
                            width: 5,
                            dynamicClass: 'width60px'
                        },
                        {
                            label: 'Event Name',
                            key: 'tittle'
                        },
                        {
                            label: 'From',
                            key: 'from'
                        },
                        {
                            label: 'To',
                            key: 'to'
                        },
                        {
                            label: 'Time',
                            key: 'time'
                        },
                        {
                            label: 'Type',
                            key: 'type'
                        },
                        {
                            label: 'Team Name',
                            key: 'team'
                        },
                        {
                            label: '',
                            key: 'deleteAction',
                            width: 30
                        }
                    ]
                },
                {
                    mycolumn: [
                        {
                            label: '#',
                            key: 'setindex',
                            width: 5,
                            dynamicClass: 'width60px'
                        },
                        {
                            label: 'Description',
                            key: 'desc'
                        },
                        {
                            label: 'From',
                            key: 'from'
                        },
                        {
                            label: 'To',
                            key: 'to'
                        },
                        {
                            label: '',
                            key: 'action'
                        },
                        {
                            label: 'Created At',
                            key: 'createdAt'
                        }
                    ]
                },
                {
                    mycolumn: [
                        {
                            label: '',
                            key: 'expandRow',
                            width: 5,
                            dynamicClass: 'width60px'
                        },
                        {
                            label: '#',
                            key: 'setindex',
                            width: 10,
                            dynamicClass: 'width60px'
                        },
                        {
                            label: 'Event Name',
                            key: 'tittle',
                            width: 200,
                        },
                        {
                            label: 'From',
                            key: 'from'
                        },
                        {
                            label: 'To',
                            key: 'to'
                        },
                        {
                            label: 'Attendance %',
                            key: 'percent',
                            width: 50
                        },
                    ]
                },
                {
                    mycolumn: [
                        {
                            label: '#',
                            key: 'setindex',
                            width: 10,
                            dynamicClass: 'width60px'
                        },
                        // {
                        //     label: 'ID',
                        //     key:'id',
                        //     width : 40
                        // },
                        {
                            label: 'Name',
                            key: 'name'
                        },
                        {
                            label: 'Relation',
                            key: 'relationType'
                        },
                        {
                            label: 'Contact',
                            key: 'contact'
                        },
                        {
                            label: 'Email',
                            key: 'email'
                        },
                        {
                            label: '',
                            key: 'deleteAction',
                            width: 30
                        },
                    ]
                },
                {
                    mycolumn: this.historyColumns.membershipHistory
                }
            ];
            this.metaJsonfile = [
                'getTeamList',
                'getCalenderList',
                'getCalenderList',
                'getCoachList',
                'getAttendanceList',
                ''
            ];

        }

        this.getEventTypes()
        this.getInitialData()

        console.log('this.selectedTabIndx ', this.selectedTabIndx);
        this.logAmplitudeEvent('ADMIN_STAFF_DETAIL_VISIT');

    }

    getEventTypes() {
        this.SettingService.getCalenderSetting().subscribe(
            data => {
                console.log('calender list category', data.result);
                this.subTypes = data.result;
            },
            err => {
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
            }
        )
    }

    //failure message
    showErrorMessage(message: string) {
        this.ErrorshowService.showRespMesg({ statusMessage: message })
    }
    //log amplitude event 
    logAmplitudeEvent(eventName): void {
        let amplitudeData = {
            eventName: eventName,
            eventProperties: {}
        }
        this.ErrorshowService.logAmplitudeEvent(amplitudeData);
    };

    getInitialData() {
        if (this.param.requestId) {
            this.getScopeChangeRequestData(this.param.requestId)
        } else if (this.param.preApprovalReqId) {
            this.getPreApprovalReqData(this.param.preApprovalReqId);
        }
        else if (this.paramStatus == "inactive") {
            console.log("1 ->getInitialData ->inactive athelee ");

            this.getInActiveStaffData(this.param.athleteId);
        } else {
            this.getStaffData(this.param.athleteId);
        }
    }

    getPreApprovalReqData(id, showLoader = true): void {

        if (showLoader) {
            this.listLoader = true;
        }

        let reqObj = {
            "sort": [
                "+firstName"
            ],
            "pagination": {
                "page": 0,
                "limit": 0,
                "index": 0
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": []
            }
        };
        reqObj.filters.valueFilters.push({
            "key": "_id",
            "value": id
        });
        this.SettingService.getPreApprovalList(reqObj).subscribe(res => {
            if (res && res.result && res.result.data && res.result.data[0]) {
                const target = res.result.data[0].user[0];
                const source = res.result.data[0];
                const returnedTarget = Object.assign(target, source);
                returnedTarget.isRegisterd = returnedTarget.isApproved;
                returnedTarget.isPreApprovalReq = true;
                this.getStaffDetail(returnedTarget);
            }
        }, err => {
            this.listLoader = false
            this.ErrorshowService.showRespMesg(JSON.parse(err._body))
        })
    }

    getStaffData(id, showLoader = true): void {

        if (showLoader) {
            this.listLoader = true;
        }

        let reqObj = {
            "sort": [
                "+firstName"
            ],
            "pagination": {
                "page": 0,
                "limit": 0,
                "index": 0
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": []
            }
        };
        reqObj.filters.valueFilters.push({
            "key": "_id",
            "value": id
        });
        this.SettingService.getAtheletList(reqObj).subscribe(res => {
            if (res && res.result && res.result.data && res.result.data[0]) {
                this.getStaffDetail(res.result.data[0]);
            }
        }, err => {
            this.listLoader = false
            this.ErrorshowService.showRespMesg(JSON.parse(err._body))
        })
    }

    getScopeChangeRequestData(id, showLoader = true): void {

        if (showLoader) {
            this.listLoader = true;
        }

        let reqObj = {
            "sort": [],
            "pagination": {
                "page": 0,
                "limit": 0,
                "index": 0
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": []
            }
        };
        reqObj.filters.valueFilters.push({
            "key": "_id",
            "value": id
        });
        this.SettingService.getScopeChangeRequests(reqObj).subscribe(res => {
            if (res && res.result && res.result.data && res.result.data[0]) {

                this.scopeChangeRequestDetail = res.result.data[0];

                this.getStaffDetail(this.scopeChangeRequestDetail.user[0]);
                this.setupUIForScopeChangeRequest()
            }
        }, err => {
            this.listLoader = false
            this.ErrorshowService.showRespMesg(JSON.parse(err._body))
        })
    }

    setupUIForScopeChangeRequest() {
        if (!this.scopeChangeRequestDetail.isApproved && !this.scopeChangeRequestDetail.isRejected) {
            this.staffDetail.isRegisterd = false
            this.staffDetail.prefTeams = this.scopeChangeRequestDetail.prefTeamIds
            this.staffDetail.prefTeamsCopy = this.scopeChangeRequestDetail.prefTeamIds
            this.staffDetail.prefClasses = this.scopeChangeRequestDetail.prefClassIds
            this.staffDetail.prefClassesCopy = this.scopeChangeRequestDetail.prefClassIds

            this.scopeChangeRequestDetail.WCCImageIds = this.scopeChangeRequestDetail.WCCImageIds ? this.scopeChangeRequestDetail.WCCImageIds : [];
            this.staffDetail.WCCImageIds = this.scopeChangeRequestDetail.WCCImageIds
            this.staffDetail.WCCExpDate = this.scopeChangeRequestDetail.WCCExpDate
            this.staffDetail.WCCId = this.scopeChangeRequestDetail.WCCId

            this.scopeChangeRequestDetail.FirstAidImageIds = this.scopeChangeRequestDetail.FirstAidImageIds ? this.scopeChangeRequestDetail.FirstAidImageIds : [];
            this.staffDetail.FirstAidImageIds = this.scopeChangeRequestDetail.FirstAidImageIds
            this.staffDetail.FirstAidExpDate = this.scopeChangeRequestDetail.FirstAidExpDate
            this.staffDetail.FirstAidId = this.scopeChangeRequestDetail.FirstAidId

            this.staffDetail.levelBuilding = this.scopeChangeRequestDetail.prefUSAFLevelBuildingSkills
            console.log("./././././.", this.scopeChangeRequestDetail.prefUSAFLevelBuildingSkills);
            this.buildingSkillLevels = this.buildingSkillLevels.map(level => {
                level.active = this.checkLevelBuilding(level.value)
                return level
            })
            this.staffDetail.levelTumbling = this.scopeChangeRequestDetail.prefUSAFLevelTumbling
            this.tumblingLevels = this.tumblingLevels.map(level => {
                level.active = this.checkLevelTumbling(level.value)
                return level
            })

            this.WCCExpDate = { jsdate: new Date(this.staffDetail.WCCExpDate) }
            this.FirstAidExpDate = { jsdate: new Date(this.staffDetail.FirstAidExpDate) }
            this.contractFiles = []
            this.WCCFiles = null
            this.firstAidFiles = null
            if (this.scopeChangeRequestDetail.WCCImageIds.length > 0) {
                this.WCCUploaded = true
                this.WCCFiles = { name: this.scopeChangeRequestDetail.WCCId, id: this.scopeChangeRequestDetail.WCCId, expiry: this.WCCExpDate, fileId: this.getImageUrl(this.scopeChangeRequestDetail.WCCImageIds[0]), isContract: false, isUploaded: true }
            }
            if (this.scopeChangeRequestDetail.FirstAidImageIds.length > 0) {
                this.firstAidUploaded = true
                this.firstAidFiles = { name: this.scopeChangeRequestDetail.FirstAidId, id: this.scopeChangeRequestDetail.FirstAidId, expiry: this.FirstAidExpDate, fileId: this.getImageUrl(this.scopeChangeRequestDetail.FirstAidImageIds[0]), isContract: false, isUploaded: true }
            }


            if (this.staffDetail.contractFile) {
                console.log(this.staffDetail.contractFile.docId)
                this.staffDetail.contractFile.docId.forEach(doc => {
                    console.log("Document IDs " + doc)
                    this.contractUploaded = true
                    var expDate = { jsdate: new Date(this.staffDetail.contractFile.expDate) }
                    this.contractFiles.push({ name: "Contract Document", expiry: expDate, fileId: this.getImageUrl(doc), fileKey: doc, isContract: true, isUploaded: true })
                });
            }

            this.refresh()
        }
        else {
            this.staffDetail.isRegisterd = this.scopeChangeRequestDetail.isApproved
        }
    }

    getStaffDetail(staffDet) {
        // let staffDet = JSON.parse(localStorage.getItem('currentData'));
        // console.log('staffDet', staffDet, this.param);

        this.staffDetail = {
            "_id": staffDet._id,
            "firstName": staffDet.firstName,
            "lastName": staffDet.lastName,
            "gender": staffDet.gender,
            "currentSeason": staffDet.currentSeason,
            "isRegisterd": staffDet.isRegisterd,
            "isAlsoAnAthlete": staffDet.scopes.includes('ATHLET'),
            "isAReceptionist": staffDet.scopes.includes('STAFF'),
            "userStatus": "active",
            "contact": staffDet.contact,
            "dob": staffDet.dob,
            "age": Math.floor(staffDet.age),
            "email": staffDet.email,
            "USASFno": staffDet.USASFno,
            "USASFExpDate": staffDet.USASFExpDate,
            "addressLine1": staffDet.addressLine1,
            "addressLine2": staffDet.addressLine2,
            "subUrbn": staffDet.subUrbn,
            "state": staffDet.addressLine1,
            "postalCode": staffDet.postalCode,
            "prefLocationId": staffDet.prefLocationId,
            "profilePicId": staffDet.profilePicId,
            "signatureId": staffDet.signatureId,
            "illness": staffDet.illness ? staffDet.illness.illness : "",
            "injuries": staffDet.injuries,
            "isDeactivaeReq": false,
            "deactivateReason": staffDet.deactivationReason,
            "isVerified": staffDet.isRegisterd,
            "WCCImageIds": staffDet.WCCImageIds,
            "WCCExpDate": staffDet.WCCExpDate,
            "WCCId": staffDet.WCCId,
            "FirstAidImageIds": staffDet.FirstAidImageIds,
            "FirstAidExpDate": staffDet.FirstAidExpDate,
            "FirstAidId": staffDet.FirstAidId,
            "prefTeams": staffDet.prefTeamIds,
            "prefTeamsCopy": staffDet.prefTeamIds,
            "prefClasses": staffDet.prefClassIds,
            "prefClassesCopy": staffDet.prefClassIds,
            "levelBuilding": staffDet.prefUSAFLevelBuildingSkills,
            "levelTumbling": staffDet.prefUSAFLevelTumbling,
            "adminNotes": staffDet.adminNotes,
            "contractFile": staffDet.coachCotract,
            "isActive": staffDet.isActive
        };
        this.staffSeason = staffDet.currentSeason;
        this.filterForAddingEvents = {
            "searchKey": "",
            "sort": [
                "+tittle"
            ],
            "pagination": {
                "page": 0,
                "limit": 0
            },
            "filters": {
                "type": "BOTH",
                "valueFilters": [
                    {
                        "key": "isActive",
                        "value": true
                    },
                    {
                        "key": "season",
                        "value": this.staffSeason
                    }

                ],
                "rangeFilter": []
            }
        };

        this.staffDetail.prefLocationId.forEach(location => {
            this.filterForAddingEvents.filters.valueFilters.push({
                "key": "locations._id",
                "value": location._id
            })
        });
        // if(this.staffSeason){
        //     this.filterForAddingEvents.filters.valueFilters.push({
        //         "key": "season",
        //         "value": this.staffSeason
        //     })

        // }

        console.log("===========================")
        console.log(staffDet)
        console.log(this.staffDetail)
        console.log("===========================")
        if (this.staffDetail.isAReceptionist) {
            this.headerLabel = "Receptionist"
            this.coachOrRecp = "receptionist"
        }
        setTimeout(() => {
            this.onTextAreaChange('adminNotes', staffDet.adminNotes);
        }, 500);

        this.buildingSkillLevels = [
            { level: '1', value: '1', active: false }, { level: '2', value: '2', active: false }, { level: '3', value: '3', active: false },
            { level: '4', value: '4', active: false }, { level: '5', value: '5', active: false }
        ];

        this.buildingSkillLevels = this.buildingSkillLevels.map(level => {
            level.active = this.checkLevelBuilding(level.value)
            return level
        })

        this.tumblingLevels = [
            { level: '1', value: '1', active: false }, { level: '2', value: '2', active: false }, { level: '3', value: '3', active: false },
            { level: '4', value: '4', active: false }, { level: '5', value: '5', active: false }
        ];

        this.tumblingLevels = this.tumblingLevels.map(level => {
            level.active = this.checkLevelTumbling(level.value)
            return level
        })

        console.log('this.staffDetail', this.staffDetail.WCCImageIds);
        staffDet.parentsContact = staffDet.parentsContact ? staffDet.parentsContact : [];
        staffDet.emergencyContact = staffDet.emergencyContact ? staffDet.emergencyContact : [];
        this.staffDetail.contacts = staffDet.parentsContact.concat(staffDet.emergencyContact),

            staffDet.WCCImageIds = staffDet.WCCImageIds ? staffDet.WCCImageIds : [];
        staffDet.FirstAidImageIds = staffDet.FirstAidImageIds ? staffDet.FirstAidImageIds : [];

        if (this.param.status == 'deReq') {
            this.staffDetail.isDeactivaeReq = true;
        }

        this.dte_dob = { jsdate: new Date(this.staffDetail.dob) };
        this.calculateAge()
        this.usasf_exp = { jsdate: new Date(this.staffDetail.USASFExpDate) }
        this.WCCExpDate = { jsdate: new Date(this.staffDetail.WCCExpDate) }
        this.FirstAidExpDate = { jsdate: new Date(this.staffDetail.FirstAidExpDate) }
        this.contractFiles = []
        this.WCCFiles = null
        this.firstAidFiles = null
        if (staffDet.WCCImageIds.length > 0) {
            this.WCCUploaded = true
            this.WCCFiles = { name: "WCC Document", id: staffDet.WCCId, expiry: this.WCCExpDate, fileId: this.getImageUrl(staffDet.WCCImageIds[0]), isContract: false, isUploaded: true }
        }
        if (staffDet.FirstAidImageIds.length > 0) {
            this.firstAidUploaded = true
            this.firstAidFiles = { name: "First Aid Document", id: staffDet.FirstAidId, expiry: this.FirstAidExpDate, fileId: this.getImageUrl(staffDet.FirstAidImageIds[0]), isContract: false, isUploaded: true }
        }


        if (this.staffDetail.contractFile) {
            console.log(this.staffDetail.contractFile.docId)
            this.staffDetail.contractFile.docId.forEach(doc => {
                console.log("Document IDs " + doc)
                this.contractUploaded = true
                var expDate = { jsdate: new Date(this.staffDetail.contractFile.expDate) }
                this.contractFiles.push({ name: "Contract Document", expiry: expDate, fileId: this.getImageUrl(doc), fileKey: doc, isContract: true, isUploaded: true })
            });
        }
        this.listLoader = false
        this.staffDetailTabChange();
    }

    updateBuildingSkillLevels(level) {
        console.log("Update Level", level)
        level.active = !level.active
        this.buildingSkillLevels[(+level.value - 1)] = level

        let levels = this.buildingSkillLevels.filter(level => level.active).map(level => level.value)
        console.log(levels)
    }

    updateTumblingSkillLevels(level) {
        console.log("Update Level", level)
        level.active = !level.active
        this.tumblingLevels[(+level.value - 1)] = level
    }

    checkLevelBuilding(level) {
        if (this.staffDetail.levelBuilding) {
            if (this.staffDetail.levelBuilding.includes(level)) {
                return true
            }
        }
        return false
    }

    checkLevelTumbling(level) {
        if (this.staffDetail.levelTumbling) {
            if (this.staffDetail.levelTumbling.includes(level)) {
                return true
            }
        }
        return false
    }

    onTextAreaChange(key, value) {
        this.staffDetail[key] = value;
        this.onChangeValue();
    }

    async updatePrefClass() {
        return new Promise((resolve, reject) => {
            try {
                if ((this.classesToAdd && this.classesToAdd.length > 0) || (this.classesToDelete && this.classesToDelete.length > 0)) {
                    let reqObj = {
                        type: 'prefClassIds',
                        userId: this.staffDetail._id,
                        prefClassIds: _.pluck(this.staffDetail.prefClasses, '_id')
                    }

                    this.AthleteService.updatePrefTeamOrClass(reqObj)
                        .subscribe(res => {
                            resolve(true)
                        }, err => {
                            let errorBody = JSON.parse(err._body);
                            this.ErrorshowService.showRespMesg(errorBody);
                            this.listLoader = false;
                            reject(err)
                        })
                } else {
                    resolve()
                }
            } catch (err) {
                this.listLoader = false;
                reject(err)
            }
        });
    }

    async updatePrefTeam() {
        return new Promise((resolve, reject) => {
            try {
                if ((this.teamsToAdd && this.teamsToAdd.length > 0) || (this.teamsToDelete && this.teamsToDelete.length > 0)) {
                    let reqObj = {
                        type: 'prefTeamIds',
                        userId: this.staffDetail._id,
                        prefTeamIds: _.pluck(this.staffDetail.prefTeams, '_id')
                    }

                    this.AthleteService.updatePrefTeamOrClass(reqObj)
                        .subscribe(res => {
                            resolve(true)
                        }, err => {
                            let errorBody = JSON.parse(err._body);
                            this.ErrorshowService.showRespMesg(errorBody);
                            this.listLoader = false;
                            reject(err)
                        })
                } else {
                    resolve()
                }
            } catch (err) {
                this.listLoader = false;
                reject(err)
            }
        });
    }
    async updateBasicInfo() {
        await this.updateProfile()
        this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: "Success", result: "Profile updated successfully" })
        setTimeout(() => {
            this.getInitialData()
        }, 1000)
    };

    async upadateBasicInfo() {
        await this.updateProfile()
        this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: "Success", result: "Profile updated successfully" })
        setTimeout(() => {
            this.getInitialData()
        }, 1000)

    };
    async validateForSave() {
        console.log("Validate Called")
        if (this.isValidationSuccess()) {
            this.askForSaveConfirmation()
        }
    }
    async validateForApprove() {
        console.log("Validate Called")
        if (this.isValidationSuccess()) {
            this.askForApproveConfirmation()
        }
    }
    askForSaveConfirmation() {
        this.saveConfirmModel.openExportModel()
    }
    askForApproveConfirmation() {
        this.appoveConfirmModel.openExportModel()
    }
    isValidationSuccess(): Boolean {
        let emailRegex = new RegExp(REGEX.email);
        let phoneNumberRegex = new RegExp(REGEX.australianPhoneNumber);
        let pinRegex = new RegExp(REGEX.pincodeRegex);
        if (_.isEmpty(this.staffDetail.firstName.trim())) {
            this.showErrorMessage("Please enter first name")
            return false
        }

        else if (_.isEmpty(this.staffDetail.lastName.trim())) {
            this.showErrorMessage("Please enter last name")
            return false
        }
        else if (!this.staffDetail.contact || this.staffDetail.contact == "") {
            this.showErrorMessage("Please enter contact")
            return false
        }
        else if (!phoneNumberRegex.test(this.staffDetail.contact)) {
            this.showErrorMessage('Please enter valid contact number');
            return false
        }
        else if (!this.staffDetail.gender || this.staffDetail.gender == "") {
            this.showErrorMessage("Please choose gender")
            return false
        }
        else if (_.isEmpty(this.staffDetail.addressLine1)) {
            this.showErrorMessage("Please enter address")
            return false
        }
        else if (_.isEmpty(this.staffDetail.subUrbn)) {
            this.showErrorMessage("Please enter suburbn")
            return false
        }
        else if (_.isEmpty(this.staffDetail.postalCode)) {
            this.showErrorMessage("Please enter postal code")
            return false
        }
        else if (!pinRegex.test(this.staffDetail.postalCode)) {
            this.showErrorMessage('Please fill valid postalCode');
            return false
        }
        // else if (+this.staffDetail.age >= 16 && _.isEmpty(this.staffDetail.USASFno)) {

        //     this.showErrorMessage('Please fill USASF Credentialling Number')
        //     return false
        // }
        // else if (+this.staffDetail.age >= 16 && this.usasf_exp.jsdate && moment(this.usasf_exp.jsdate).isSameOrBefore(moment())) {
        //     this.showErrorMessage('Invalid USASF Expiry Date')
        //     return false
        // }
        else if (!_.isEmpty(this.WCCFiles) && _.isEmpty(this.WCCFiles.id)) {
            this.showErrorMessage('Please enter WCC Document ID')
            return false
        }

        else if (!_.isEmpty(this.WCCFiles) && _.isEmpty(this.WCCFiles.fileId)) {
            this.showErrorMessage('Please upload a WCC Document Image')
            return false
        }

        else if (!_.isEmpty(this.WCCFiles) && moment(this.WCCFiles.expiry.jsdate).isSameOrBefore(moment())) {
            this.showErrorMessage('Invalid WCC Document Expiry Date')
            return false
        }
        else if (!_.isEmpty(this.firstAidFiles) && _.isEmpty(this.firstAidFiles.id)) {
            this.showErrorMessage('Please enter first Aid Document ID')
            return false
        }

        else if (!_.isEmpty(this.firstAidFiles) && _.isEmpty(this.firstAidFiles.fileId)) {
            this.showErrorMessage('Please upload a first Aid Document Image')
            return false
        }

        else if (!_.isEmpty(this.firstAidFiles) && moment(this.firstAidFiles.expiry.jsdate).isSameOrBefore(moment())) {
            this.showErrorMessage('Invalid first Aid Document Expiry Date')
            return false
        }




        return true
    }

    async updateProfile() {
        var coachContract = { docId: [], expDate: new Date() }
        var contractDocs = this.contractFiles.filter((file) => { return file.isContract })
        if (contractDocs.length > 0) {
            for (const doc of contractDocs) {
                if (!doc.isUploaded) {
                    var documentKey = await this.uploadFile(doc.doc)
                    coachContract.docId.push(documentKey);
                }
                else {
                    coachContract.docId.push(doc.fileKey);
                }
                coachContract.expDate = doc.expiry.jsdate
            }
        }

        var WCC = null
        if (!_.isEmpty(this.WCCFiles)) {

            if (!this.WCCFiles.isUploaded) {
                var documentKey = await this.uploadFile(this.WCCFiles.doc)
                this.staffDetail.WCCImageIds = [documentKey];
            }
            WCC = {
                id: this.WCCFiles.id,
                expDate: moment(this.WCCFiles.expiry.jsdate).isSameOrBefore(moment()) ? null : moment(this.WCCFiles.expiry.jsdate).format("YYYY-MM-DD"),//this.staffDetail.WCCExpDate,
                cretificateImageIds: this.staffDetail.WCCImageIds
            }
        }

        var firstAid = null
        if (!_.isEmpty(this.firstAidFiles)) {

            if (!this.firstAidFiles.isUploaded) {
                var documentKey = await this.uploadFile(this.firstAidFiles.doc)
                this.staffDetail.FirstAidImageIds = [documentKey];
            }
            firstAid = {
                id: this.firstAidFiles.id,
                expDate: moment(this.firstAidFiles.expiry.jsdate).isSameOrBefore(moment()) ? null : moment(this.firstAidFiles.expiry.jsdate).format("YYYY-MM-DD"),//this.staffDetail.FirstAidExpDate,
                cretificateImageIds: this.staffDetail.FirstAidImageIds
            }
        }

        //function to remove null or  undefined
        function removeNull(obj) {
            Object.keys(obj).forEach(key => (
                (obj[key] == null || obj[key] == undefined) && delete obj[key]) ||
                (typeof obj[key] == 'object' && removeNull(obj[key])
                ))
        };
        let basicData = {
            userId: this.staffDetail._id,
            profilePicId: this.staffDetail.profilePicId,
            firstName: this.staffDetail.firstName,
            lastName: this.staffDetail.lastName,
            email: this.staffDetail.email,
            contact: this.staffDetail.contact,
            dob: moment(this.dte_dob.jsdate).format("YYYY-MM-DD"),
            gender: this.staffDetail.gender,
            address: {
                addressLine1: !_.isEmpty(this.staffDetail.addressLine1) ? this.staffDetail.addressLine1 : 'No information',
                addressLine2: !_.isEmpty(this.staffDetail.addressLine2) ? this.staffDetail.addressLine2 : 'No information',
                subUrbn: !_.isEmpty(this.staffDetail.subUrbn) ? this.staffDetail.subUrbn : 'No information',
                postalCode: !_.isEmpty(this.staffDetail.postalCode) ? this.staffDetail.postalCode : '0000',
            },
            illness: this.staffDetail.illness ? { illness: this.staffDetail.illness } : null,
            injuries: this.staffDetail.injuries,
            adminNotes: this.staffDetail.adminNotes,
            filledAASCFParticipantWaiverForm: false,
            filledAthleteMembershipForm: false,
            payment: false,
            invoice: false,
            coachCotract: coachContract,
            usasf: {
                credentialNo: _.isEmpty(this.staffDetail.USASFno) ? null : this.staffDetail.USASFno,
                expDate: moment(this.usasf_exp.jsdate).isSameOrBefore(moment()) ? null : moment(this.usasf_exp.jsdate).format("YYYY-MM-DD")//this.staffDetail.USASFExpDate
            },
            skillsAndPref: {
                USAFLevel: {
                    USAFLevelBuildingSkills: this.buildingSkillLevels.filter(level => level.active).map(level => level.value),
                    USAFLevelTumbling: this.tumblingLevels.filter(level => level.active).map(level => level.value)
                },
                WCC: WCC,
                firstAid: firstAid
            }

        };

        removeNull(basicData)
        if (_.isEmpty(basicData.skillsAndPref.WCC)) {
            console.log("Empty")
            delete basicData.skillsAndPref.WCC
        }

        if (_.isEmpty(basicData.skillsAndPref.firstAid)) {
            console.log("Empty")
            delete basicData.skillsAndPref.firstAid
        }


        this.logAmplitudeEvent('ADMIN_STAFF_UPDATE');


        this.listLoader = true
        return new Promise((resolve, reject) => {
            try {
                this.AthleteService.upadateBasicInfo(basicData).subscribe(res => {
                    this.listLoader = false
                    resolve()
                }, err => {
                    this.ErrorshowService.showRespMesg(JSON.parse(err._body))
                    this.listLoader = false
                    reject()
                })
            }
            catch (e) {
                console.log("Athlete update error " + e);
                this.listLoader = false
                reject()
            }
        });

    }


    staffDetailTabChange() {
        console.log(this.selectedTabIndx);
        var init = {
            offset: 0
        };
        this.filterQuery = {
            "pagination": {
                "page": 0,
                "limit": 0,
                "index": 0
            },
            "filters": {
                type: "BOTH",
                valueFilters: [],
                rangeFilter: []
            }
        };
        if (this.selectedTabIndx == 1 || this.selectedTabIndx == 2) {
            var oneMonthAfter = new Date();
            oneMonthAfter.setMonth(oneMonthAfter.getMonth() + 1);
            this.fromDate = new Date();
            this.toDate = oneMonthAfter;
        }
        else {
            this.fromDate = undefined;
            this.toDate = undefined;
        }
        this.selectedFilter = "false"
        this.selectedFilter2 = "false"
        this.getColumnList();
        if (!this.staffDetail.isRegisterd && this.selectedTabIndx == 1) {
            this.columnList = [
                {
                    label: '#',
                    key: 'setindex',
                    dynamicClass: 'width60px'
                },
                {
                    label: 'Class Name',
                    key: 'tittle'
                },
                {
                    label: '',
                    key: 'deleteAction',
                    width: 30
                }
            ];
        }
        if (this.selectedTabIndx == 6) {
            this.mainType = "";
            this.getHistory(this.mainType);
        }
        else if (this.paramStatus == "inactive") {
            this.mainType = "";
            this.getHistory(this.mainType);
        }
        else {
            this.getMoreRecords(init);
        }


        var myDom = $('.tab-header material-datepicker .datepicker');

        if (!myDom.hasClass("dtePicIconClr")) {
            myDom.append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-5"></span>');
        }
    }

    getColumnList() {
        console.log('this.selectedTabIndx', this.selectedTabIndx);
        this.columnList = this.metaColumnList[this.selectedTabIndx]['mycolumn'];
        console.log('this.columnList', this.columnList);
    }

    //pagination Event
    async getMoreRecords(event) {
        this.drawAgain = false;
        this.tabsDisabled = true;
        this.fetch(async (data) => {
            var rows = [];
            this.totalCount = data.length;
            if (data && data.length > 0) {
                let tempArr = [];
                if (this.selectedTabIndx == 4) {
                    data.forEach(dataObj => {
                        console.log('dattaobj', dataObj.event[0]);
                        dataObj['eventId'] = dataObj.event[0]._id;
                    });
                    console.log('datatata check', data);
                    let groupByValues = _.groupBy(data, function (obj) { return obj['eventId'] });
                    console.log('groupbyvalues', groupByValues);
                    let inc = 0;
                    for (var key in groupByValues) {
                        tempArr.push(groupByValues[key][0]);
                        tempArr[inc]['tittle'] = groupByValues[key][0]['event'][0]['tittle'];
                        tempArr[inc]['from'] = groupByValues[key][0]['event'][0]['dates'][0].from;
                        tempArr[inc]['to'] = groupByValues[key][0]['event'][0]['dates'][0].to;
                        tempArr[inc]['presents'] = [];
                        tempArr[inc]['absents'] = [];
                        for (let i = 0; i < groupByValues[key].length; i++) {
                            if (groupByValues[key][i]['isPresent']) {
                                tempArr[inc]['presents'].push(groupByValues[key][i]['date'])
                            } else {
                                tempArr[inc]['absents'].push(groupByValues[key][i]['date'])
                            }
                        }
                        tempArr[inc]['presents'] = _.uniq(tempArr[inc]['presents'])
                        tempArr[inc]['absents'] = _.uniq(tempArr[inc]['absents'])
                        tempArr[inc]['percent'] = await this.getAttendancePercentage(groupByValues[key][0]['eventId'])
                        inc++;
                    }
                    tempArr.push(...await this.getAttendanceForCompetitionEvents())
                    let i = 1
                    rows = tempArr.map((row) => {
                        row['setindex'] = i;
                        i++;
                        return row
                    });
                }
                else {
                    data.forEach(data => {
                        if (data) {
                            data['setindex'] = rows.length + 1;
                            if (this.selectedTabIndx == 1 || this.selectedTabIndx == 2) {
                                if (data.type) {
                                    data.type = data.type[0] ? data.type[0].name : '';
                                }
                                if (data.dates) {
                                    data.date = data.dates[0] ? data.dates[0].from + " - " + data.dates[0].to : '';
                                }
                                if (data.teams) {
                                    data.team = data.teams ? data.teams.map((team) => { return team.name }).join(", ") : '';
                                }
                                if (data.dates) {
                                    data.from = data.dates[0] ? data.dates[0].from : '';
                                }
                                if (data.dates) {
                                    data.to = data.dates[0] ? data.dates[0].to : '';
                                }
                                if (data.timeFrom && data.timeTo) {
                                    data.time = data.timeFrom + " - " + data.timeTo;
                                }
                            }
                            rows.push(data);
                        }

                    });
                }
            }
            this.rows = rows;
            this.drawAgain = true;
            this.tabsDisabled = false;
            console.log('rows', rows, this.drawAgain);

        });
    }

    getAttendancePercentage(eventId) {
        return new Promise((resolve, reject) => {
            try {
                this.staffService.getAttendancePercentage(this.staffDetail._id, eventId).subscribe(
                    data => {
                        if (!_.isEmpty(data.result) && data.result.percentage) {
                            resolve(+data.result.percentage)
                        }
                        else {
                            resolve(0)
                        }
                    },
                    error => {
                        resolve(0)
                    }
                )
            }
            catch (e) {
                resolve(0)
            }
        });
    }

    async getAttendanceForCompetitionEvents(): Promise<any> {
        let competitionsFilter = {
            filters: {
                type: 'BOTH',
                valueFilters: [
                    {
                        key: 'staffs._id',
                        value: '5d47cd2dd6b1420006d991ab'
                    },
                    {
                        key: 'type.name',
                        value: 'Competitions'
                    }
                ],
                rangeFilter: []
            }
        }

        return new Promise((resolve, reject) => {
            try {
                this.CalenderService.getCalenderList(competitionsFilter).subscribe(
                    async data => {
                        if (data.result && _.isArray(data.result)) {
                            let events = await this.processCompetitionEventsForAttendance(data.result)
                            resolve(events)
                        }
                        else {
                            resolve()
                        }
                    },
                    error => {
                        resolve()
                    }
                )
            }
            catch (e) {
                resolve()
            }
        });

    }

    processCompetitionEventsForAttendance(events): Promise<any> {

        return new Promise(async (resolve, reject) => {
            try {

                let eventsPromise = events
                    .filter(event => {
                        // Only those events having active dates in the past
                        return event.activeDates.filter(activeDate => moment(activeDate).isSameOrBefore(moment())).length > 0
                    })
                    .map(async (event) => {
                        event['tittle'] = event['tittle'];
                        event['from'] = event['dates'][0].from;
                        event['to'] = event['dates'][0].to;
                        if (this.dateFilterApplied && this.fromDate && this.toDate) {
                            this.dateFilterApplied = false;
                            this.filterQuery.filters.rangeFilter = [
                                {
                                    key: 'date',
                                    value: {
                                        from: moment(this.fromDate).format('YYYY-MM-DD'),
                                        to: moment(this.toDate).format('YYYY-MM-DD')
                                    }
                                }
                            ];
                        }
                        let absenceDates: any = await this.getAbsenceRequestList(event)
                        event['presents'] = event.activeDates.filter((activeDate) => {
                            return !absenceDates.includes(activeDate) && moment(activeDate).isSameOrBefore(moment())
                        });
                        event['absents'] = absenceDates;
                        return event
                    })
                var processedEvents = await Promise.all(eventsPromise)
                resolve(processedEvents)
            }
            catch (e) {
                resolve([])
            }
        });

    }

    getAbsenceRequestList(event): Promise<any> {

        var absentRequestListRequest = {
            pagination: {
                page: 0,
                limit: 0
            },
            filters: {
                type: 'BOTH',
                valueFilters: [
                    {
                        key: 'details.approvalDetails.event._id',
                        value: event._id
                    },
                    {
                        key: 'details.approvalDetails.isApproved',
                        value: true
                    }
                ],
                rangeFilter: []
            }
        }


        if (this.dateFilterApplied && this.fromDate && this.toDate) {
            this.dateFilterApplied = false;
            absentRequestListRequest.filters.rangeFilter = [
                {
                    key: 'date',
                    value: {
                        from: moment(this.fromDate).format('YYYY-MM-DD'),
                        to: moment(this.toDate).format('YYYY-MM-DD')
                    }
                }
            ];
        }

        return new Promise((resolve, reject) => {
            try {
                this.SettingService.getCoachAbsentList(absentRequestListRequest).subscribe(
                    data => {
                        var absentDates = []
                        data.result.data.forEach(absenceRequest => {
                            var fromDate = moment(absenceRequest.from)
                            var toDate = moment(absenceRequest.to)

                            if (!this.dateFilterApplied || (this.dateFilterApplied && !fromDate.isAfter(this.toDate) && !toDate.isBefore(this.fromDate))) {
                                var approvalDetails = []

                                absenceRequest.details.forEach(detail => {
                                    detail.approvalDetails.forEach(approvalDetail => {
                                        if (approvalDetail.event[0]._id == event._id) {
                                            approvalDetails.push(approvalDetail)
                                        }
                                    });
                                });

                                for (var date = fromDate; date.isSameOrBefore(toDate); date.add(1, 'days')) {
                                    if (approvalDetails.map(detail => { return detail.date }).includes(date.format("YYYY-MM-DDT00:00:00.000") + "Z") && date.isSameOrBefore(moment())) {
                                        absentDates.push(date.format("YYYY-MM-DDT00:00:00.000") + "Z")
                                    }
                                }

                            }
                        });
                        resolve(absentDates)
                    }, err => {
                        resolve([])
                    }
                )
            }
            catch (e) {
                resolve([])
            }
        });
    }



    doFilter() {
        if (this.fromDate && this.toDate) {
            this.dateFilterApplied = true;
            var init = {
                offset: 0
            };
            this.loading = true;
            this.getMoreRecords(init);
        }
    }

    toggleExpandRow(row) {
        console.log('Toggled Expand Row!', row);
        row.expanded = !row.expanded;
        this.table.rowDetail.toggleExpandRow(row);
    }

    onDetailToggle(event) {
        console.log('Detail Toggled', event);
    }

    getImageUrl(id) {
        return this.rootUrl + 'file/' + id + '?authorization=' + localStorage.getItem('authorization') + '&docType=USER'
    }

    openDocument(list) {
        console.log("ID : ", list.fileId)
        if (list.isContract) {
            //this.listLoader = true;
            this.viewDoc(list.fileId);
        } else {
            var albums: Array<IAlbum> = [];
            const album = {
                src: list.fileId,
                thumb: '',
                caption: ''
            };
            console.log("Image viewer")
            albums.push(album)
            this._lightbox.open(albums, 0, { wrapAround: true, showImageNumberLabel: true });
        }
    }

    viewDoc(id) {
        this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(id);
        this.viewPDFModel.url = this.pdfUrl
        this.viewPDFModel.openExportModel()
        // setTimeout(() => {
        //     this.pdfView = true;
        //     this.listLoader = false;
        // }, 300);
    }

    closeDoc() {
        this.pdfView = false;
    }

    fetch(cb) {
        console.log('this.selectedTabIndx', this.selectedTabIndx, this.filterQuery);
        this.drawAgain = false;
        if (!this.staffDetail.isRegisterd || this.param.preApprovalReqId) {
            if (this.selectedTabIndx == 0) {
                cb(this.staffDetail.prefTeams);
            }
            else if (this.selectedTabIndx == 2) {
                cb(this.staffDetail.prefClasses)
            }
            else {
                cb([]);
            }
        }
        else {
            if (this.metaJsonfile[this.selectedTabIndx] && this.metaJsonfile[this.selectedTabIndx].length > 0) {
                if (this.selectedTabIndx == 1 || this.selectedTabIndx == 2) {
                    this.filterQuery.filters.rangeFilter = [
                        {
                            key: 'activeDates',
                            value: {
                                from: moment(),
                                to: moment().add(7, 'days')
                            }
                        }
                    ];
                    this.filterQuery.filters.type = "BOTH";
                    let filter = {
                        key: "staffs._id",
                        value: this.staffDetail._id
                    }
                    this.filterQuery.filters.valueFilters = [filter];
                } else if (this.selectedTabIndx == 3) {
                    this.filterQuery.filters.valueFilters = [];
                    let filter = {
                        key: "coach._id",
                        value: this.staffDetail._id
                    }
                    this.filterQuery.filters.valueFilters.push(filter);

                    if (this.selectedFilter != "false") {
                        let filter = {
                            key: this.selectedFilter == "Pending" ? "details.approvalDetails.isPending" : "details.approvalDetails.isApproved",
                            value: true
                        };
                        this.filterQuery.filters.valueFilters.push(filter);
                    }

                    if (this.dateFilterApplied && this.fromDate && this.toDate) {
                        this.dateFilterApplied = false;
                        this.filterQuery.filters.rangeFilter = [
                            {
                                "key": "createdAt",
                                "value": {
                                    "from": moment(this.fromDate).format('YYYY-MM-DD'),
                                    "to": moment(this.toDate).add(1, 'days').format('YYYY-MM-DD')
                                }
                            }
                        ];
                        this.filterQuery.filters.type = "BOTH";
                    }
                }
                else if (this.selectedTabIndx == 4) {
                    this.filterQuery.filters.valueFilters = []
                    let filter = {
                        key: "user._id",
                        value: this.staffDetail._id
                    }
                    this.filterQuery.filters.valueFilters.push(filter);
                    if (this.selectedFilter != "false") {
                        let filter = {
                            key: "event.type.name",
                            value: this.selectedFilter
                        };
                        this.filterQuery.filters.valueFilters.push(filter);
                    }
                    if (this.selectedFilter2 != "false") {
                        let filter = {
                            key: "isPresent",
                            value: this.selectedFilter2 == "Present" ? true : false
                        };
                        this.filterQuery.filters.valueFilters.push(filter);
                    }
                    if (this.dateFilterApplied && this.fromDate && this.toDate) {
                        this.dateFilterApplied = false;
                        this.filterQuery.filters.rangeFilter = [
                            {
                                key: 'date',
                                value: {
                                    from: moment(this.fromDate).format('YYYY-MM-DD'),
                                    to: moment(this.toDate).format('YYYY-MM-DD')
                                }
                            }
                        ];
                    }
                    this.filterQuery.filters.type = "BOTH";
                }
                else {
                    this.filterQuery.filters.valueFilters = [];
                    let filter = {
                        key: "coaches._id",
                        value: this.staffDetail._id
                    }
                    this.filterQuery.filters.type = "VALUE";
                    this.filterQuery.filters.valueFilters.push(filter);
                    if (this.staffDetail.currentSeason && this.selectedTabIndx == 0) {
                        this.filterQuery.filters.valueFilters.push({ key: 'season', value: this.staffDetail.currentSeason })

                    }
                }
                if (this.selectedTabIndx == 1) {
                    let filter = {
                        key: "type.name",
                        value: "Class"
                    }
                    this.filterQuery.filters.rangeFilter = [
                        {
                            key: 'activeDates',
                            value: {
                                from: moment(this.fromDate).format('YYYY-MM-DD'),
                                to: moment(this.toDate).format('YYYY-MM-DD')
                            }
                        }
                    ];
                    this.filterQuery.filters.type = "BOTH";
                    this.filterQuery.filters.valueFilters.push(filter, {
                        "key": "isActive",
                        "value": true
                    })
                }
                if (this.selectedTabIndx == 2) {
                    console.log('this.selectedFilter', this.selectedFilter, typeof this.selectedFilter);

                    if (this.selectedFilter != "false") {
                        let filter = {
                            key: "type.name",
                            value: this.selectedFilter
                        };
                        this.filterQuery.filters.valueFilters.push(filter);
                    }
                    this.filterQuery.filters.valueFilters.push({
                        "key": "isActive",
                        "value": true
                    })
                    this.filterQuery.filters.rangeFilter = [
                        {
                            key: 'activeDates',
                            value: {
                                from: moment(this.fromDate).format('YYYY-MM-DD'),
                                to: moment(this.toDate).format('YYYY-MM-DD')
                            }
                        }
                    ];
                    this.filterQuery.filters.type = "BOTH";
                    if (this.staffDetail.currentSeason) {
                        this.filterQuery.filters.valueFilters.push({ key: 'season', value: this.staffDetail.currentSeason })

                    }
                }
                console.log('this.metaJsonfile[this.selectedTabIndx]', this.metaJsonfile[this.selectedTabIndx]);

                this.staffService[this.metaJsonfile[this.selectedTabIndx]](this.filterQuery).subscribe(res => {
                    console.log('err', res);
                    _.isArray(res.result) ? cb(res.result) : cb(res.result.data);
                }, err => {
                    console.log('err', err);

                })
            } else {
                this.loading = false;
                cb([])
            }
        }

    };

    respondToDeactivationRequest(activate) {
        var request = {
            isActive: !activate,
            userId: this.staffDetail._id
        }
        this.listLoader = true;
        this.SettingService.respondToDeactivationRequest(request).subscribe(
            data => {
                this.listLoader = false;
                this.ErrorshowService.showRespMesg(data);
                this.backFun();
            },
            err => {
                this.listLoader = false;
                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            });
    }

    //Cannot able to approve/reject season pre registration request and for coach not even updates - 19/02/2021
    // respondToPreApprovalReqest(response) {
    //     var request = {
    //         id: this.param.preApprovalReqId,
    //         approve: response,
    //     }
    //     this.listLoader = true;
    //     this.SettingService.approveOrRejectSeasonPreApproval(request).subscribe(
    //         data => {
    //             this.listLoader = false;

    //             if (data.statusCode == 200) {
    //                 this.ErrorshowService.showRespMesg(data);
    //                 this.backFun();
    //             }

    //             else {
    //                 this.ErrorshowService.showRespMesg(data);
    //             }
    //         },
    //         err => {
    //             this.listLoader = false;
    //             this.ErrorshowService.showRespMesg(JSON.parse(err._body));
    //         });
    // }
    async updateScopePrefClass() {
        return new Promise((resolve, reject) => {
            try {
                if ((this.classesToAdd && this.classesToAdd.length > 0) || (this.classesToDelete && this.classesToDelete.length > 0)) {
                    let reqObj = {
                        type: 'prefClassIds',
                        requestId: this.scopeChangeRequestDetail._id,
                        prefClassIds: _.pluck(this.staffDetail.prefClasses, '_id')
                    }

                    this.SettingService.updateScopePrefTeamOrClass(reqObj)
                        .subscribe(res => {
                            resolve(true)
                        }, err => {
                            let errorBody = JSON.parse(err._body);
                            this.ErrorshowService.showRespMesg(errorBody);
                            this.listLoader = false;
                            reject(err)
                        })
                } else {
                    resolve()
                }
            } catch (err) {
                this.listLoader = false;
                reject(err)
            }
        });
    }

    async updateScopePrefTeam() {
        return new Promise((resolve, reject) => {
            try {
                if ((this.teamsToAdd && this.teamsToAdd.length > 0) || (this.teamsToDelete && this.teamsToDelete.length > 0)) {
                    let reqObj = {
                        type: 'prefTeamIds',
                        requestId: this.scopeChangeRequestDetail._id,
                        prefTeamIds: _.pluck(this.staffDetail.prefTeams, '_id')
                    }
                    this.SettingService.updateScopePrefTeamOrClass(reqObj)
                        .subscribe(res => {
                            resolve(true)
                        }, err => {
                            let errorBody = JSON.parse(err._body);
                            this.ErrorshowService.showRespMesg(errorBody);
                            this.listLoader = false;
                            reject(err)
                        })
                } else {
                    resolve()
                }
            } catch (err) {
                this.listLoader = false;
                reject(err)
            }
        });
    }
    async respondToScopeRequest(response) {
        await this.updateScopePrefClass();
        await this.updateScopePrefTeam();

        var request = {
            isApprove: response,
        }
        this.listLoader = true;
        this.SettingService.approveOrRejectScope(request, this.scopeChangeRequestDetail._id).subscribe(
            data => {
                this.listLoader = false;

                if (data.statusCode == 200) {
                    this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: "Success", result: response ? "Successfully added the Athlete as Coach" : "Successfully rejected the request" });
                    this.backFun();
                }

                else {
                    this.ErrorshowService.showRespMesg(data);
                }
            },
            err => {
                this.listLoader = false;
                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            });
    }

    activateDeactivate(activate) {
        var request = {
            isEnable: activate,
            email: this.staffDetail.email,
            seasonId: this.staffDetail.currentSeason || localStorage.getItem('selectedSeasonId')
        }
        this.listLoader = true;
        this.SettingService.enableDisableReceptionist(request).subscribe(
            data => {
                this.listLoader = false;
                this.ErrorshowService.showRespMesg(data);
                this.backFun();
            },
            err => {
                this.listLoader = false;
                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            });
    }
    assignNewSeason() {
             var request = {
                    isEnable: true,
                    email: this.staffDetail.email,
                    seasonId: this.activeSeason._id
        }
        this.listLoader = true;
        this.SettingService.enableDisableReceptionist(request).subscribe(
            data => {
                this.listLoader = false;
                this.ErrorshowService.showRespMesg(data);
                this.backFun();
            },
            err => {
                this.listLoader = false;
                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            });
    }

    async changeStatusTrue(event) {
        this.listLoader = true;
        console.log('event', event);
        let req = {
            "userId": this.staffDetail._id,
            "isApprove": true
        }
        this.logAmplitudeEvent('ADMIN_STAFF_APPROVE');
        if (this.isValidationSuccess()) {
            await this.updateProfile();
            setTimeout(() => {
                this.getInitialData()
            }, 1000)
            await this.updatePrefClass();
            await this.updatePrefTeam();
            this.SettingService.approveorreject(req).subscribe(
                data => {
                    //       this.addOrRemoveCoachFromTeamsOrClassesAfterApproval(data)
                    this.listLoader = false;
                    this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: "The Sign Up Request has been Approved" });
                    this.backFun();
                },
                err => {
                    this.listLoader = false;
                    this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                });
        }

    }
    changeStatusFalse(event) {
        this.listLoader = true;
        console.log('event', event);
        let req = {
            "userId": this.staffDetail._id,
            "isApprove": false
        };
        this.logAmplitudeEvent('ADMIN_STAFF_REJECT');
        this.SettingService.approveorreject(req).subscribe(
            data => {
                this.listLoader = false;
                this.ErrorshowService.showRespMesg(data);
                this.backFun();
            },
            err => {
                this.listLoader = false;
                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            });
    }


    deleteAction(res) {
        console.log('delete confirm...', res);
        var afterDelete = JSON.parse(JSON.stringify(this.rows));
        console.log('afterDelete', afterDelete);
        afterDelete.splice(res - 1, 1);
        this.totalCount = afterDelete.length;
        this.rows = [];
        for (let i = 0; i < afterDelete.length; i++) {
            afterDelete[i]['setindex'] = i + 1;
            this.rows.push(afterDelete[i]);
        }

        console.log('  this.rows', this.rows)
    }

    calculateAge() {

        setTimeout(() => {
            const previousAge = moment().diff(moment(this.staffDetail.dob).format('YYYY-MM-DD'), 'years');
            const currentAge = moment().diff(moment(this.dte_dob.jsdate).format('YYYY-MM-DD'), 'years');

            if ((previousAge < 18 && currentAge >= 18) || (previousAge >= 18 && currentAge < 18)) {
                this.dte_dob = { jsdate: new Date(this.staffDetail.dob) };
            }
            this.staffDetail.age = moment().startOf('day').diff(moment(this.dte_dob.jsdate).format('YYYY-MM-DD'), 'years');
        }, 500)
        console.log("Age : " + this.staffDetail.age)

    }


    removeLocation(indx, locationId) {
        console.log('indx , locationId', indx, locationId);
        this.staffDetail.mappedLocation.splice(indx, 1);
        //this.onChangeValue();
    }

    letOpenPopup(obj) {
        console.log('detail page ->', obj);
        this.setValToDialogue = {};
        if (obj) {
            if (this.selectedTabIndx == 3) {
                this.setValToDialogue = obj;
                console.log('this.setValToDialogue', this.setValToDialogue);
                this.absenceReqModel.openExportModel(obj, '');
            }

            if (this.param.type == 'Receptionist') {
                if (this.selectedTabIndx == 0) {
                    this.setValToDialogue = obj;
                    console.log('this.setValToDialogue', this.setValToDialogue);
                    this.absenceReqModel.openExportModel(obj, '');
                }
            }


        }

    }

    updateLocation(res) {
        let req = {
            locationIds: res.filter(location => !this.staffDetail.prefLocationId.includes(location.id)).map(location => location.id)
        }
        console.log(req)
        this.listLoader = true
        this.AthleteService.addLocation(req, this.staffDetail._id).subscribe(res => {
            this.listLoader = false
            setTimeout(() => {
                this.getInitialData()
            }, 1000)
        }, err => {

            this.ErrorshowService.showRespMesg(JSON.parse(err._body))
            this.listLoader = false
            setTimeout(() => {
                this.getInitialData()
            }, 1000)

        })
    }

    uploadContractDocument(res) {
        console.log('res 1 ', res);
        var reader = new FileReader();
        reader.onload = (e: FileReaderEvent) => {
            console.log(e);
            this.contractFiles.push({ doc: res.target.files[0], name: res.target.files[0].name, expiry: { jsdate: new Date() }, fileId: e.target.result, isContract: true, isUploaded: false });
            this.contractUploaded = true
        };
        reader.readAsDataURL(res.target.files[0]);
    }

    uploadWCCDocument(res) {
        console.log('res 1 ', res);
        var reader = new FileReader();
        reader.onload = (e: FileReaderEvent) => {
            console.log(e);
            this.WCCFiles = { doc: res.target.files[0], id: "", name: res.target.files[0].name, expiry: { jsdate: new Date() }, fileId: e.target.result, isContract: false, isUploaded: false }
            this.WCCUploaded = true
        };
        reader.readAsDataURL(res.target.files[0]);
    }

    uploadFirstAidDocument(res) {
        console.log('res 1 ', res);
        var reader = new FileReader();
        reader.onload = (e: FileReaderEvent) => {
            console.log(e);
            this.firstAidFiles = { doc: res.target.files[0], id: "", name: res.target.files[0].name, expiry: { jsdate: new Date() }, fileId: e.target.result, isContract: false, isUploaded: false }
            this.firstAidUploaded = true
        };
        reader.readAsDataURL(res.target.files[0]);
    }

    deleteFirstAidFile() {
        this.firstAidFiles = null
        this.firstAidUploaded = false
    }

    deleteWCCFile() {
        this.WCCFiles = null
        this.WCCUploaded = false
    }

    deleteContarctfile(i, file) {

        if (file.isContract) {
            this.contractFiles.splice(i, 1);
            if (this.contractFiles.filter((file) => { return file.isContract }).length == 0) {
                this.contractUploaded = false
            }
        }
    }

    uploadFile(file) {
        return new Promise((resolve, reject) => {
            try {
                this.CalenderService.saveFileUser(file).subscribe(
                    data => {
                        resolve(data.fileKey);
                        console.log("File uploaded");
                    }, err => {
                        reject(JSON.parse(err._body));
                        this.ErrorshowService.Showerror(JSON.parse(err._body));
                    }
                )
            }
            catch (e) {
                console.log("File upload error " + e);
            }
        });

    }

    updateContact(res) {
        if (res.uIndx == 'new') {
            this.addContact(res)
        }
        else {
            this.editContact(res)
        }
    }

    editContact(contact) {
        var req = {
            "userId": this.staffDetail._id,
            "contactId": contact._id,
            "name": contact.name,
            "email": contact.email,
            "phone": contact.phone,
            "isPrimary": contact.isPrimary,
            "typeOfContact": contact.typeOfContact
        }
        this.logAmplitudeEvent('ADMIN_STAFF_CONTACT_EDIT');
        this.AthleteService.editContact(req).subscribe(
            data => {
                setTimeout(() => {
                    this.getStaffData(this.param.athleteId, false)
                }, 1000)
            }, err => {
                this.ErrorshowService.showRespMesg(JSON.parse(err._body))
            }
        )
    }

    addContact(contact) {
        var req = {
            "userId": this.staffDetail._id,
            "parentsContact": [],
            "emergencyContacts": []
        }
        if (contact.typeOfContact.toUpperCase() == 'PARENT'.toUpperCase()) {
            req.parentsContact.push(contact);
        } else {
            req.emergencyContacts.push(contact);
        }
        this.logAmplitudeEvent('ADMIN_STAFF_CONTACT_ADD');
        this.AthleteService.addContact(req).subscribe(
            data => {
                setTimeout(() => {
                    this.getStaffData(this.param.athleteId, false)
                }, 1000)
            }, err => {
                this.ErrorshowService.showRespMesg(JSON.parse(err._body))
            }
        )
    }

    deleteContact(contact) {

        let canDelete = false

        if ((contact.typeOfContact === "PARENT" && this.getParentContactCount() > 1) || (contact.typeOfContact === "EMERGENCY" && this.getEmergencyContactCount() > 1)) {
            canDelete = true
        }

        if (!canDelete) {
            this.ErrorshowService.showInformation("Error", `Cannot delete contact, The user must contain atleast 1 ${contact.typeOfContact.toLowerCase()} contact`)
        }
        else {

            var req = {
                "userId": this.staffDetail._id,
                "contactId": contact._id
            }
            console.log("Delete Called")

            this.logAmplitudeEvent('ADMIN_STAFF_CONTACT_DELETE');
            this.AthleteService.deleteContact(req).subscribe(
                data => {
                    setTimeout(() => {
                        this.getStaffData(this.param.athleteId, false)
                    }, 1000)
                }, err => {
                    this.ErrorshowService.showRespMesg(JSON.parse(err._body))
                }
            )
        }
    }

    getParentContactCount() {
        return this.staffDetail.contacts.filter((contact) => {
            return contact.typeOfContact === "PARENT"
        }).length
    }

    getEmergencyContactCount() {
        return this.staffDetail.contacts.filter((contact) => {
            return contact.typeOfContact === "EMERGENCY"
        }).length
    }

    addNewFamily2(res) {
        var afterDelete = JSON.parse(JSON.stringify(this.rows));
        console.log('afterDelete', afterDelete);
        afterDelete.push(res);
        this.totalCount = afterDelete.length;
        this.rows = [];
        for (let i = 0; i < afterDelete.length; i++) {
            afterDelete[i]['setindex'] = i + 1;
            this.rows.push(afterDelete[i]);
        }

    }

    async addNewClass(res) {

        if (!this.staffDetail.isRegisterd) {
            this.staffDetail.prefClasses = res.selectedClasses
            this.findClassesToDeleteAndAdd()
        }
        else {
            let filteredClass = res.selectedClasses.filter(class_ => this.rows.findIndex(row => row._id == class_._id) == -1);
            this.totalCount = this.rows.length;
            this.drawAgain = false;
            let coachObj = {
                "eventId": "",
                "coachIdsToAdd": [],
                "coachToRemove": []
            }
            var promises = [];
            for (const _class of filteredClass) {
                coachObj.eventId = _class._id;
                coachObj.coachIdsToAdd = [this.staffDetail._id];
                coachObj.coachToRemove = [];
                promises.push(this.addOrRemoveCoachfromClass(coachObj));
            }
            for (const _class of res.removedClasses) {
                coachObj.eventId = _class._id;
                coachObj.coachIdsToAdd = [];
                coachObj.coachToRemove = [this.staffDetail._id];
                promises.push(this.addOrRemoveCoachfromClass(coachObj));
            }
            await Promise.all(promises);
            this.ErrorshowService.showRespMesg({ statusMessage: "Please allow a few seconds for this to update" });
        }
        var init = {
            offset: 0
        };
        this.getMoreRecords(init)
        console.log("Added to class(es)");
    }

    async deleteCoachFromEvent(event) {
        if (!this.staffDetail.isRegisterd) {
            this.staffDetail.prefClasses = this.staffDetail.prefClasses.filter(_class => _class._id !== event._id)
            this.findClassesToDeleteAndAdd()
        }
        else {
            this.drawAgain = false;
            let coachObj = {
                "eventId": event._id,
                "coachIdsToAdd": [],
                "coachToRemove": [this.staffDetail._id]
            }
            await this.addOrRemoveCoachfromClass(coachObj)
        }
        var init = {
            offset: 0
        };
        this.getMoreRecords(init)
        console.log("Deleted from class");
    }

    addOrRemoveCoachfromClass(athletObj) {
        return new Promise((resolve, reject) => {
            try {
                this.logAmplitudeEvent('ADMIN_STAFF_CLASS_UPDATE');
                this.CalenderService.updateCoach(athletObj).subscribe(
                    data => {
                        resolve();
                        console.log("Athletes Updated");
                    }, error => {
                        resolve(JSON.parse(error._body));
                        this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                    }
                )
            }
            catch (e) {
                console.log("Athlete update error " + e);
            }
        });
    }

    async addNewTeam(res) {

        if (!this.staffDetail.isRegisterd) {
            this.staffDetail.prefTeams = res.selectedTeams
            this.findTeamsToDeleteAndAdd()
        }
        else {
            //previously selected teams should not be sent to serve
            let filteredTeams = res.selectedTeams.filter(sEachTeam => this.rows.findIndex(row => row._id == sEachTeam._id) == -1)
            this.totalCount = res.selectedTeams.length;
            this.rows = [];
            this.alreadySelectedTeam = this.rows;
            this.drawAgain = false;

            var promises = [];

            //add coach to newly selected teams
            for (const team of filteredTeams) {
                let reqObj = {
                    "teamId": team._id,
                    "coachesIds": [
                        this.staffDetail._id
                    ],
                    "teamName": team.name
                }
                promises.push(this.addStaffToTeams(reqObj));
            }

            //remove coach from disselected teams
            for (const team of res.removedTeams) {
                let reqObj = {
                    "teamId": team._id,
                    "coachesIds": [
                        this.staffDetail._id
                    ],
                    "teamName": team.name
                }
                promises.push(this.deleteStaffFromTeams(reqObj));
            }
            await Promise.all(promises);
        }
        var init = {
            offset: 0
        };
        this.getMoreRecords(init)
    }

    async addOrRemoveCoachFromTeamsOrClassesAfterApproval(responseData) {
        var promises = [];

        for (const team of this.teamsToAdd) {
            let reqObj = {
                "teamId": team._id,
                "coachesIds": [
                    this.staffDetail._id
                ],
                "teamName": team.name
            }
            promises.push(this.addStaffToTeams(reqObj));
        }

        for (const team of this.teamsToDelete) {
            let reqObj = {
                "teamId": team._id,
                "coachesIds": [
                    this.staffDetail._id
                ]
            }
            promises.push(this.deleteStaffFromTeams(reqObj));
        }

        let athleteObj = {
            "eventId": "",
            "coachIdsToAdd": [],
            "coachToRemove": [this.staffDetail._id]
        }
        for (const _class of this.classesToAdd) {
            athleteObj.eventId = _class._id;
            athleteObj.coachIdsToAdd = [this.staffDetail._id];
            athleteObj.coachToRemove = [];
            promises.push(this.addOrRemoveCoachfromClass(athleteObj));
        }

        for (const _class of this.classesToDelete) {
            athleteObj.eventId = _class._id;
            athleteObj.coachIdsToAdd = [];
            athleteObj.coachToRemove = [this.staffDetail._id];
            promises.push(this.addOrRemoveCoachfromClass(athleteObj));
        }

        await Promise.all(promises);
        this.listLoader = false;
        this.ErrorshowService.showRespMesg(responseData);
        this.backFun();
    }

    //add staff to selected teams
    addStaffToTeams(reqObj) {
        return new Promise((resolve, reject) => {
            try {
                this.logAmplitudeEvent('ADMIN_STAFF_ADD_TO_TEAM');
                this.staffService.addStaffToTeam(reqObj).subscribe(res => {
                    resolve();
                    console.log("Coach added to team");
                }, err => {
                    resolve(JSON.parse(err._body));
                    var errorBody = JSON.parse(err._body);
                    var errorMessage = (errorBody.error && errorBody.error.message) ? errorBody.error.message : errorBody.statusMessage;
                    if (errorMessage.includes("maximum number of coaches reached for this team")) {
                        if (errorBody.error) {
                            errorBody.error.message = "Maximum number of coaches reached for the team  \"" + reqObj.teamName + "\". Cannot add this user to the team."
                        }
                    }
                    this.ErrorshowService.showRespMesg(errorBody);
                })
            }
            catch (e) {
                console.log("Coach update error " + e);
            }
        });
    }

    //delete athlete from  selected teams
    deleteStaffFromTeams(reqObj) {
        return new Promise((resolve, reject) => {
            try {
                this.logAmplitudeEvent('ADMIN_STAFF_DELETE_FROM_TEAM');
                this.staffService.deleteStaffFromTeam(reqObj).subscribe(res => {
                    resolve();
                    console.log("Coach removed to team");
                }, err => {
                    resolve(JSON.parse(err._body));
                    this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                })
            }
            catch (e) {
                console.log("Coach update error " + e);
            }
        });
    }

    findTeamsToDeleteAndAdd() {

        // Delete teams that are preferred by athlete but deleted by admin
        this.teamsToDelete = this.staffDetail.prefTeamsCopy.filter((team) => {
            return !(this.staffDetail.prefTeams.map(team => team._id).includes(team._id))
        })
        console.log("Teams to delete : ", this.teamsToDelete)

        // Add teams that are not preferred by athlete but added by admin
        this.teamsToAdd = this.staffDetail.prefTeams.filter((team) => {
            return !(this.staffDetail.prefTeamsCopy.map(team => team._id).includes(team._id))
        })
        console.log("Teams to Add : ", this.teamsToAdd)
    }

    findClassesToDeleteAndAdd() {
        // Delete class that are preferred by athlete but deleted by admin
        this.classesToDelete = this.staffDetail.prefClassesCopy.filter((_class) => {
            return !(this.staffDetail.prefClasses.map(_class => _class._id).includes(_class._id))
        })
        console.log("Classes to delete : ", this.classesToDelete)

        // Add classes that are not preferred by athlete but added by admin
        this.classesToAdd = this.staffDetail.prefClasses.filter((_class) => {
            return !(this.staffDetail.prefClassesCopy.map(_class => _class._id).includes(_class._id))
        })
        console.log("Classes to Add : ", this.classesToAdd)
    }

    async deleteStaffFromTeam(teamToRemove) {

        if (!this.staffDetail.isRegisterd) {
            this.staffDetail.prefTeams = this.staffDetail.prefTeams.filter(team => team._id !== teamToRemove._id)
            this.findTeamsToDeleteAndAdd()
        }
        else {
            this.drawAgain = false;
            let reqObj = {
                "teamId": teamToRemove._id,
                "coachesIds": [
                    this.staffDetail._id
                ]
            }
            await this.deleteStaffFromTeams(reqObj);
        }
        var init = {
            offset: 0
        };
        this.getMoreRecords(init)
    }

    refresh() {
        var init = {
            offset: 0
        };
        setTimeout(() => {
            this.getMoreRecords(init);
        }, 2000);
    }

    resetPass() {

        let requestObject = {
            "email": this.staffDetail.email
        }
        this.loginService.forgotPassword(requestObject).subscribe(
            data => {
                if (data.statusCode == '200') {
                    this.snackBar.open('Password has been successfully sent to the registered Email ID', '', {
                        duration: 3000,
                        extraClasses: ['blue-snackbar']
                    });
                }
            },
            err => {
                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            },
        );
    }


    backFun() {
        /*console.log('/////');
        this.router.navigate(['/Staff']);*/
        this._location.back();
    }

    goToAthleteProfile() {
        var url = '/atheleteDetail/' + this.staffDetail._id + '/approved';
        this.router.navigate([url]);
    }


    setDynamicClass(prm) {
        return prm;
    }

    ngAfterViewInit() {
        $('material-datepicker .datepicker').append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-5"></span>');
    }
    dateFilter(datePosition: string): void {
        console.log(datePosition);
    }
    onChangeValue(): void {
        console.log("Fired");
    }

    //on filter changes in bottom menu
    onFilterSelect(e): void {
        this.selectedFilter = e;
        var init = {
            offset: 0
        };
        this.getMoreRecords(init);
    }

    onFilterSelect2(e): void {
        this.selectedFilter2 = e;
        var init = {
            offset: 0
        };
        this.getMoreRecords(init);
    }

    viewMore(data) {
        //console.log(obj);
        //this.setValueDialogue = {};
        //this.setValueDialogue = obj;
        console.log(this.absenceReqModel);
        this.absenceReqModel.openExportModel('coah', data);
        this.absenceReqModel.emitfun.subscribe(event => this.refresh());
    }

    onDateChanged(event) {
        console.log('event', event);

    }
    onHistoryTypeSelect(e) {
        console.log(e)
        console.log(this.columnList)
        this.columnList = this.historyColumns[e]
        console.log("history--->" + e)
        console.log(this.columnList)
        // membershipHistory: "membershipHistory",
        //     teamHistory: "teamHistory",
        //         eventHistory: "eventHistory"
        if (e == "membershipHistory") {
            this.mainType = "USERS"
            this.getHistory(this.mainType)
        }
        else if (e == "teamHistory") {
            this.mainType = "TEAM"
            this.getHistory(this.mainType)
        }
        else {
            this.mainType = "CALENDER"
            this.getHistory(this.mainType)
        }
    }

    getHistory(mainType) {
        this.loading = true;
        this.drawAgain = false;
        this.tabsDisabled = true;
        mainType = (mainType == "") ? "USERS" : mainType
        let requestObject = {
            "searchKey": "",
            "filters": {
                "type": "VALUE",
                "valueFilters": [
                    {
                        "key": "mainType",
                        "value": mainType
                    },
                    {
                        "key": "user._id",
                        "value": this.staffDetail._id
                    }
                ],
                "rangeFilter": [
                    // {
                    // "key": "createdAt",
                    // "value": {
                    //     "from": "string",
                    //     "to": "string"
                    // }
                    // }
                ]
            },
            "sort": [

            ],
            "pagination": {
                "page": 0,
                "limit": 10
            }
        }
        if (mainType == "TEAM" || mainType == "CALENDER") {
            requestObject.filters.valueFilters.push({
                "key": "subType",
                "value": "USER_ADD"
            })
        }

        this.staffService.getHistoryList(requestObject).subscribe(
            res => {
                this.historyData = res.result.data;
                var rows = [];
                this.totalCount = res.result.data.length;
                var data: any;
                res.result.data.forEach(historyData => {
                    if (mainType == "TEAM") {
                        data = {}
                        data['createdAt'] = historyData.createdAt
                        data['name'] = historyData.team[0].name;
                        data['season'] = moment(historyData.season[0].startDate).format("DD MMM YYYY") + " - " + moment(historyData.season[0].endDate).format("DD MMM YYYY");
                        // console.log("data", data);
                        rows.push(data);
                    } else if (mainType == "USERS") {
                        data = {};

                        // console.log("--->", historyData.miscellaneous.oldScope);
                        if (historyData.miscellaneous.newScope) {
                            let uniqueScope = historyData.miscellaneous.newScope.filter((o) => historyData.miscellaneous.oldScope.indexOf(o) === -1);
                            // console.log(uniqueScope);
                            uniqueScope = uniqueScope[0].toLowerCase()
                            if (uniqueScope == "athlet") {
                                data['Action'] = historyMsg.user[historyData.subType] + " " + uniqueScope + "e";
                            }
                            else {
                                data['Action'] = historyMsg.user[historyData.subType] + " " + uniqueScope;

                            }
                        }
                        else {
                            data['Action'] = historyMsg.user[historyData.subType];
                        }
                        data['createdAt'] = historyData.createdAt;
                        data['season'] = moment(historyData.season[0].startDate).format("DD MMM YYYY") + " - " + moment(historyData.season[0].endDate).format("DD MMM YYYY");
                        // console.log("data", data);
                        rows.push(data);
                    }
                    else if (mainType == "CALENDER") {
                        data = {};
                        if (historyData.event[0] && historyData.event[0].hasOwnProperty('tittle') && !_.isEmpty(historyData.event)) {
                            data['name'] = historyData.event[0].tittle;
                        }

                        // console.log("-->", historyData.event[0].tittle)
                        data['createdAt'] = historyData.createdAt;
                        data['season'] = moment(historyData.season[0].startDate).format("DD MMM YYYY") + " - " + moment(historyData.season[0].endDate).format("DD MMM YYYY");
                        // console.log("data", data);
                        rows.push(data);
                    }

                })
                let i = 1
                rows = rows.map((row) => {
                    row['setindex'] = i
                    i++
                    return row
                });

                this.rows = rows
                this.drawAgain = true;
                this.tabsDisabled = false;
                this.loading = false;
            },
            err => {

                console.log('Error Getting history', err);
            });
    }
    onRowLimitChange(value) {
        console.log("Limit changed")
        this.currentRowLimit = +value
        if (this.selectedTabIndx == 8) {
            this.getHistory(this.mainType);
        }
        else {
            this.staffDetailTabChange();
        }
    }
    getInActiveStaffData(id, showLoader = true) {
        console.log("(getInActiveStaffData)");

        if (showLoader) {
            this.listLoader = true;
        }

        let reqObj = {
            "sort": [
                "+firstName"
            ],
            "pagination": {
                "page": 0,
                "limit": 50,
                "index": 0
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": []
            }
        };
        reqObj.filters.valueFilters.push({
            "key": "_id",
            "value": id
        });
        this.SettingService.getHistoryList(reqObj).subscribe(res => {
            if (res && res.result && res.result.data && res.result.data[0]) {
                this.listLoader = false
                console.log("response == >", res.result.data[0]);

                this.getInactiveStaffDetail(res.result.data[0]);
            }
        }, err => {
            console.log("====", JSON.parse(err._body));

            this.listLoader = false
            this.ErrorshowService.showRespMesg(JSON.parse(err._body))
        })

    }
    getInactiveStaffDetail(staffDet) {
        console.log("(getInactiveStaffDetail)");

        // let staffDet = JSON.parse(localStorage.getItem('currentData'));
        // console.log('staffDet', staffDet, this.param);

        this.staffDetail = {
            "_id": staffDet.user[0]._id,
            "firstName": staffDet.user[0].firstName,
            "lastName": staffDet.user[0].lastName,
            "gender": staffDet.user[0].gender,
            "isRegisterd": staffDet.user[0].isRegisterd,
            "isAlsoAnAthlete": staffDet.user[0].scopes.includes('ATHLET'),
            "isAReceptionist": staffDet.user[0].scopes.includes('STAFF'),
            "userStatus": "active",
            "contact": staffDet.user[0].contact,
            "dob": staffDet.user[0].dob,
            "age": Math.floor(staffDet.user[0].age),
            "email": staffDet.user[0].email,
            "USASFno": staffDet.user[0].USASFno,
            "USASFExpDate": staffDet.user[0].USASFExpDate,
            "addressLine1": staffDet.user[0].addressLine1,
            "addressLine2": staffDet.user[0].addressLine2,
            "subUrbn": staffDet.user[0].subUrbn,
            "state": staffDet.user[0].addressLine1,
            "postalCode": staffDet.user[0].postalCode,
            "prefLocationId": staffDet.user[0].prefLocationId,
            "profilePicId": staffDet.user[0].profilePicId,
            "signatureId": staffDet.user[0].signatureId,
            "illness": staffDet.user[0].illness ? staffDet.user[0].illness.illness : "",
            "injuries": staffDet.user[0].injuries,
            "isDeactivaeReq": false,
            "deactivateReason": staffDet.user[0].deactivationReason,
            "isVerified": staffDet.user[0].isRegisterd,
            "WCCImageIds": staffDet.user[0].WCCImageIds,
            "WCCExpDate": staffDet.user[0].WCCExpDate,
            "WCCId": staffDet.user[0].WCCId,
            "FirstAidImageIds": staffDet.user[0].FirstAidImageIds,
            "FirstAidExpDate": staffDet.user[0].FirstAidExpDate,
            "FirstAidId": staffDet.user[0].FirstAidId,
            "prefTeams": staffDet.user[0].prefTeamIds,
            "prefTeamsCopy": staffDet.user[0].prefTeamIds,
            "prefClasses": staffDet.user[0].prefClassIds,
            "prefClassesCopy": staffDet.user[0].prefClassIds,
            "levelBuilding": staffDet.user[0].prefUSAFLevelBuildingSkills,
            "levelTumbling": staffDet.user[0].prefUSAFLevelTumbling,
            "adminNotes": staffDet.user[0].adminNotes,
            "contractFile": staffDet.user[0].coachCotract,
            "isActive": staffDet.user[0].isActive
        };
        this.staffSeason = staffDet.currentSeason;
        this.filterForAddingEvents = {
            "searchKey": "",
            "sort": [
                "+tittle"
            ],
            "pagination": {
                "page": 0,
                "limit": 0
            },
            "filters": {
                "type": "BOTH",
                "valueFilters": [
                    {
                        "key": "isActive",
                        "value": true
                    },
                    {
                        "key": "season",
                        "value": this.staffSeason
                    }

                ],
                "rangeFilter": []
            }
        };

        this.staffDetail.prefLocationId.forEach(location => {
            this.filterForAddingEvents.filters.valueFilters.push({
                "key": "locations._id",
                "value": location._id
            })
        });


        console.log("===========================")
        console.log(staffDet)
        console.log(this.staffDetail)
        console.log("===========================")
        if (this.staffDetail.isAReceptionist) {
            this.headerLabel = "Receptionist"
            this.coachOrRecp = "receptionist"
        }
        setTimeout(() => {
            this.onTextAreaChange('adminNotes', staffDet.user[0].adminNotes);
        }, 500);

        this.buildingSkillLevels = [
            { level: '1', value: '1', active: false }, { level: '2', value: '2', active: false }, { level: '3', value: '3', active: false },
            { level: '4', value: '4', active: false }, { level: '5', value: '5', active: false }
        ];

        this.buildingSkillLevels = this.buildingSkillLevels.map(level => {
            level.active = this.checkLevelBuilding(level.value)
            return level
        })

        this.tumblingLevels = [
            { level: '1', value: '1', active: false }, { level: '2', value: '2', active: false }, { level: '3', value: '3', active: false },
            { level: '4', value: '4', active: false }, { level: '5', value: '5', active: false }
        ];

        this.tumblingLevels = this.tumblingLevels.map(level => {
            level.active = this.checkLevelTumbling(level.value)
            return level
        })

        console.log('this.staffDetail', this.staffDetail.WCCImageIds);
        staffDet.parentsContact = staffDet.user[0].parentsContact ? staffDet.user[0].parentsContact : [];
        staffDet.emergencyContact = staffDet.user[0].emergencyContact ? staffDet.user[0].emergencyContact : [];
        this.staffDetail.contacts = staffDet.parentsContact.concat(staffDet.emergencyContact),

            staffDet.WCCImageIds = staffDet.WCCImageIds ? staffDet.WCCImageIds : [];
        staffDet.FirstAidImageIds = staffDet.FirstAidImageIds ? staffDet.FirstAidImageIds : [];

        if (this.param.status == 'deReq') {
            this.staffDetail.isDeactivaeReq = true;
        }

        this.dte_dob = { jsdate: new Date(this.staffDetail.dob) };
        this.calculateAge()
        this.usasf_exp = { jsdate: new Date(this.staffDetail.USASFExpDate) }
        this.WCCExpDate = { jsdate: new Date(this.staffDetail.WCCExpDate) }
        this.FirstAidExpDate = { jsdate: new Date(this.staffDetail.FirstAidExpDate) }
        this.contractFiles = []
        this.WCCFiles = null
        this.firstAidFiles = null
        if (staffDet.WCCImageIds.length > 0) {
            this.WCCUploaded = true
            this.WCCFiles = { name: "WCC Document", id: staffDet.WCCId, expiry: this.WCCExpDate, fileId: this.getImageUrl(staffDet.WCCImageIds[0]), isContract: false, isUploaded: true }
        }
        if (staffDet.FirstAidImageIds.length > 0) {
            this.firstAidUploaded = true
            this.firstAidFiles = { name: "First Aid Document", id: staffDet.FirstAidId, expiry: this.FirstAidExpDate, fileId: this.getImageUrl(staffDet.FirstAidImageIds[0]), isContract: false, isUploaded: true }
        }


        if (this.staffDetail.contractFile) {
            console.log(this.staffDetail.contractFile.docId)
            this.staffDetail.contractFile.docId.forEach(doc => {
                console.log("Document IDs " + doc)
                this.contractUploaded = true
                var expDate = { jsdate: new Date(this.staffDetail.contractFile.expDate) }
                this.contractFiles.push({ name: "Contract Document", expiry: expDate, fileId: this.getImageUrl(doc), fileKey: doc, isContract: true, isUploaded: true })
            });
        }
        this.listLoader = false
        this.staffDetailTabChange();
    }
}

