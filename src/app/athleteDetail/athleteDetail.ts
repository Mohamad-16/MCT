import { Component, ViewChild, group, Input } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { MapService } from '../services/errMapServices/errMapService';
import { MESSAGES } from "../services/messages/messages.services";
import { historyMsg } from "../services/history.service";
import { REGEX } from "../services/regx.service";
import { AbsenceReqModel, ApprovRejComponent } from "../shared/dialouges/adsence_approvNreject/approvRejectDialouge";
import { CasualClassBookingModel, CasualClassBookingComponent } from "../shared/dialouges/casualClassBooking/casualClassBookingDialogue";
import { NewFamilyModel, NewFamilyModelDialoueComponet } from "../shared/newFamily/newFamilyDialouge";
import { MdSnackBar, CdkMonitorFocus } from '@angular/material';
import { Location } from '@angular/common';
import { FileServices } from '../services/file.service';
import * as $ from 'jquery';
import { SettingService } from '../services/settingService';
import { ErrorshowService } from '../services/error_show.service';
import { ToastsManager } from 'ng2-toastr';
import { environment } from '../../environments/environment';
import { TranslateModule } from 'ng2-translate';
import { AthleteService } from '../services/athleteService';
import { CalenderService } from '../services/calenderService';
import * as _ from 'underscore';
import * as moment from 'moment';
import { loginService } from '../services/login.service';
import { INgxMyDpOptions } from 'ngx-mydatepicker';
import { Lightbox, LightboxConfig, LightboxEvent, LIGHTBOX_EVENT, IEvent, IAlbum } from 'angular2-lightbox';
import { ConfirmBackModel } from 'app/shared/dialouges/newEventConfirmBack/confirmBackDialogue';
import { _switch } from 'rxjs/operator/switch';
import { getImageUrl } from "../shared/utilities/utils";
@Component({
    selector: 'atheleteDetail',
    templateUrl: './athleteDetail.html',
    styleUrls: ['./athleteDetail.scss']
})

export class AthleteDetailComponent {
    @Input() pattern: RegExp;
    rootUrl: string = environment.apiHost;
    imgKeyValue: any;
    errorMap: any;
    selectedTabIndx: number = 0;
    columnList: any;
    totalCount: number = 0;
    filterQuery: any;
    metaJsonfile: any;
    metaColumnList: any;
    historyColumns: any;
    dte_dob: any;
    count = 0;
    rows = [];
    drawAgain: boolean = false;
    param: any;
    sub: any;
    setValToDialogue: any = {};
    ansRadio_1: string;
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
    tabListArr: any = ['Family Unit', 'Teams', 'Classes', 'Attendance', 'Upcoming Events', 'Absence Requests', 'Injury Report', 'Casual Classes', 'History'];
    tabsDisabledForPendingAthlete: any = ['Family Unit', 'Attendance', 'Absence Requests', 'Injury Report', 'Casual Classes', 'History'];
    tabDisabledForInactiveUser: any = ['Family Unit', 'Teams', 'Classes', 'Upcoming Events'];
    athleteDetail: any;
    scopeChangeRequestDetail: any

    toEnableEditLink: any = [0, 4, 5, 6];
    currentRowLimit = 100
    expanded: any = {};
    back: boolean = false;
    formData: any;
    loading: boolean = false;
    alreadySelectedTeam: any = [];
    alreadySelectedClass: any = [];
    selectedFilter: any = "false";
    selectedFilter2: any = "false";

    historyTypes = {
        membershipHistory: "membershipHistory",
        teamHistory: "teamHistory",
        eventHistory: "eventHistory"
    }

    selectedHistoryType: String = this.historyTypes.membershipHistory

    @ViewChild('myTable') table: any;
    listLoader: boolean = false;
    tabsDisabled: boolean = false;
    currentUserTeams = []
    @ViewChild(AbsenceReqModel) absenceReqModel: AbsenceReqModel;
    @ViewChild(NewFamilyModel) newFamilyModel: NewFamilyModel;
    @ViewChild(CasualClassBookingModel) casualClassBookingModel: CasualClassBookingModel;
    dateFilterApplied: boolean;
    fromDate: any;
    toDate: any;
    startingDate: string;
    mainType: string
    filterForAddingClass = {
        "searchKey": "",
        // "sort": [

        // ],
        "pagination": {
            "page": 0,
            "limit": 50
        },
        "filters": {
            "type": "BOTH",
            "valueFilters": [
                {
                    "key": "isStaffOnly",
                    "value": false
                },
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
    atheleteSeason: any;
    atheleteLocation: any = [];
    filterForAddingEvents: any;
    paramStatus: any;
    @ViewChild("ageChangeConfirm") ageChangeConfirmModel: ConfirmBackModel;
    @ViewChild("saveConfirm") saveConfirmModel: ConfirmBackModel;
    @ViewChild("savePreApprovalConfirm") savePreApprovalConfirm: ConfirmBackModel;
    values: any;
    historyData: any;
    tableOffset: number;
    isInactive: boolean = false;
    newArray: any = [];
    contactsArray: any;
    getImageUrl = getImageUrl
    seasonList: any = []
    selectedSeasonIdInAttendance: string = null


    constructor(private _lighboxConfig: LightboxConfig, private _lightbox: Lightbox, public loginService: loginService, private CalenderService: CalenderService, public FileServices: FileServices, public toastr: ToastsManager, public ErrorshowService: ErrorshowService, private SettingService: SettingService, private router: Router, private route: ActivatedRoute, public snackBar: MdSnackBar, private _location: Location, private AthleteService: AthleteService) {
        //window.scrollTo(0,0);
        this.route.params.subscribe(params => { this.param = params.id; this.paramStatus = params.status });

        $("html, body").animate({
            scrollTop: 0
        }, 600);
        this.errorMap = new MapService();
        _lighboxConfig.disableScrolling = true
        _lighboxConfig.centerVertically = true
        _lighboxConfig.fadeDuration = 0.5;
        _lighboxConfig.resizeDuration = 0.2



    }

    ngOnInit() {

        if (this.paramStatus == "inactive") {
            //console.log("ngOnint - >this.paramStatus", this.paramStatus);

            this.isInactive = true;
            this.selectedTabIndx = 8;

        }
        //console.log("Location", this._location["_platformStrategy"]._platformLocation._location.pathname)
        $('.mat-list-item').removeClass('open');  // remoce active class
        $('.athelete_state').addClass('open');  // set active route class

        this.metaJsonfile = [
            '',
            'getTeamList',
            'getCalenderList',
            'getAttendanceList',
            'getCalenderList',
            'getAthletList',
            'getInjuryReport',
            'getCasualClassBookingList'
        ];

        this.athleteDetail = {};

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
                    label: 'Date added to event',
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
        this.metaColumnList = [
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
                mycolumn: [
                    {
                        label: '#',
                        key: 'setindex',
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
                    },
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
                    // {
                    //     label: 'ID',
                    //     key:'_id',
                    //     width : 50
                    // }
                    // ,
                    {
                        label: 'Event Name',
                        key: 'tittle'
                    },
                    // {
                    //     label: 'Team Name',
                    //     key:'teamName'
                    // },
                    // {
                    //     label: 'Type',
                    //     key:'type'
                    // },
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
                        width: 5,
                        dynamicClass: 'width60px'
                    },
                    // {
                    //     label: 'ID',
                    //     key:'_id',
                    //     width : 30
                    // },
                    // {
                    //     label: 'Date',
                    //     key: 'date'
                    // },
                    {
                        label: 'Event Name',
                        key: 'tittle',
                        width: 200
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
                    // {
                    //     label: 'ID',
                    //     key:'_id',
                    //     width : 30
                    // },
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
                    // {
                    //     label: 'Notes',
                    //     key:'notes'
                    // },
                    // {
                    //     label: 'Coach Remark',
                    //     key:'coachRemark'
                    // },
                    // {
                    //     label: 'Status',
                    //     key:'status',
                    //     width : 30
                    // },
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
                    // {
                    //     label: 'ID',
                    //     key:'id',
                    //     width : 30
                    // }, 
                    {
                        label: 'Injury Date',
                        key: 'date'
                    },
                    {
                        label: 'Submitted By',
                        key: 'createdBy'
                    },
                    {
                        label: 'Created At',
                        key: 'createdAt'
                    },
                    {
                        label: '',
                        key: 'viewReport'
                    }
                ]
            },
            {
                mycolumn: [
                    {
                        key: "checkbox",
                        width: 30,
                        dynamicClass: 'width60px'
                    },
                    {
                        label: '#',
                        key: 'setindex',
                        width: 30,
                        dynamicClass: 'width60px'
                    },
                    {
                        label: 'Class Name',
                        key: 'className'
                    },
                    {
                        label: 'Class Type',
                        key: 'classType'
                    },
                    {
                        label: 'Date',
                        key: 'classDate'
                    },
                    {
                        label: 'Attendance Status',
                        key: 'attendance'
                    },
                    {
                        label: '',
                        key: 'action'
                    }
                ]
            },
            {
                mycolumn: this.historyColumns.membershipHistory
            }
        ];
        this.route.params.subscribe(params =>
            this.param = params);
        this.getInitialData();
        this.getSeasonList()
        this.getEventTypes()
        this.logAmplitudeEvent('ADMIN_ATHLET_DETAIL_VISIT');

    }

    //to get list of season for the tenant
    getSeasonList(){
        let filters = {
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
        this.SettingService.getSeasonDatesList(filters).subscribe(res => {
            if (res && res['result'] && res['result']['data']) {
                this.seasonList = res['result']['data']
                this.selectedSeasonIdInAttendance = localStorage.getItem('selectedSeasonId')
            }
        })
    }

    getEventTypes() {
        this.SettingService.getCalenderSetting().subscribe(
            data => {
                //console.log('calender list category', data.result);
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
            console.log("preregister ");
            this.getPreApprovalReqData(this.param.preApprovalReqId);
        } else if (this.paramStatus == "inactive") {
            //console.log("inactive athelee ");

            this.getInActiveAthletData(this.param.athleteId);
        }
        else {
            this.getAthletData(this.param.athleteId);
        }
    }

    getAthletData(id, showLoader = true): void {

        if (showLoader) {
            this.listLoader = true;
        }

        let reqObj = {
            "sort": [
                "+firstName"
            ],
            "pagination": {
                "page": 0,
                "limit": 1,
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
                this.getAtheleteDetail(res.result.data[0]);
            }
        }, err => {
            //console.log("====", JSON.parse(err._body));

            this.listLoader = false
            this.ErrorshowService.showRespMesg(JSON.parse(err._body))
        })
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
        this.SettingService.getPreApprovalList(reqObj).subscribe(res => {
            if (res && res.result && res.result.data && res.result.data[0]) {
                const target = res.result.data[0].user[0];
                const source = res.result.data[0];
                const returnedTarget = Object.assign(target, source);
                returnedTarget.isRegisterd = returnedTarget.isApproved;
                returnedTarget.isPreApprovalReq = true;
                this.getAtheleteDetail(returnedTarget);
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
            // "sort": [],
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
        this.SettingService.getScopeChangeRequests(reqObj).subscribe(res => {
            if (res && res.result && res.result.data && res.result.data[0]) {
                this.getAtheleteDetail(res.result.data[0].user[0]);
                this.scopeChangeRequestDetail = res.result.data[0]
                this.setupUIForScopeChangeRequest()
            }
        }, err => {


            this.listLoader = false
            this.ErrorshowService.showRespMesg(JSON.parse(err._body))
        })
    }

    setupUIForScopeChangeRequest() {
        if (!this.scopeChangeRequestDetail.isApproved && !this.scopeChangeRequestDetail.isRejected) {
            this.athleteDetail.isRegisterd = false
            this.selectedTabIndx = 1;
            this.athleteDetail.prefTeams = this.scopeChangeRequestDetail.prefTeamIds
            this.athleteDetail.prefTeamsCopy = this.scopeChangeRequestDetail.prefTeamIds
            this.athleteDetail.prefClasses = this.scopeChangeRequestDetail.prefClassIds
            this.athleteDetail.prefClassesCopy = this.scopeChangeRequestDetail.prefClassIds
            this.athleteDetail.prefLocationId = this.scopeChangeRequestDetail.prefLocationId
            this.athleteDetailTabChange();
            this.refresh()
        }
        else {
            this.athleteDetail.isRegisterd = this.scopeChangeRequestDetail.isApproved
        }
    }

    getAtheleteDetail(athleteDetail) {

        this.athleteDetail = {
            "createdAt": athleteDetail.createdAt,
            "_id": athleteDetail._id,
            "firstName": athleteDetail.firstName,
            "lastName": athleteDetail.lastName,
            "userName": athleteDetail.username,
            "isAlsoACoach": athleteDetail.scopes.includes("COACH"),
            "gender": athleteDetail.gender,
            "isRegisterd": athleteDetail.isRegisterd,
            "isRejected": athleteDetail.isRejected,
            "profilePicId": athleteDetail.profilePicId,
            "signatureId": athleteDetail.signatureId,
            "userStatus": "active",
            "contact": athleteDetail.contact,
            "dob": athleteDetail.dob,
            "age": Math.floor(athleteDetail.age),
            "email": athleteDetail.email,
            "addressLine1": athleteDetail.addressLine1,
            "addressLine2": athleteDetail.addressLine2,
            "subUrbn": athleteDetail.subUrbn,
            "state": athleteDetail.addressLine1,
            "postalCode": athleteDetail.postalCode,
            "prefLocationId": athleteDetail.prefLocationId,
            "contacts": athleteDetail.parentsContact ? athleteDetail.parentsContact.concat(athleteDetail.emergencyContact) : '',
            "parentsContact": athleteDetail.parentsContact,
            "parents": athleteDetail.parents,
            "prefTeams": athleteDetail.prefTeamIds,
            "prefTeamsCopy": athleteDetail.prefTeamIds,
            "prefClasses": athleteDetail.prefClassIds,
            "prefClassesCopy": athleteDetail.prefClassIds,
            "isDeactivaeReq": false,
            "adminNotes": athleteDetail.adminNotes,
            "quickReason": "Cost",
            "deactivateReason": athleteDetail.deactivationReason,
            "filledAASCFParticipantWaiverForm": athleteDetail.filledAASCFParticipantWaiverForm ? athleteDetail.filledAASCFParticipantWaiverForm : false,
            "filledAthleteMembershipForm": athleteDetail.filledAthleteMembershipForm ? athleteDetail.filledAthleteMembershipForm : false,
            "attendancePolicy": athleteDetail.attendancePolicy ? athleteDetail.attendancePolicy : false,
            "payment": !_.isUndefined(athleteDetail.payment) ? athleteDetail.payment : false,
            "invoice": !_.isUndefined(athleteDetail.invoice) ? athleteDetail.invoice : false,
            "isRegPaid": !_.isUndefined(athleteDetail.isRegPaid) ? athleteDetail.isRegPaid : false,
            "isActive": athleteDetail.isActive,
            "contractFile": athleteDetail.coachCotract,
            "levelBuilding": athleteDetail.prefUSAFLevelBuildingSkills,
            "levelTumbling": athleteDetail.prefUSAFLevelTumbling,
            "WCCImageIds": athleteDetail.WCCImageIds,
            "WCCExpDate": athleteDetail.WCCExpDate,
            "WCCId": athleteDetail.WCCId,
            "FirstAidImageIds": athleteDetail.FirstAidImageIds,
            "FirstAidExpDate": athleteDetail.FirstAidExpDate,
            "FirstAidId": athleteDetail.FirstAidId,
            "USASFno": athleteDetail.USASFno,
            "USASFExpDate": athleteDetail.USASFExpDate,
            "isChild": athleteDetail.isChild,
            "currentSeason": athleteDetail.currentSeason,
            "signupDocuments": athleteDetail.signupDocuments
        };
        if(athleteDetail.isChild){
            this.athleteDetail.accessType = this.getAccessType(athleteDetail)
        }
        if (this.athleteDetail.contacts.length > 0) {
            var newObj = this.athleteDetail.contacts.reduce((acc, item) => {

                if (!acc[item.email]) {
                    acc[item.email] = {
                        _id: [],
                        name: item.name,
                        lastName:item.lastName,
                        email: item.email,
                        phone: item.phone,
                        typeOfContact: [],
                        isPrimary: item.isPrimary

                    };
                }


                acc[item.email]._id.push(item._id);
                if (!acc[item.email].typeOfContact.includes(item.typeOfContact)) {
                    acc[item.email].typeOfContact.push(item.typeOfContact);

                }
                //console.log(acc[item.Email]);
                return acc;
            }, {});
            this.athleteDetail.contacts = []
            for (const key in newObj) {
                newObj[key]["isParentAccount"] = this.checkParent(newObj[key])
                this.athleteDetail.contacts.push(newObj[key]);
            }

        }

        //console.log("---+--+--", this.athleteDetail.isRejected);
        this.atheleteSeason = athleteDetail.currentSeason;
        athleteDetail.prefLocationId.forEach(element => {
            this.atheleteLocation.push(element._id)
        });
        // this.atheleteLocation = this.athleteDetail.prefLocationId
        //console.log("athelete location in athlete detail", this.atheleteLocation);

        //console.log("athleteDetail.season", athleteDetail.currentSeason);

        this.filterForAddingEvents = {
            "searchKey": "",
            "sort": [
                "+tittle"
            ],
            "pagination": {
                "page": 0,
                "limit": 50
            },
            "filters": {
                "type": "BOTH",
                "valueFilters": [
                    {
                        "key": "isStaffOnly",
                        "value": false
                    },
                    {
                        "key": "isActive",
                        "value": true
                    },
                    {
                        "key": "season",
                        "value": this.atheleteSeason
                    },


                ],
                "rangeFilter": []
            }
        };

        this.athleteDetail.prefLocationId.forEach(location => {
            this.filterForAddingEvents.filters.valueFilters.push({
                "key": "locations._id",
                "value": location._id
            })
        });
        if (this.athleteDetail.isRegisterd) {
            var filter = {
                "pagination": {
                    "page": 0,
                    "limit": 50,
                    "index": 0
                },
                "filters": {
                    "type": "BOTH",
                    "valueFilters": [{
                        key: "athleteId._id",
                        value: athleteDetail._id
                    }],
                    "rangeFilter": []
                }
            };

            this.athleteDetail['allergyPics'] = []
            this.SettingService.getAllergiesList(filter).subscribe(
                data => {
                    data.result.data.forEach(allergy => {

                        if (allergy.athleteId[0]._id == athleteDetail._id) {
                            this.athleteDetail['allertReportId'] = allergy._id
                            this.athleteDetail['allergyPics'] = allergy.details.illness ? allergy.details.illness.pics : []
                            this.athleteDetail['allergySummary'] = allergy.details.illness ? allergy.details.illness.summery : ""
                            this.athleteDetail['allergyDescription'] = allergy.details.illness ? allergy.details.illness.desc : ""
                            this.athleteDetail['injurySummary'] = allergy.details.injury ? allergy.details.injury.summery : ""
                            this.athleteDetail['injuryDescription'] = allergy.details.injury ? allergy.details.injury.desc : ""
                        }
                    });
                }
            )

        }
        else {
            if (athleteDetail.illness) {
                this.athleteDetail['allergySummary'] = athleteDetail.illness.illness ? athleteDetail.illness.illness.summery : ""
                this.athleteDetail['allergyDescription'] = athleteDetail.illness.illness ? athleteDetail.illness.illness.desc : ""
                this.athleteDetail['injurySummary'] = athleteDetail.illness.injury ? athleteDetail.illness.injury.summery : ""
                this.athleteDetail['injuryDescription'] = athleteDetail.illness.injury ? athleteDetail.illness.injury.desc : ""
                this.athleteDetail['allergyPics'] = athleteDetail.illness.illness ? athleteDetail.illness.illness.pics : []
            }
        }

        setTimeout(() => {
            this.onTextAreaChange('illness', athleteDetail.illness ? athleteDetail.illness.illness : null);
            this.onTextAreaChange('injuries', athleteDetail.injuries);
            this.onTextAreaChange('adminNotes', athleteDetail.adminNotes);
        }, 500);



        // if (!this.athleteDetail.isRegisterd) {
        this.selectedTabIndx = 1;
        // }

        this.athleteDetail.deactivateReason = this.athleteDetail.deactivateReason;
        //console.log(this.param)
        // if( this.param.status == 'unapproved'){
        //     this.athleteDetail.isRegisterd = false;
        // }
        if (this.param.status == 'deReq') {
            this.athleteDetail.isDeactivaeReq = true;
        }

        this.dte_dob = { jsdate: new Date(this.athleteDetail.dob) };
        this.calculateAge(false)
        this.startingDate = moment(this.athleteDetail.createdAt).format("DD/MM/YYYY")
        //this.getImageUrl(athleteDetail.profilePicId);
        this.listLoader = false
        this.athleteDetailTabChange();
        this.getTeamsForCurrentUser();
        console.log(":::::", this.athleteDetail);
    }
    getAccessType(athlete){
        let accessType ='CHILD'
        if(athlete.email ||  athlete.username ){
            accessType+=athlete.email?" EMAIL" : " USER"
            if(athlete.isAllowedCasualClassBooking)accessType+=" + ACCESS"  
        } 
      return accessType
    }
    onRowLimitChange(value) {

        this.currentRowLimit = +value
        if (this.selectedTabIndx == 8) {

            this.getHistory(this.mainType);
        }
        else {
            this.athleteDetailTabChange()
        }
    }


    athleteDetailTabChange() {
        //console.log(this.selectedTabIndx);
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
                "type": "BOTH",
                "valueFilters": [],
                "rangeFilter": []
            }
        };
        if (this.selectedTabIndx == 4 || this.selectedTabIndx == 2 || this.selectedTabIndx == 7) {
            var oneYearAfter = new Date();
            oneYearAfter.setMonth(oneYearAfter.getMonth() + 12);
            this.fromDate = new Date();
            this.toDate = oneYearAfter;
        }
        else {
            this.fromDate = undefined;
            this.toDate = undefined;
        }
        this.selectedFilter = "false"
        this.selectedFilter2 = "false"
        this.getColumnList();
        if ((!this.athleteDetail.isRegisterd || this.param.preApprovalReqId) && (this.selectedTabIndx == 2 || this.selectedTabIndx == 4)) {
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


        if (this.selectedTabIndx == 8) {
            this.mainType = "";
            this.getHistory(this.mainType);
        }
        // else if (this.paramStatus == "inactive" && this.selectedTabIndx == 8) {
        //     this.mainType = "";
        //     this.getHistory(this.mainType);
        // }
        else {
            this.getMoreRecords(init);

        }

        var myDom = $('.tab-header material-datepicker .datepicker');

        if (!myDom.hasClass("dtePicIconClr")) {
            myDom.append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-5"></span>');
        }
    }

    getColumnList() {
        this.columnList = this.metaColumnList[this.selectedTabIndx]['mycolumn'];
    }

    //pagination Event
    async getMoreRecords(event) {

        this.loading = true;
        this.drawAgain = false;
        this.tabsDisabled = true;
        this.fetch(async (data) => {
            var rows = [];
            this.totalCount = data.length;
            if (data && data.length > 0) {
                let tempArr = [];

                // Attendance Tab
                //console.log("Attendence")
                if (this.selectedTabIndx == 3) {
                    data.forEach(dataObj => {
                        //console.log('dattaobj', dataObj.event[0]);
                        dataObj['eventId'] = dataObj.event[0]._id;
                    });
                    //console.log('datatata check', data);
                    let groupByValues = _.groupBy(data, function (obj) { return obj['eventId'] });
                    //console.log('groupbyvalues', groupByValues);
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
                        row['setindex'] = i
                        i++
                        return row
                    });
                }
                else if (this.selectedTabIndx == 7) {
                    data.forEach(data => {
                        if (data) {
                            data['setindex'] = rows.length + 1;
                            let user = data.userId[0]
                            let event = data.event[0]
                            data['name'] = user.firstName + " " + user.lastName
                            data['contact'] = user.contact
                            data['emgContact'] = user.emergencyContact.length > 0 ?
                                user.emergencyContact.map((contact) => { return contact.phone }).join(", ") :
                                (user.parentsContact.length > 0 ? user.parentsContact.map((contact) => { return contact.phone }).join(", ") : "No Contacts")
                            data['className'] = event.tittle
                            data['classType'] = event.subType.length > 0 ? event.subType[0].name : ""
                            data['classDate'] = moment(data.bookingDate).format("DD MMM YYYY")
                            data['classTime'] = event.timeFrom
                            data['attendance'] = data.isPresent ? "Attended" : (data.isAttending ? (moment(data.bookingDate).isBefore(moment()) ? "Attended" : "Attending") :
                                (moment(data.bookingDate).isBefore(moment()) ? "Didn't Attend" : "Not Attending"))
                            data['attendance'] = data.isApproved || data.isRejected ? data['attendance'] : "Approval Pending"
                            rows.push(data);
                        }

                    });
                }
                else {
                    data.forEach(data => {
                        if (data) {
                            data['setindex'] = rows.length + 1;
                            if (this.selectedTabIndx == 4) {
                                // if (this.selectedTabIndx == 4 || this.selectedTabIndx == 2) {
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
            //console.log('rows', rows, this.selectedTabIndx);
            if (this.selectedTabIndx == 1) {
                this.alreadySelectedTeam = this.rows;
            }
            if (this.selectedTabIndx == 2) {
                this.alreadySelectedClass = this.rows;
            }
            if (this.selectedTabIndx == 4 && !this.athleteDetail.isRegisterd) {
                this.alreadySelectedClass = this.rows;
            }
            //console.log('this.alreadySelectedClass', this.alreadySelectedClass);

            this.drawAgain = true;
            this.tabsDisabled = false;
            this.loading = false;
        });
    }

    getAttendancePercentage(eventId) {
        return new Promise((resolve, reject) => {
            try {
                this.AthleteService.getAttendancePercentage(this.athleteDetail._id, eventId).subscribe(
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
                        key: 'athletes._id',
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
                            resolve([])
                        }
                    },
                    error => {

                        resolve([])
                    }
                )
            }
            catch (e) {
                resolve([])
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
                limit: 50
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
                this.SettingService.getAthletAbsentList(absentRequestListRequest).subscribe(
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

    fetch(cb) {

        if ((!this.athleteDetail.isRegisterd || this.param.preApprovalReqId) && (this.paramStatus != "inactive")) {
            //console.log("if", this.selectedTabIndx)
            if (this.selectedTabIndx == 1) {
                cb(this.athleteDetail.prefTeams);
            }
            else if (this.selectedTabIndx == 4) {
                cb(this.athleteDetail.prefClasses)
            }
            else {
                cb([]);
            }
        }
        else {
            console.log("else", this.selectedTabIndx)

            if (this.metaJsonfile[this.selectedTabIndx] && this.metaJsonfile[this.selectedTabIndx].length > 0) {
                if (this.selectedTabIndx == 1) {
                    let filter = {
                        key: "athlets._id",
                        value: this.athleteDetail._id
                    }
                    this.filterQuery.filters.type = "VALUE";
                    this.filterQuery.filters.valueFilters = [filter];
                    if (this.athleteDetail.currentSeason) {
                        this.filterQuery.filters.valueFilters.push({ key: 'season', value: this.athleteDetail.currentSeason })

                    }
                } else if (this.selectedTabIndx == 5) {
                    this.filterQuery.filters.valueFilters = []
                    let filter = {
                        key: "athlete._id",
                        value: this.athleteDetail._id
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
                } else if (this.selectedTabIndx == 6) {
                    this.filterQuery.filters.valueFilters = []
                    let filter = {
                        key: "athlete._id",
                        value: this.athleteDetail._id
                    }
                    this.filterQuery.filters.type = "VALUE";
                    this.filterQuery.filters.valueFilters = [filter];
                }

                //Attendance tab
                if (this.selectedTabIndx == 3) {
                    this.filterQuery.filters.valueFilters = [
                        {
                            key: 'season',
                            value: this.selectedSeasonIdInAttendance
                        }
                    ]
                    let filter = {
                        key: "user._id",
                        value: this.athleteDetail._id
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
                    else {

                    }
                    this.filterQuery.filters.type = "BOTH";
                }

                if (this.selectedTabIndx == 7) {
                    this.filterQuery.filters.valueFilters = []
                    this.filterQuery.filters.rangeFilter = [
                        {
                            key: 'bookingDate',
                            value: {
                                from: moment(this.fromDate).format('YYYY-MM-DD'),
                                to: moment(this.toDate).format('YYYY-MM-DD')
                            }
                        }
                    ];
                    this.filterQuery.filters.valueFilters.push(
                        {
                            key: "userId._id",
                            value: this.athleteDetail._id
                        }
                    );
                    this.filterQuery.filters.type = "BOTH";
                    this.filterQuery.sort = ["-bookingDate"]
                }
                if (this.selectedTabIndx == 4) {
                    this.filterQuery.filters.valueFilters = []
                    if (this.selectedFilter != "false") {
                        let filter = {
                            key: "type.name",
                            value: this.selectedFilter
                        };
                        this.filterQuery.filters.valueFilters.push(filter);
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
                    this.filterQuery.filters.valueFilters.push(
                        {
                            key: "athletes._id",
                            value: this.athleteDetail._id
                        },
                        {
                            key: "isStaffOnly",
                            value: false
                        },
                        {
                            key: "isActive",
                            value: true
                        }
                    );
                    this.filterQuery.filters.type = "BOTH";
                    if (this.athleteDetail.currentSeason) {
                        this.filterQuery.filters.valueFilters.push({ key: 'season', value: this.athleteDetail.currentSeason })

                    }
                }
                if (this.selectedTabIndx == 2) {
                    this.filterQuery.filters.rangeFilter = [
                        {
                            key: "activeDates",
                            value: {
                                from: moment(this.fromDate).format('YYYY-MM-DD'),
                                to: moment(this.toDate).format('YYYY-MM-DD')
                            }
                        }
                    ];
                    this.filterQuery.filters.type = "BOTH";
                    let filter1 = {
                        key: "athletes._id",
                        value: this.athleteDetail._id
                    }
                    this.filterQuery.filters.valueFilters = [];
                    this.filterQuery.filters.valueFilters.push(
                        {
                            key: "athletes._id",
                            value: this.athleteDetail._id
                        },
                        {
                            key: "type.name",
                            value: "Class"
                        },
                        {
                            key: "isStaffOnly",
                            value: false
                        },
                        {
                            key: "isActive",
                            value: true
                        }
                    );
                }
                //console.log('this.metaJsonfile[this.selectedTabIndx]', this.metaJsonfile[this.selectedTabIndx]);

                this.AthleteService[this.metaJsonfile[this.selectedTabIndx]](this.filterQuery).subscribe(res => {
                    //console.log('err', res);
                    _.isArray(res.result) ? cb(res.result) : cb(res.result.data);

                }, err => {
                    //console.log('err', err);

                })
            } else {
                this.loading = false;
                cb([])
            }
        }

    };

    openImageViewer(index) {
        var albums: Array<IAlbum> = [];
        if (this.athleteDetail.allergyPics) {
            this.athleteDetail.allergyPics.forEach(pic => {
                const album = {
                    src: this.getImageUrl(pic),
                    thumb: '',
                    caption: ''
                };
                albums.push(album)
            });
        }

        this._lightbox.open(albums, index, { wrapAround: true, showImageNumberLabel: true });
    }

    formTeamList() {

    };
    async changeStatusTrue(event, list) {
        this.listLoader = true;

        let req = {
            "userId": this.param.athleteId,
            "isApprove": true
        }
        this.logAmplitudeEvent('ADMIN_ATHLET_APPROVE');
        await this.updateProfile();
        await this.updatePrefClass();
        await this.updatePrefTeam();
        this.SettingService.approveorreject(req).subscribe(
            data => {
                this.listLoader = false;
                this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: "The Sign Up Request has been Approved" });
                this.backFun();
                //this.addOrRemoveAthleteFromTeamsOrClassesAfterApproval(data)
            },
            err => {
                this.listLoader = false;
                this.ErrorshowService.showRespMesg(JSON.parse(err._body),{height:"60%"});
            });
    }
    changeStatusFalse(event, list) {
        this.listLoader = true
        //console.log('event', event, list);
        let req = {
            "userId": this.param.athleteId,
            "isApprove": false
        }
        this.logAmplitudeEvent('ADMIN_ATHLET_REJECT');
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

    respondToDeactivationRequest(activate) {
        var request = {
            isActive: !activate,
            userId: this.param.athleteId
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

    async updateScopePrefClass() {
        return new Promise((resolve, reject) => {
            try {
                if ((this.classesToAdd && this.classesToAdd.length > 0) || (this.classesToDelete && this.classesToDelete.length > 0)) {
                    let reqObj = {
                        type: 'prefClassIds',
                        requestId: this.scopeChangeRequestDetail._id,
                        prefClassIds: _.pluck(this.athleteDetail.prefClasses, '_id')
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
                        prefTeamIds: _.pluck(this.athleteDetail.prefTeams, '_id')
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
        var request = {
            isApprove: response,
        }
        this.listLoader = true;
        await this.updateScopePrefClass();
        await this.updateScopePrefTeam();
        this.SettingService.approveOrRejectScope(request, this.scopeChangeRequestDetail._id).subscribe(
            data => {
                this.listLoader = false;

                if (data.statusCode == 200) {
                    this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: "Success", result: response ? "Successfully added the Coach as Athlete" : "Successfully rejected the request" });
                    this.backFun();
                }
                else {
                    this.ErrorshowService.showRespMesg(data);
                }
            },
            err => {

                this.listLoader = false;
                this.ErrorshowService.showRespMesg(JSON.parse(err._body), { height: "60%" });
            });
    }

    respondToPreApprovalReqest(response) {

        // var request = {
        //     id: this.param.preApprovalReqId,
        //     approve: response,
        // }
        var request = {
            requestId: this.param.preApprovalReqId,
            filledAASCFParticipantWaiverForm: this.athleteDetail.filledAASCFParticipantWaiverForm,
            filledAthleteMembershipForm: this.athleteDetail.filledAthleteMembershipForm,
            attendancePolicy: this.athleteDetail.attendancePolicy,
            payment: this.athleteDetail.payment,
            invoice: this.athleteDetail.invoice,
            isRegPaid: this.athleteDetail.isRegPaid
        }
        this.listLoader = true;
        this.SettingService.UpdatePreApprovalRequest(request).subscribe(
            data => {
                this.listLoader = false;

                if (data.statusCode == 200) {
                    this.ErrorshowService.showRespMesg(data);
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
            isActivate: activate,
            userId: this.param.athleteId
        }
        this.listLoader = true;
        this.SettingService.activateDeactivateUser(request).subscribe(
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

    deleteAction(res, idx) {
        let req = {
            "userId": this.param.athleteId,
            "isApprove": this.param.status
        }
        this.logAmplitudeEvent('ADMIN_ATHLET_DELETE');
        this.SettingService.approveorreject(req).subscribe(
            data => {
                this.ErrorshowService.showRespMesg(data);

            },
            err => {

                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            });

    }

    deleteTeam(res) {
        this.rows.splice(res, 1);
    }

    calculateAge(checkViolation: boolean = true) {

        setTimeout(() => {
            const previousAge = moment().diff(moment(this.athleteDetail.dob).format('YYYY-MM-DD'), 'years');
            const currentAge = moment().diff(moment(this.dte_dob.jsdate).format('YYYY-MM-DD'), 'years');

            if (checkViolation && (previousAge < 18 && currentAge >= 18) || (previousAge >= 18 && currentAge < 18)) {
                this.dte_dob = { jsdate: new Date(this.athleteDetail.dob) };
            }
            this.athleteDetail.age = moment().startOf('day').diff(moment(this.dte_dob.jsdate).format('YYYY-MM-DD'), 'years');

            if (checkViolation && this.hasAgeViolatingTeams().yes) {
                this.ageChangeConfirmModel.additionalInfo = ["If you change the athlete's age, they may be removed from some teams. "]
                this.ageChangeConfirmModel.valueShowData = 6
                this.ageChangeConfirmModel.openExportModel()
            }
        }, 500)
    }

    hasAgeViolatingTeams(): { yes: boolean, violatingTeams: any[] } {
        let violatingTeams = this.currentUserTeams.filter(team => {
            if (+this.athleteDetail.age < +team.minAthleteAge || +this.athleteDetail.age > +team.maxAthleteAge) {
                return true
            }
            return false
        })

        return { yes: violatingTeams.length > 0, violatingTeams: violatingTeams }
    }

    resetAge() {
        this.dte_dob = { jsdate: new Date(this.athleteDetail.dob) };
        this.athleteDetail.age = moment().diff(moment(this.dte_dob.jsdate).format('YYYY-MM-DD'), 'years');
    }


    getTeamsForCurrentUser() {
        let requestObject = {
            pagination: {
                page: 0,
                limit: 50,
            },
            filters: {
                type: "VALUE",
                valueFilters: [
                    {
                        key: "athlets._id",
                        value: this.athleteDetail._id
                    }
                ],
                rangeFilter: []
            }
        };

        this.AthleteService.getTeamList(requestObject).subscribe(
            res => {
                this.currentUserTeams = res.result.data

            },
            err => {

            });
    }


    removeLocation(indx, locationId) {
        //console.log('indx , locationId', indx, locationId);
        this.athleteDetail.prefLocationId.splice(indx, 1);
        this.onChangeValue();
    }

    letOpenPopup(obj) {
        //console.log('detail page ->', obj);
        this.setValToDialogue = {};
        if (obj) {
            if (this.selectedTabIndx == 5) {
                this.setValToDialogue = obj;
                //console.log('this.setValToDialogue', this.setValToDialogue);
                this.absenceReqModel.openExportModel(obj, '');
            }
            else if (this.selectedTabIndx == 6) {
                this.router.navigate(['/injuryReport/athlete/' + obj.id]);
            }


        }
        this.onChangeValue();

    }

    onTextAreaChange(key, value) {
        this.athleteDetail[key] = value;
        this.onChangeValue();
    }

    async validateForSave() {

        // const hasAgeViolatingTeams = this.hasAgeViolatingTeams()
        // if (hasAgeViolatingTeams.yes) {
        //     var promises = []
        //     for (const team of hasAgeViolatingTeams.violatingTeams) {
        //         let reqObj = {
        //             "teamId": team._id,
        //             "athletsIds": [
        //                 this.athleteDetail._id
        //             ]
        //         }
        //         promises.push(this.deleteAthleteFromTeams(reqObj));
        //     }
        //     this.listLoader = true
        //     await Promise.all(promises);
        //     this.listLoader = false
        // }
        if (this.isValidationSuccess()) {
            this.askForSaveConfirmation()
        }
    }
    async validateForPreApprovalSave() {
        if (this.validatePreapprovalRequest()) {
            this.askForPreApprovalSaveConfirmation()
        }
    }
    askForPreApprovalSaveConfirmation() {
        this.savePreApprovalConfirm.openExportModel()
    }

    askForSaveConfirmation() {
        this.saveConfirmModel.openExportModel()
    }

    async updateBasicInfo() {
        await this.updateProfile()
        this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: "Success", result: "Profile updated successfully" })
    };

    isValidationSuccess(): Boolean {
        let emailRegex = new RegExp(REGEX.email);
        let phoneNumberRegex = new RegExp(REGEX.australianPhoneNumber);
        let pinRegex = new RegExp(REGEX.pincodeRegex);
        let namePattern = new RegExp(REGEX.alpha);
        if (!this.athleteDetail.firstName.trim() || this.athleteDetail.firstName.trim() == "") {
            this.showErrorMessage("Please enter first name")
            return false
        }
        else if (!this.athleteDetail.lastName.trim() || this.athleteDetail.lastName.trim() == "") {
            this.showErrorMessage("Please enter last name")
            return false
        }
        else if (this.athleteDetail.lastName.length < 3) {
            this.showErrorMessage("Last name must be more than three characters");
            return false
        }
        else if (!this.athleteDetail.contact.trim() || this.athleteDetail.contact.trim() == "") {
            this.showErrorMessage("Please enter contact")
            return false
        }
        else if (!phoneNumberRegex.test(this.athleteDetail.contact)) {
            this.showErrorMessage('Please enter valid contact');
            return false
        }
        else if (!namePattern.test(this.athleteDetail.firstName)) {
            this.showErrorMessage('Please enter valid Name');
            return false
        }
        else if (!namePattern.test(this.athleteDetail.lastName)) {
            this.showErrorMessage('Please enter valid Name');
            return false
        }
        else if (!this.athleteDetail.gender || this.athleteDetail.gender == "") {
            this.errorMap.put("gender", 'Please fill gender');
            return false
        }
        else if (this.athleteDetail.addressLine1 == "" || !this.athleteDetail.addressLine1.trim() || this.athleteDetail.addressLine1.trim() == "") {
            this.showErrorMessage('Please fill address line 1');
            return false
        }
        else if (_.isEmpty(this.athleteDetail.addressLine2)) {
            // this.showErrorMessage('Please fill address line 2');
            // return false
            delete this.athleteDetail.addressLine2;
        }
        else if (!_.isEmpty(this.athleteDetail.addressLine2) && _.isEmpty(this.athleteDetail.addressLine2.trim())) {
            // this.showErrorMessage('Please fill address line 2');
            // return false
            delete this.athleteDetail.addressLine2;
        }
        else if (!this.athleteDetail.subUrbn.trim() || this.athleteDetail.subUrbn.trim() == "") {
            this.showErrorMessage('Please fill suburb');
            return false
        }
        else if (!this.athleteDetail.postalCode.trim() || this.athleteDetail.postalCode.trim() == "") {
            this.showErrorMessage('Please fill  postalCode');
            return false
        }
        else if (!pinRegex.test(this.athleteDetail.postalCode)) {
            this.showErrorMessage('Please fill valid postalCode');
            return false
        }
        else if (!_.isBoolean(this.athleteDetail.filledAASCFParticipantWaiverForm)) {
            this.showErrorMessage("Please choose AASCF Waiver")
            return false
        }
        else if (!_.isBoolean(this.athleteDetail.attendancePolicy)) {
            this.showErrorMessage("Please choose Attendance Policy")
            return false
        }
        else if (!_.isBoolean(this.athleteDetail.filledAthleteMembershipForm)) {
            this.showErrorMessage("Please choose AASCF Membership")
            return false
        }
        else if (!_.isBoolean(this.athleteDetail.invoice)) {
            this.showErrorMessage("Please choose Invoice")
            return false
        }
        else if (!_.isBoolean(this.athleteDetail.isRegPaid)) {
            this.showErrorMessage("Please choose Registration payment")
            return false
        }
        else if (!_.isBoolean(this.athleteDetail.payment)) {
            this.showErrorMessage("Please choose Payment")
            return false
        }


        return true
    }

    updateProfile() {
        //function to remove null or  undefined
        function removeNull(obj) {
            Object.keys(obj).forEach(key => (
                (obj[key] == null || obj[key] == undefined) && delete obj[key]) ||
                (typeof obj[key] == 'object' && removeNull(obj[key])
                ))
        };

        var WCC = null
        if (!_.isEmpty(this.athleteDetail.WCCId) && !_.isEmpty(this.athleteDetail.WCCExpDate)) {

            WCC = {
                id: this.athleteDetail.WCCId,
                expDate: this.athleteDetail.WCCExpDate,
                cretificateImageIds: this.athleteDetail.WCCImageIds
            }
        }

        var firstAid = null
        if (!_.isEmpty(this.athleteDetail.FirstAidId) && !_.isEmpty(this.athleteDetail.FirstAidExpDate)) {

            firstAid = {
                id: this.athleteDetail.FirstAidId,
                expDate: this.athleteDetail.FirstAidExpDate,
                cretificateImageIds: this.athleteDetail.FirstAidImageIds
            }
        }

        var usasf = null
        if (!_.isEmpty(this.athleteDetail.USASFno) && !_.isEmpty(this.athleteDetail.USASFExpDate)) {

            usasf = {
                credentialNo: this.athleteDetail.USASFno,
                expDate: this.athleteDetail.USASFExpDate
            }
        }

        let basicData = {
            userId: this.athleteDetail._id,
            profilePicId: this.athleteDetail.profilePicId,
            firstName: this.athleteDetail.firstName,
            lastName: this.athleteDetail.lastName,
            userName: this.athleteDetail.username,
            email: this.athleteDetail.email,
            contact: this.athleteDetail.contact,
            dob: moment(this.dte_dob.jsdate).format('YYYY-MM-DD'),
            gender: this.athleteDetail.gender,
            address: {
                addressLine1: this.athleteDetail.addressLine1,
                addressLine2: this.athleteDetail.addressLine2,
                subUrbn: this.athleteDetail.subUrbn,
                postalCode: this.athleteDetail.postalCode,
            },
            illness: this.athleteDetail.illness ? { illness: this.athleteDetail.illness, pics: this.athleteDetail.allergyPics } : null,
            injuries: this.athleteDetail.injuries,
            adminNotes: this.athleteDetail.adminNotes,
            filledAASCFParticipantWaiverForm: this.athleteDetail.filledAASCFParticipantWaiverForm,
            filledAthleteMembershipForm: this.athleteDetail.filledAthleteMembershipForm,
            attendancePolicy: this.athleteDetail.attendancePolicy,
            payment: this.athleteDetail.payment,
            invoice: this.athleteDetail.invoice,
            isRegPaid: this.athleteDetail.isRegPaid,
            coachCotract: this.athleteDetail.contractFile,
            usasf: usasf,
            skillsAndPref: {
                USAFLevel: {
                    USAFLevelBuildingSkills: this.athleteDetail.levelBuilding,
                    USAFLevelTumbling: this.athleteDetail.levelBuilding
                },
                WCC: WCC,
                firstAid: firstAid
            },
            signupDocuments: this.athleteDetail.signupDocuments
        };
        if (_.isEmpty(this.athleteDetail.addressLine2)) {
            delete basicData.address.addressLine2;
        }


        removeNull(basicData);
        //console.log('basicData', basicData);
        this.logAmplitudeEvent('ADMIN_ATHLET_UPDATE');


        this.listLoader = true
        return new Promise<void>((resolve, reject) => {
            try {
                this.AthleteService.upadateBasicInfo(basicData).subscribe(res => {
                    this.listLoader = false
                    resolve()
                }, err => {
                    this.ErrorshowService.showRespMesg(JSON.parse(err._body))
                    this.listLoader = false
                    this.getInitialData()
                    reject()
                })
            }
            catch (e) {
                //console.log("Athlete update error " + e);
                this.listLoader = false
                reject()
            }
        });

    }

    updateLocation(res) {

        let req = {
            locationIds: res.filter(location => !this.athleteDetail.prefLocationId.includes(location.id)).map(location => location.id)
        }

        this.listLoader = true
        this.AthleteService.addLocation(req, this.athleteDetail._id).subscribe(res => {
            this.listLoader = false
            this.getInitialData()
        }, err => {

            this.ErrorshowService.showRespMesg(JSON.parse(err._body))
            this.listLoader = false
            this.getInitialData()

        })
    }

    updateContact(res) {
        // var promises = []
        if (res.uIndx == 'new') {
            this.addContact(res)
        }
        else {
            this.editContact(res)
            // promises.push()
            //  Promise.all(promises);
            // this.ErrorshowService.showRespMesg({ statusMessage: "Please allow a few seconds for this to update" });

        }
    }

    editContact(contact) {

        for (var i = 0; i < contact._id.length; i++) {

            var req = {
                "userId": this.athleteDetail._id,
                "contactId": contact._id[i],
                "name": contact.name,
                "lastName":contact.lastName,
                "email": contact.email,
                "phone": contact.phone,
                "isPrimary": contact.isPrimary,
                "typeOfContact": contact.typeOfContact[i]
            }

            this.logAmplitudeEvent('ADMIN_ATHLET_CONTACT_EDIT');
            this.AthleteService.editContact(req).subscribe(
                data => {
                    // setTimeout(() => {
                        this.getAthletData(this.param.athleteId, false)
                    // }, 1000)
                }, err => {
                    this.ErrorshowService.showRespMesg(JSON.parse(err._body))
                }
            )

        }

    }

    addContact(contact) {
        var req = {
            "userId": this.athleteDetail._id,
            "parentsContact": [],
            "emergencyContacts": []
        }
        if (contact.typeOfContact.toUpperCase() == 'PARENT') {
            req.parentsContact.push(contact);
        } else {
            req.emergencyContacts.push(contact);
        }
        this.listLoader =true;
        this.logAmplitudeEvent('ADMIN_ATHLET_CONTACT_ADD');
        this.AthleteService.addContact(req).subscribe(
            data => {
                // setTimeout(() => {// removing as there is no use of this. 
                this.listLoader = false;
                    this.getAthletData(this.param.athleteId, true)
                // }, 1000)
            }, err => {
                this.listLoader = false;
                this.ErrorshowService.showRespMesg(JSON.parse(err._body))
            }
        )
    }

    deleteContact(contact) {
        if (contact.typeOfContact.length == 1) {
            let canDelete = false

            if ((contact.typeOfContact[0] == "PARENT" && this.getParentContactCount() > 1) || (contact.typeOfContact[0] == "EMERGENCY" && this.getEmergencyContactCount() > 1)) {
                canDelete = true;
            }


            if (!canDelete) {
                this.ErrorshowService.showInformation("Error", `Cannot delete contact, The user must contain atleast 1 ${contact.typeOfContact[0].toLowerCase()} contact`)
            }
            else if (canDelete) {

                var req = {
                    "userId": this.athleteDetail._id,
                    "contactId": contact._id[0]
                }

                this.logAmplitudeEvent('ADMIN_ATHLET_CONTACT_DELETE');
                this.AthleteService.deleteContact(req).subscribe(
                    data => {
                        // setTimeout(() => { // removing as there is no use of this. 
                            this.getAthletData(this.param.athleteId, false)
                        // }
                    }, err => {
                        this.ErrorshowService.showRespMesg(JSON.parse(err._body))
                    }
                )
            }
        }
        else {
            let canDelete = false
            //console.log("1", contact.typeOfContact[0] == "PARENT", this.getParentContactCount(), contact.typeOfContact[1] == "EMERGENCY", this.getEmergencyContactCount() > 1);
            if ((contact.typeOfContact[0] == "PARENT" && this.getParentContactCount() > 1) && (contact.typeOfContact[1] == "EMERGENCY" && this.getEmergencyContactCount() > 1)) {

                canDelete = true;
            }

            if (!canDelete) {
                this.ErrorshowService.showInformation("Error", `Cannot delete contact, The user must contain atleast 1 ${contact.typeOfContact[0].toLowerCase()} contact`)
            }
            else if (canDelete) {
                for (let i = 0; i < contact._id.length; i++) {
                    var req = {
                        "userId": this.athleteDetail._id,
                        "contactId": contact._id[i]
                    }
                    //console.log("Delete Called")

                    this.logAmplitudeEvent('ADMIN_ATHLET_CONTACT_DELETE');
                    this.AthleteService.deleteContact(req).subscribe(
                        data => {
                            // setTimeout(() => {// removing as there is no use of this. 
                                this.getAthletData(this.param.athleteId, false)
                            // }, 1000)
                        }, err => {
                            this.ErrorshowService.showRespMesg(JSON.parse(err._body))
                        }
                    )
                }

            }
        }
    }

    getParentContactCount() {
        return this.athleteDetail.contacts.filter((contact) => {
            return contact.typeOfContact.includes('PARENT')
        }).length
    }

    getEmergencyContactCount() {
        return this.athleteDetail.contacts.filter((contact) => {
            return contact.typeOfContact.includes('EMERGENCY')
        }).length
    }

    addNewFamily2(res) {
        var afterDelete = JSON.parse(JSON.stringify(this.rows));
        //console.log('afterDelete', afterDelete);
        afterDelete.push(res);
        this.totalCount = afterDelete.length;
        this.rows = [];
        for (let i = 0; i < afterDelete.length; i++) {
            afterDelete[i]['setindex'] = i + 1;
            this.rows.push(afterDelete[i]);
        }

    }


    async addNewClass(res) {

        if (!this.athleteDetail.isRegisterd) {
            this.athleteDetail.prefClasses = res.selectedClasses
            this.findClassesToDeleteAndAdd()
        }
        else {
            let filteredClass = res.selectedClasses.filter(class_ => this.rows.findIndex(row => row._id == class_._id) == -1);
            this.totalCount = this.rows.length;

            this.alreadySelectedClass = this.rows;
            this.drawAgain = false;
            let athleteObj = {
                "eventId": "",
                "athleteIdsToAdd": [],
                "athleteIdsToRemove": []
            }
            var promises = [];
            for (const _class of filteredClass) {
                athleteObj.eventId = _class._id;
                athleteObj.athleteIdsToAdd = [this.athleteDetail._id];
                athleteObj.athleteIdsToRemove = [];
                promises.push(this.addOrRemoveAthletefromClass(athleteObj));
            }
            for (const _class of res.removedClasses) {
                athleteObj.eventId = _class._id;
                athleteObj.athleteIdsToAdd = [];
                athleteObj.athleteIdsToRemove = [this.athleteDetail._id];
                promises.push(this.addOrRemoveAthletefromClass(athleteObj));
            }
            await Promise.all(promises);

            this.ErrorshowService.showRespMesg({ statusMessage: "Please allow a few seconds for this to update" });
        }
        var init = {
            offset: 0
        };
        this.getMoreRecords(init)
        //console.log("Added to class(es)");
    }

    async deleteAthleteFromEvent(event) {
        if (!this.athleteDetail.isRegisterd) {
            this.athleteDetail.prefClasses = this.athleteDetail.prefClasses.filter(_class => _class._id !== event._id)
            this.findClassesToDeleteAndAdd()
        }
        else {
            this.drawAgain = false;
            let athleteObj = {
                "eventId": event._id,
                "athleteIdsToAdd": [],
                "athleteIdsToRemove": [this.athleteDetail._id]
            }
            await this.addOrRemoveAthletefromClass(athleteObj)
        }
        var init = {
            offset: 0
        };
        this.getMoreRecords(init)
        //console.log("Deleted from class");
    }

    refresh() {
        var init = {
            offset: 0
        };
        setTimeout(() => {
            this.getMoreRecords(init);
        }, 2000);
    }

    addOrRemoveAthletefromClass(athletObj) {
        return new Promise((resolve, reject) => {
            try {
                this.CalenderService.updateAthlet(athletObj).subscribe(
                    data => {
                        resolve();
                        //console.log("Athletes Updated");
                    }, error => {

                        resolve(JSON.parse(error._body));
                        this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                    }
                )
            }
            catch (e) {
                //console.log("Athlete update error " + e);
            }
        });
    }


    async addNewTeam(res) {

        if (!this.athleteDetail.isRegisterd) {
            this.athleteDetail.prefTeams = res.selectedTeams
            this.findTeamsToDeleteAndAdd()
        }
        else {

            //previously selected teams should not be sent to server
            let filteredTeams = res.selectedTeams.filter(sEachTeam => this.rows.findIndex(row => row._id == sEachTeam._id) == -1);
            this.rows = [];
            this.totalCount = this.rows.length;
            this.alreadySelectedTeam = this.rows;
            this.drawAgain = false;

            var promises = [];

            //add athlete to newly selected teams
            for (const team of filteredTeams) {
                let reqObj = {
                    "teamId": team._id,
                    "athletsIds": [
                        this.athleteDetail._id
                    ],
                    "teamName": team.name
                }
                promises.push(this.addAthleteToTeams(reqObj));
            }

            //remove athlete from disselected teams
            //console.log('removedTeams', res.removedTeams);
            for (const team of res.removedTeams) {
                let reqObj = {
                    "teamId": team._id,
                    "athletsIds": [
                        this.athleteDetail._id
                    ]
                }
                promises.push(this.deleteAthleteFromTeams(reqObj));
            }
            await Promise.all(promises);
        }
        var init = {
            offset: 0
        };
        this.getTeamsForCurrentUser();
        this.getMoreRecords(init)
    }


    async updatePrefClass() {
        return new Promise((resolve, reject) => {
            try {
                if ((this.classesToAdd && this.classesToAdd.length > 0) || (this.classesToDelete && this.classesToDelete.length > 0)) {
                    let reqObj = {
                        type: 'prefClassIds',
                        userId: this.athleteDetail._id,
                        prefClassIds: _.pluck(this.alreadySelectedClass, '_id')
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
                    resolve(false)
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
                        userId: this.athleteDetail._id,
                        prefTeamIds: _.pluck(this.alreadySelectedTeam, '_id')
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
                    resolve(false)
                }
            } catch (err) {
                this.listLoader = false;
                reject(err)
            }
        });
    }

    async addOrRemoveAthleteFromTeamsOrClassesAfterApproval(responseData) {
        var promises = [];

        for (const team of this.teamsToAdd) {
            let reqObj = {
                "teamId": team._id,
                "athletsIds": [
                    this.athleteDetail._id
                ],
                "teamName": team.name
            }
            promises.push(this.addAthleteToTeams(reqObj));
        }

        for (const team of this.teamsToDelete) {
            let reqObj = {
                "teamId": team._id,
                "athletsIds": [
                    this.athleteDetail._id
                ]
            }
            promises.push(this.deleteAthleteFromTeams(reqObj));
        }

        let athleteObj = {
            "eventId": "",
            "athleteIdsToAdd": [],
            "athleteIdsToRemove": [this.athleteDetail._id]
        }
        for (const _class of this.classesToAdd) {
            athleteObj.eventId = _class._id;
            athleteObj.athleteIdsToAdd = [this.athleteDetail._id];
            athleteObj.athleteIdsToRemove = [];
            promises.push(this.addOrRemoveAthletefromClass(athleteObj));
        }

        for (const _class of this.classesToDelete) {
            athleteObj.eventId = _class._id;
            athleteObj.athleteIdsToAdd = [];
            athleteObj.athleteIdsToRemove = [this.athleteDetail._id];
            promises.push(this.addOrRemoveAthletefromClass(athleteObj));
        }

        await Promise.all(promises);
        this.listLoader = false;
        this.ErrorshowService.showRespMesg(responseData);
        this.backFun();
    }

    //add athlete to selected teams
    addAthleteToTeams(reqObj) {
        return new Promise((resolve, reject) => {
            try {
                this.logAmplitudeEvent('ADMIN_ATHLET_ADD_TO_TEAM');
                this.AthleteService.addAthleteToTeam(reqObj).subscribe(res => {
                    resolve(true);
                    //console.log("Athlete added to team");
                }, err => {

                    resolve(JSON.parse(err._body));
                    var errorBody = JSON.parse(err._body);
                    var errorMessage = (errorBody.error && errorBody.error.message) ? errorBody.error.message : errorBody.statusMessage;
                    if (errorMessage.includes("maximum number of athlets reached for this team")) {
                        if (errorBody.error) {
                            errorBody.error.message = "Maximum number of Athletes reached for the team  \"" + reqObj.teamName + "\". Cannot add this user to the team."
                        }
                    }
                    this.ErrorshowService.showRespMesg(errorBody);
                })
            }
            catch (e) {
                //console.log("Athlete update error " + e);
            }
        });
    }

    //delete athlete from  selected teams
    deleteAthleteFromTeams(reqObj) {
        return new Promise((resolve, reject) => {
            try {
                this.logAmplitudeEvent('ADMIN_ATHLET_DELETE_FROM_TEAM');
                this.AthleteService.deleteAthleteFromTeam(reqObj).subscribe(res => {
                    resolve();
                    //console.log("Athlete removed to team");
                }, err => {

                    resolve(JSON.parse(err._body));
                    //this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                })
            }
            catch (e) {
                //console.log("Athlete update error " + e);
            }
        });
    }

    findTeamsToDeleteAndAdd() {

        // Delete teams that are preferred by athlete but deleted by admin
        this.teamsToDelete = this.athleteDetail.prefTeamsCopy.filter((team) => {
            return !(this.athleteDetail.prefTeams.map(team => team._id).includes(team._id))
        })
        //console.log("Teams to delete : ", this.teamsToDelete)

        // Add teams that are not preferred by athlete but added by admin
        this.teamsToAdd = this.athleteDetail.prefTeams.filter((team) => {
            return !(this.athleteDetail.prefTeamsCopy.map(team => team._id).includes(team._id))
        })
        //console.log("Teams to Add : ", this.teamsToAdd)
    }

    findClassesToDeleteAndAdd() {
        // Delete class that are preferred by athlete but deleted by admin
        this.classesToDelete = this.athleteDetail.prefClassesCopy.filter((_class) => {
            return !(this.athleteDetail.prefClasses.map(_class => _class._id).includes(_class._id))
        })
        //console.log("Classes to delete : ", this.classesToDelete)

        // Add classes that are not preferred by athlete but added by admin
        this.classesToAdd = this.athleteDetail.prefClasses.filter((_class) => {
            return !(this.athleteDetail.prefClassesCopy.map(_class => _class._id).includes(_class._id))
        })
        //console.log("Classes to Add : ", this.classesToAdd)
    }

    async deleteAthleteFromTeam(teamToRemove) {

        if (!this.athleteDetail.isRegisterd) {
            this.athleteDetail.prefTeams = this.athleteDetail.prefTeams.filter(team => team._id !== teamToRemove._id)
            this.findTeamsToDeleteAndAdd()
        }
        else {
            this.drawAgain = false;
            let reqObj = {
                "teamId": teamToRemove._id,
                "athletsIds": [
                    this.athleteDetail._id
                ]
            }
            await this.deleteAthleteFromTeams(reqObj);
        }
        var init = {
            offset: 0
        };
        this.getMoreRecords(init)
        this.getTeamsForCurrentUser();
    }

    viewMore(data) {
        //console.log(this.absenceReqModel);
        this.absenceReqModel.openExportModel('athlet', data);
        this.absenceReqModel.emitfun.subscribe(event => this.refresh());
    }

    viewBookingDetail(data) {
        //console.log(this.casualClassBookingModel);
        this.casualClassBookingModel.openExportModel(data);
        this.casualClassBookingModel.emitfun.subscribe(event => this.refresh());
    }


    resetPass() {
        let requestObject = {
            "email": this.athleteDetail.email
        }
        this.logAmplitudeEvent('ADMIN_ATHLET_RESET_PASSWORD');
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
        /*this.router.navigate(['/athelete']);*/
        this._location.back();
    }

    goToCoachProfile() {
        var url = '/staffDetail/' + this.athleteDetail._id + '/approved';
        this.router.navigate([url]);
    }

    setDynamicClass(prm) {
        return prm;
    }

    ngAfterViewInit() {
        $('material-datepicker .datepicker').append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-5"></span>');
    }


    toggleExpandRow(row) {
        //console.log('Toggled Expand Row!', row);
        row.expanded = !row.expanded;
        this.table.rowDetail.toggleExpandRow(row);
    }

    onDetailToggle(event) {
        //console.log('Detail Toggled', event);
    }

    dateFilter(datePosition: string): void {
        //console.log(datePosition);
    }
    onChangeValue(): void {
        //console.log("Fired");
        this.back = true;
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
    onFilterSelect3(e): void {
        var init = {
            offset: 0
        };
        this.getMoreRecords(init);
    }

    onHistoryTypeSelect(e) {
        this.columnList = this.historyColumns[e]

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

    viewInjuryReport(report) {
        var url = '/injuryReport/athlete/' + report._id;
        this.router.navigate([url]);
    }

    editAllergy() {
        let url = '/allergyReport/athlete/' + this.athleteDetail.allertReportId
        this.router.navigate([url]);
    }
    today = new Date();
    myOptions: INgxMyDpOptions = {
        // other options...
        dateFormat: 'dd/mm/yyyy',
        showTodayBtn: false,
        maxYear: 9999,
        disableDateRanges: [{ begin: { year: this.today.getFullYear(), month: this.today.getMonth() + 1, day: this.today.getDate() + 1 }, end: { year: 9999, month: 12, day: 31 } }],
    };
    onKeyUp(event: any) {
        event.target.value = event.target.value.replace(/[^a-zA-Z]/g, '');
        this.values = event.target.value;
        //console.log(this.values);
    };
    numberOnly(event): boolean {
        const charCode = (event.which) ? event.which : event.keyCode;
        if (charCode > 31 && (charCode < 48 || charCode > 57)) {
            return false;
        }
        return true;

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
                        "value": this.athleteDetail._id
                    }
                ],
                "rangeFilter": []
            },
            // "sort": [

            // ],
            "pagination": {
                "page": 0,
                "limit": 50
            }
        }
        if (mainType == "TEAM" || mainType == "CALENDER") {
            requestObject.filters.valueFilters.push({
                "key": "subType",
                "value": "USER_ADD"
            })
        }
        this.AthleteService.getHistoryList(requestObject).subscribe(
            res => {
                this.historyData = res.result.data;
                var rows = [];
                this.totalCount = res.result.data.length;
                var data: any;
                res.result.data.forEach(historyData => {
                    if (mainType == "TEAM") {
                        requestObject.filters.valueFilters.push({
                            "key": "subType",
                            "value": "USER_ADD"
                        })
                        data = {}
                        data['createdAt'] = historyData.createdAt
                        if (historyData.team[0]) {
                            data['name'] = historyData.team[0].name;
                        }

                        data['season'] = moment(historyData.season[0].startDate).format("DD MMM YYYY") + " - " + moment(historyData.season[0].endDate).format("DD MMM YYYY");

                        rows.push(data);
                    } else if (mainType == "USERS") {
                        data = {};
                        if (historyData.miscellaneous.newScope) {
                            let uniqueScope = historyData.miscellaneous.newScope.filter((o) => historyData.miscellaneous.oldScope.indexOf(o) === -1);
                            // //console.log(uniqueScope);
                            uniqueScope = uniqueScope[0].toLowerCase()
                            data['Action'] = historyMsg.user[historyData.subType] + " " + uniqueScope;
                        }
                        else {
                            data['Action'] = historyMsg.user[historyData.subType];
                        }
                        // data['Action'] = historyMsg.user[historyData.subType];
                        data['createdAt'] = historyData.createdAt;
                        data['season'] = moment(historyData.season[0].startDate).format("DD MMM YYYY") + " - " + moment(historyData.season[0].endDate).format("DD MMM YYYY");
                        rows.push(data);
                    }
                    else if (mainType == "CALENDER") {
                        data = {};
                        if (historyData.event[0] || !_.isEmpty(historyData.event)) {
                            data['name'] = historyData.event[0].tittle;
                        }
                        data['createdAt'] = historyData.createdAt;
                        data['season'] = moment(historyData.season[0].startDate).format("DD MMM YYYY") + " - " + moment(historyData.season[0].endDate).format("DD MMM YYYY");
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

                //console.log('Error Getting history', err);
            });
    }
    async getInActiveAthletData(id, showLoader = true) {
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
        await this.SettingService.getHistoryList(reqObj).subscribe(res => {
            if (res && res.result && res.result.data && res.result.data[0]) {
                this.listLoader = false

                this.getInActiveAtheleteDetail(res.result.data[0]);
            }
        }, err => {

            this.listLoader = false
            this.ErrorshowService.showRespMesg(JSON.parse(err._body))
        })

    }
    getInActiveAtheleteDetail(athleteDetail) {

        this.athleteDetail = {
            "createdAt": athleteDetail.user[0].activatedDate,
            "_id": athleteDetail.user[0]._id,
            "firstName": athleteDetail.user[0].firstName,
            "lastName": athleteDetail.user[0].lastName,
            "userName": athleteDetail.user[0].username,
            //  "isAlsoACoach": athleteDetail.scopes.includes("COACH"),
            "gender": athleteDetail.user[0].gender,
            // "isRegisterd": athleteDetail.isRegisterd,
            // "isRejected": athleteDetail.isRejected,
            // "profilePicId": athleteDetail.profilePicId,
            // "signatureId": athleteDetail.signatureId,
            // "userStatus": "active",
            "contact": athleteDetail.user[0].contact,
            "dob": athleteDetail.user[0].dob,
            // "age": Math.floor(athleteDetail.age),
            "email": athleteDetail.user[0].email,
            "addressLine1": athleteDetail.user[0].addressLine1,
            "addressLine2": athleteDetail.user[0].addressLine2,
            "subUrbn": athleteDetail.user[0].subUrbn,
            // "state": athleteDetail.addressLine1,
            "postalCode": athleteDetail.user[0].postalCode,
            //    
            "prefLocationId": athleteDetail.user[0].prefLocationId,
            "contacts": athleteDetail.user[0].parentsContact ? athleteDetail.user[0].parentsContact.concat(athleteDetail.user[0].emergencyContact) : '',
            "parentsContact": athleteDetail.user[0].parentsContact,
            "parents": athleteDetail.user[0].parents,
            "prefTeams": athleteDetail.user[0].prefTeamIds,
            "prefTeamsCopy": athleteDetail.user[0].prefTeamIds,
            "prefClasses": athleteDetail.user[0].prefClassIds,
            "prefClassesCopy": athleteDetail.user[0].prefClassIds,
            "isDeactivaeReq": false,
            "adminNotes": athleteDetail.user[0].adminNotes,
            "quickReason": "Cost",
            "deactivateReason": athleteDetail.user[0].deactivationReason,
            "filledAASCFParticipantWaiverForm": athleteDetail.user[0].filledAASCFParticipantWaiverForm ? athleteDetail.user[0].filledAASCFParticipantWaiverForm : false,
            "filledAthleteMembershipForm": athleteDetail.user[0].filledAthleteMembershipForm ? athleteDetail.user[0].filledAthleteMembershipForm : false,
            "attendancePolicy": athleteDetail.user[0].attendancePolicy ? athleteDetail.user[0].attendancePolicy : false,
            "payment": !_.isUndefined(athleteDetail.user[0].payment) ? athleteDetail.user[0].payment : false,
            "invoice": !_.isUndefined(athleteDetail.user[0].invoice) ? athleteDetail.user[0].invoice : false,
            "isRegPaid": !_.isUndefined(athleteDetail.user[0].isRegPaid) ? athleteDetail.user[0].isRegPaid : false,
            "isActive": athleteDetail.user[0].isActive,
            "contractFile": athleteDetail.user[0].coachCotract,
            "levelBuilding": athleteDetail.user[0].prefUSAFLevelBuildingSkills,
            "levelTumbling": athleteDetail.user[0].prefUSAFLevelTumbling,
            "WCCImageIds": athleteDetail.user[0].WCCImageIds,
            "WCCExpDate": athleteDetail.user[0].WCCExpDate,
            "WCCId": athleteDetail.user[0].WCCId,
            "FirstAidImageIds": athleteDetail.user[0].FirstAidImageIds,
            "FirstAidExpDate": athleteDetail.user[0].FirstAidExpDate,
            "FirstAidId": athleteDetail.user[0].FirstAidId,
            "USASFno": athleteDetail.user[0].USASFno,
            "USASFExpDate": athleteDetail.user[0].USASFExpDate,
        };
        var newObj = this.athleteDetail.contacts.reduce((acc, item) => {

            if (!acc[item.email]) {
                acc[item.email] = {
                    _id: [],
                    name: item.name,
                    email: item.email,
                    phone: item.phone,
                    typeOfContact: [],
                    isPrimary: item.isPrimary

                };
            }
            acc[item.email]._id.push(item._id);
            acc[item.email].typeOfContact.push(item.typeOfContact);
            //console.log(acc[item.Email]);
            return acc;
        }, {});
        this.athleteDetail.contacts = []
        for (const key in newObj) {
            this.athleteDetail.contacts.push(newObj[key]);
        }

        this.atheleteSeason = athleteDetail.currentSeason;

        this.filterForAddingEvents = {
            "searchKey": "",
            "sort": [
                "+tittle"
            ],
            "pagination": {
                "page": 0,
                "limit": 50
            },
            "filters": {
                "type": "BOTH",
                "valueFilters": [
                    {
                        "key": "isStaffOnly",
                        "value": false
                    },
                    {
                        "key": "isActive",
                        "value": true
                    },
                    {
                        "key": "season",
                        "value": this.atheleteSeason
                    },


                ],
                "rangeFilter": []
            }
        };

        // this.athleteDetail.prefLocationId.forEach(location => {
        //     this.filterForAddingEvents.filters.valueFilters.push({
        //         "key": "locations._id",
        //         "value": location._id
        //     })
        // });
        if (this.athleteDetail.isRegisterd) {
            var filter = {
                "pagination": {
                    "page": 0,
                    "limit": 50,
                    "index": 0
                },
                "filters": {
                    "type": "BOTH",
                    "valueFilters": [{
                        key: "athleteId._id",
                        value: athleteDetail._id
                    }],
                    "rangeFilter": []
                }
            };

            this.athleteDetail['allergyPics'] = []
            this.SettingService.getAllergiesList(filter).subscribe(
                data => {
                    data.result.data.forEach(allergy => {

                        if (allergy.athleteId[0]._id == athleteDetail._id) {
                            this.athleteDetail['allertReportId'] = allergy._id
                            this.athleteDetail['allergyPics'] = allergy.details.illness ? allergy.details.illness.pics : []
                            this.athleteDetail['allergySummary'] = allergy.details.illness ? allergy.details.illness.summery : ""
                            this.athleteDetail['allergyDescription'] = allergy.details.illness ? allergy.details.illness.desc : ""
                            this.athleteDetail['injurySummary'] = allergy.details.injury ? allergy.details.injury.summery : ""
                            this.athleteDetail['injuryDescription'] = allergy.details.injury ? allergy.details.injury.desc : ""
                        }
                    });
                }
            )

        }
        else {
            if (athleteDetail.user[0].illness) {
                this.athleteDetail['allergySummary'] = athleteDetail.user[0].illness.illness ? athleteDetail.user[0].illness.illness.summery : ""
                this.athleteDetail['allergyDescription'] = athleteDetail.user[0].illness.illness ? athleteDetail.user[0].illness.illness.desc : ""
                this.athleteDetail['injurySummary'] = athleteDetail.user[0].illness.injury ? athleteDetail.user[0].illness.injury.summery : ""
                this.athleteDetail['injuryDescription'] = athleteDetail.user[0].illness.injury ? athleteDetail.user[0].illness.injury.desc : ""
                this.athleteDetail['allergyPics'] = athleteDetail.user[0].illness.illness ? athleteDetail.user[0].illness.illness.pics : []
            }
        }

        setTimeout(() => {
            this.onTextAreaChange('illness', athleteDetail.user[0].illness ? athleteDetail.user[0].illness.illness : null);
            this.onTextAreaChange('injuries', athleteDetail.user[0].injuries);
            this.onTextAreaChange('adminNotes', athleteDetail.user[0].adminNotes);
        }, 500);

        this.athleteDetail.deactivateReason = this.athleteDetail.deactivateReason;
        //console.log(this.param)
        // if( this.param.status == 'unapproved'){
        //     this.athleteDetail.isRegisterd = false;
        // }
        if (this.param.status == 'deReq') {
            this.athleteDetail.isDeactivaeReq = true;
        }

        this.dte_dob = { jsdate: new Date(this.athleteDetail.dob) };
        this.calculateAge(false)
        this.startingDate = moment(this.athleteDetail.createdAt).format("DD/MM/YYYY")
        //this.getImageUrl(athleteDetail.profilePicId);
        this.listLoader = false
        this.athleteDetailTabChange();
        this.getTeamsForCurrentUser();
    }
    page(event) {

    }
    checkParent(Contactsobj) {

        if (Contactsobj.typeOfContact[0] == "PARENT" && this.paramStatus != 'inactive') {
            const result = this.athleteDetail.parents.filter((obj) => (obj.email == Contactsobj.email))
            return result.length > 0 ? true : false
        }
        else {
            return false;
        }

    }
    validatePreapprovalRequest() {
        if (!_.isBoolean(this.athleteDetail.filledAASCFParticipantWaiverForm)) {
            this.showErrorMessage("Please choose AASCF Waiver")
            return false
        }
        else if (!_.isBoolean(this.athleteDetail.filledAthleteMembershipForm)) {
            this.showErrorMessage("Please choose AASCF Membership")
            return false
        }
        else if (!_.isBoolean(this.athleteDetail.attendancePolicy)) {
            this.showErrorMessage("Please choose Attendance Policy")
            return false
        }
        else if (!_.isBoolean(this.athleteDetail.invoice)) {
            this.showErrorMessage("Please choose Invoice")
            return false
        }
        else if (!_.isBoolean(this.athleteDetail.payment)) {
            this.showErrorMessage("Please choose Payment")
            return false
        }
        return true
    }
}


