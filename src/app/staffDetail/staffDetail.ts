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


@Component({
    selector: 'staffDetail',
    templateUrl: './staffDetail.html',
    styleUrls: ['./staffDetail.scss']
})

export class StaffDetailComponent {
    rootUrl: string = environment.apiHost;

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
    tabListArr: any = ['Teams', 'Classes', 'Upcoming Events', 'Absence Requests', 'Attendance', 'Family Unit'];
    tabsDisabledForPendingCoach: any = ['Upcoming Events', 'Absence Requests', 'Attendance', 'Family Unit'];
    staffDetail: any;
    coachLevel: string = 'coach';
    headerLabel: string = 'Coach';
    toEnableEditLink: any = [0, 3];
    alreadySelectedTeam: any = [];
    formData: any = [];
    loading: boolean = false;
    listLoader: boolean = false;
    staffAttachments: any = [];
    selectedFilter: any = "false";
    selectedFilter2: any = "false";
    @ViewChild(AbsenceReqModel) absenceReqModel: AbsenceReqModel;
    @ViewChild(NewFamilyModel) newFamilyModel: NewFamilyModel;
    contractFiles: any = [];
    dateFilterApplied: boolean;
    fromDate: any;
    toDate: any;
    usasf_exp: Date;
    buildingSkillLevels: { level: string; value: string; active: boolean; }[];
    tumblingLevels: { level: string; value: string; active: boolean; }[];
    WCCExpDate: Date;
    FirstAidExpDate: Date;
    @ViewChild('myTable') table: any;
    filterForAddingClass = {
        "searchKey": "",
        "sort": [
            ""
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
                    "key": "type.name",
                    "value": 'Class'
                }
            ],
            "rangeFilter": []
        }
    };

    filterForAddingEvents = {
        "searchKey": "",
        "sort": [
            ""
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
                }
            ],
            "rangeFilter": []
        }
    };

    constructor(public loginService: loginService, private CalenderService: CalenderService, private router: Router, private route: ActivatedRoute, public snackBar: MdSnackBar, private _location: Location, private SettingService: SettingService, private toastr: ToastsManager, private staffService: StaffService, private ErrorshowService: ErrorshowService, private AthleteService: AthleteService) {
        this.errorMap = new MapService();

    }

    ngOnInit() {

        $('.mat-list-item').removeClass('open');  // remoce active class
        $('.Staff_state').addClass('open');  // set active route class

        this.staffDetail = {};
        this.route.params.subscribe(params =>
            this.param = params);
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
                            label: 'Action',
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
                            label: 'Attendance %',
                            key: 'pcent',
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
                            label: 'Action',
                            key: 'deleteAction',
                            width: 30
                        },
                    ]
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
        this.getInitialData();

        console.log('this.selectedTabIndx ', this.selectedTabIndx);
        this.logAmplitudeEvent('ADMIN_STAFF_DETAIL_VISIT');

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
        this.getStaffData(this.param.athleteId);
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

    getStaffDetail(staffDet) {
        // let staffDet = JSON.parse(localStorage.getItem('currentData'));
        // console.log('staffDet', staffDet, this.param);

        this.staffDetail = {
            "_id": staffDet._id,
            "firstName": staffDet.firstName,
            "lastName": staffDet.lastName,
            "gender": staffDet.gender,
            "isRegisterd": staffDet.isRegisterd,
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
            "illness": staffDet.illness,
            "injuries": staffDet.injuries,
            "isDeactivaeReq": false,
            "deactivateReason": "I would like to take a break",
            "isVerified": staffDet.isRegisterd,
            "WCCImageIds": staffDet.WCCImageIds,
            "WCCExpDate": staffDet.WCCExpDate,
            "WCCId": staffDet.WCCId,
            "FirstAidImageIds": staffDet.FirstAidImageIds,
            "FirstAidExpDate": staffDet.FirstAidExpDate,
            "FirstAidId": staffDet.FirstAidId,
            "prefTeams": staffDet.prefTeamIds,
            "prefClasses": staffDet.prefClassIds,
            "levelBuilding": staffDet.prefUSAFLevelBuildingSkills,
            "levelTumbling": staffDet.prefUSAFLevelTumbling
        };

        this.buildingSkillLevels = [
            { level: '1', value: '1', active: false }, { level: '2', value: '2', active: false }, { level: '3', value: '3', active: false },
            { level: '4', value: '4', active: false }, { level: '5', value: '5', active: false }
        ];

        this.tumblingLevels = [
            { level: '1', value: '1', active: false }, { level: '2', value: '2', active: false }, { level: '3', value: '3', active: false },
            { level: '4', value: '4', active: false }, { level: '5', value: '5', active: false }
        ];

        console.log('this.staffDetail', this.staffDetail.WCCImageIds);
        staffDet.parentsContact = staffDet.parentsContact ? staffDet.parentsContact : [];
        staffDet.emergencyContact = staffDet.emergencyContact ? staffDet.emergencyContact : [];
        this.staffDetail.contacts = staffDet.parentsContact.concat(staffDet.emergencyContact),

            staffDet.WCCImageIds = staffDet.WCCImageIds ? staffDet.WCCImageIds : [];
        staffDet.FirstAidImageId = staffDet.FirstAidImageId ? staffDet.FirstAidImageId : [];
        this.staffAttachments = staffDet.WCCImageIds.concat(staffDet.FirstAidImageIds);
        console.log(this.param, this.staffAttachments)

        if (this.param.status == 'deReq') {
            this.staffDetail.isDeactivaeReq = true;
        }

        this.dte_dob = new Date(this.staffDetail.dob);
        this.usasf_exp = new Date(this.staffDetail.USASFExpDate)
        this.WCCExpDate = new Date(this.staffDetail.WCCExpDate)
        this.FirstAidExpDate = new Date(this.staffDetail.FirstAidExpDate)
        this.listLoader = false
        this.staffDetailTabChange();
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

    upadateBasicInfo(e, athlete) {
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
            dob: moment(this.dte_dob).format("YYYY-MM-DD"),//this.staffDetail.dob,
            gender: this.staffDetail.gender,
            address: {
                addressLine1: this.staffDetail.addressLine1,
                addressLine2: this.staffDetail.addressLine2,
                subUrbn: this.staffDetail.subUrbn,
                postalCode: this.staffDetail.postalCode
            },
            illness: this.staffDetail.illness,
            injuries: this.staffDetail.injuries
        };
        removeNull(basicData)
        this.logAmplitudeEvent('ADMIN_STAFF_UPDATE');
        this.AthleteService.upadateBasicInfo(basicData).subscribe(res => {
            this.ErrorshowService.showRespMesg(res)
        }, err => {
            this.ErrorshowService.showRespMesg(JSON.parse(err._body))
        })

    };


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
                },
                {
                    label: 'Class Name',
                    key: 'tittle'
                }
            ];
        }
        this.getMoreRecords(init);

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
    getMoreRecords(event) {
        // console.log(event);
        // event.offset = event.offset + 1;
        // this.filterQuery.pagination.index = (event.offset - 1) * this.filterQuery.pagination.limit;
        // console.log("count", this.filterQuery);
        this.drawAgain = false;
        this.tabsDisabled = true;
        this.fetch((data) => {
            // const start = this.filterQuery.pagination.index
            // const end = start + this.filterQuery.pagination.limit;
            var rows = [];
            this.totalCount = data.length;
            //  console.log('totalCount', this.totalCount);
            if (data && data.length > 0) {
                let tempArr = [];
                if (this.selectedTabIndx == 4) {
                    data.forEach(dataObj => {
                        console.log('dattaobj', dataObj.event[0]);
                        dataObj['eventId'] = dataObj.event[0]._id;
                    });
                    console.log('datatata check', data);
                    // let dataObj= _.groupBy(data,{event._id})
                    let groupByValues = _.groupBy(data, function (obj) { return obj['eventId'] });
                    console.log('groupbyvalues', groupByValues);
                    // console.log('object kye values',Object.keys())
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
                        inc++;
                    }
                    rows = tempArr;
                }
                else {
                    // for (let i = start; i < end; i++) {
                    //     if (data[i]) {
                    //         data[i]['setindex'] = rows.length + 1;
                    //         if (this.selectedTabIndx == 1 || this.selectedTabIndx == 2) {
                    //             if (data[i].type) {
                    //                 data[i].type = data[i].type[0] ? data[i].type[0].name : '';
                    //             }
                    //             if (data[i].dates) {
                    //                 data[i].date = data[i].dates[0] ? data[i].dates[0].from + " - " + data[i].dates[0].to : '';
                    //             }
                    //             if (data[i].teams) {
                    //                 data[i].team = data[i].teams[0] ? data[i].teams[0].name : '';
                    //             }
                    //             if (data[i].dates) {
                    //                 data[i].from = data[i].dates[0] ? data[i].dates[0].from : '';
                    //             }
                    //             if (data[i].dates) {
                    //                 data[i].to = data[i].dates[0] ? data[i].dates[0].to : '';
                    //             }
                    //             if (data[i].timeFrom && data[i].timeTo) {
                    //                 data[i].time = data[i].timeFrom + " - " + data[i].timeTo;
                    //             }
                    //         }
                    //         rows[i] = data[i];
                    //     }
                    // }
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
                                    data.team = data.teams[0] ? data.teams[0].name : '';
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

    openDocument(id) {
        window.open(this.getImageUrl(id));
    }

    fetch(cb) {
        console.log('this.selectedTabIndx', this.selectedTabIndx, this.filterQuery);
        this.drawAgain = false;
        if (!this.staffDetail.isRegisterd) {
            if (this.selectedTabIndx == 0) {
                cb(this.staffDetail.prefTeams);
            }
            else if (this.selectedTabIndx == 1) {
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

    changeStatusTrue(event) {
        this.listLoader = true;
        console.log('event', event);
        let req = {
            "userId": this.staffDetail._id,
            "isApprove": true
        }
        this.logAmplitudeEvent('ADMIN_STAFF_APPROVE');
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
        console.log('dte_dob', this.dte_dob);
        var dateOfBirth = new Date(this.dte_dob);
        var dateToCalculate = new Date();
        var calculateYear = dateToCalculate.getFullYear();
        var calculateMonth = dateToCalculate.getMonth();
        var calculateDay = dateToCalculate.getDate();

        var birthYear = dateOfBirth.getFullYear();
        var birthMonth = dateOfBirth.getMonth();
        var birthDay = dateOfBirth.getDate();

        var age = calculateYear - birthYear;
        var ageMonth = calculateMonth - birthMonth;
        var ageDay = calculateDay - birthDay;
        var gotAge;

        if (ageMonth < 0 || (ageMonth == 0 && ageDay < 0)) {
            age = age - 1;
        }
        console.log('calculateAge', age)
        this.staffDetail.age = Math.floor(age);;
        //this.onChangeValue();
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
        console.log('arr', res);
        this.staffDetail.mappedLocation = res;
        //this.onChangeValue();
    }

    fileUpload1(res) {
        console.log('res 1 ', res);
        this.contractFiles.push(res.target.files[0].name);
        //this.onChangeValue();
    }

    deleteContarctfile(i, file) {
        this.contractFiles.splice(i, 1);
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
        this.logAmplitudeEvent('ADMIN_ATHLET_CONTACT_EDIT');
        this.AthleteService.editContact(req).subscribe(
            data => {
                this.staffDetail.contacts[contact.uIndx] = contact;
                this.getStaffData(this.param.athleteId, false);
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
        this.logAmplitudeEvent('ADMIN_ATHLET_CONTACT_ADD');
        this.AthleteService.addContact(req).subscribe(
            data => {
                this.staffDetail.contacts.push(contact)
                this.getStaffData(this.param.athleteId, false);
            }, err => {
                this.ErrorshowService.showRespMesg(JSON.parse(err._body))
            }
        )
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
        var init = {
            offset: 0
        };
        this.getMoreRecords(init)
        console.log("Added to class(es)");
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
                        reject(JSON.parse(error._body));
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
        var init = {
            offset: 0
        };
        this.getMoreRecords(init)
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
                    reject(JSON.parse(err._body));
                    this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                })
            }
            catch (e) {
                console.log("Coach update error " + e);
            }
        });
    }

    async deleteStaffFromTeam(teamToRemove) {
        this.drawAgain = false;
        let reqObj = {
            "teamId": teamToRemove._id,
            "coachesIds": [
                this.staffDetail._id
            ]
        }
        await this.deleteStaffFromTeams(reqObj);
        var init = {
            offset: 0
        };
        this.getMoreRecords(init)
    }

    resetPass() {

        let requestObject = {
            "email": this.staffDetail.email
        }
        this.loginService.forgotPassword(requestObject).subscribe(
            data => {
                if (data.statusCode == '200') {
                    this.snackBar.open('Password has been successfully sent to the registered Email ID', '', {
                        duration: 3000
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
    }
}

