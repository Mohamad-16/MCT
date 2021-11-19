import { Component, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { MapService } from '../services/errMapServices/errMapService';
import { MESSAGES } from "../services/messages/messages.services";
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { AbsenceReqModel } from "../shared/dialouges/adsence_approvNreject/approvRejectDialouge";
import { ExportFile } from "../shared/export/exportDialogue"
import { CasualClassBookingModel } from "../shared/dialouges/casualClassBooking/casualClassBookingDialogue";
import { NewFamilyModel } from "../shared/newFamily/newFamilyDialouge";
import { MdSnackBar } from '@angular/material';
import * as $ from "jquery";
import { SettingService } from '../services/settingService';
import { ErrorshowService } from '../services/error_show.service';
import { TeamService } from '../services/team.service';
import { ToastsManager } from 'ng2-toastr';
import * as moment from "moment";
import 'rxjs/Rx';
import { Observable } from 'rxjs';
import * as _ from 'underscore';
import { AthleteService } from '../services/athleteService';
import { getName } from 'app/shared/utilities/utils';
import { LocationRefreshService } from 'app/services/locationRefreshService';

@Component({
    selector: 'athelete',
    templateUrl: './athlete.html',
    styleUrls: ['./athlete.scss']
})

export class AthleteComponent implements OnDestroy {
    listLoader = false;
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
    currentPage: any = 0;
    rowsNumber: number = 0;
    // curPage : number = 0;
    offset: number = 0;
    selected: any = [];
    setValueDialogue: any;
    filterData: any;
    frmdte = moment(new Date()).format('LT');
    todte = moment(new Date()).add(1000000, 'milliseconds').format('LT');
    fromdateFilter: any;
    todateFileter: any;
    intialEvent: any = {
        page: 1
    }
    page: number = 1;
    addLocFilter: any
    locFilter: any
    historyLocFilter: any
    fromDate: any;
    toDate: any;
    @ViewChild(NgxDatatableModule) datatable;
    @ViewChild(AbsenceReqModel) absenceReqModel: AbsenceReqModel;
    @ViewChild(CasualClassBookingModel) casualClassBookingModel: CasualClassBookingModel;
    @ViewChild(NewFamilyModel) newFamilyModel: NewFamilyModel;
    @ViewChild('myTable') myTable;
    @ViewChild('searchText') searchText: ElementRef;
    @ViewChild('allergyExport') exportAllergyModel: ExportFile
    filterApplied: boolean;
    currentRowLimit = 50 // Default number of rows per page as per client's requirement
    casualClassSort: string[];
    seasonId;
    seasonName;
    seasonData;
    currentSeason;
    hideSeasonFilter: boolean = false;
    filterQuery1: { "searchKey": string; };
    historyFilter: any;
    itemsPropToSort: any = ["firstName", "filledAASCFParticipantWaiverForm", "filledAthleteMembershipForm", "payment", "invoice", "user.firstName", 'bookingDate', 'userId.firstName', 'event.tittle'];
    exportResult: any = [];
    idArray: any = [];
    hidePreRegTab: boolean;
    subscription

    constructor(private TeamService: TeamService, private locationRefreshService: LocationRefreshService, public toastr: ToastsManager, public ErrorshowService: ErrorshowService, private SettingService: SettingService, private router: Router, public snackBar: MdSnackBar, private AthleteService: AthleteService) {
        this.errorMap = new MapService();
        this.subscription = this.locationRefreshService.getRefresh().subscribe(message => {
            console.log("Refresh");
            this.refreshList();
        })
    }
    ngOnDestroy() {
        this.subscription.unsubscribe()
    }
    ngOnInit() {

        Observable.fromEvent(this.searchText.nativeElement, 'keyup')
            // get value
            .map((evt: any) => evt.target.value)
            // text length must be > 2 chars
            //.filter(res => res.length > 2)
            // emit after 1s of silence
            .debounceTime(500)
            // emit only if data changes since the last emit       
            .distinctUntilChanged()
            // subscription
            .subscribe((text: string) => this.callSearchFunc(text));
        setTimeout(() => {
            $('.mat-list-item').removeClass('open');  // remoce active class
            $('.athelete_state').addClass('open');// add open class
        }, 1000)
        this.metaJsonfile = [
            'getAtheletList',
            'getAtheletList',
            'getHistoryList',
            'getAtheletList',
            'getPreApprovalList',
            'getAtheletList',
            'getCasualClassBookingList',
            'getInjuryReport',
            'getAthletAbsentList',
            'getAllergiesList',
            'getScopeChangeRequests',

        ]
        this.globalColumnList = [
            {
                label: '#',
                key: 'setindex',
                width: 60,
                //dynamicClass: 'width60px'
            },
            // {
            //     label: 'ID',
            //     key: '_id',
            //     width: 40
            // },
            {
                label: 'Name',
                key: 'name',
                prop: 'firstName'
            },
            {
                label: 'Contact',
                key: 'contact',
                prop: 'contact'
            },
            // {
            //     label: 'Primary Parent',
            //     key:'primaryParent'
            // },
            {
                label: 'Emergency Contact',
                key: 'emgContact'
            },
            // {
            //     label: 'Emergency Contact Name',
            //     key:'emergencyContactName'
            // },
            //
            // {
            //     label: 'Emergency Contact',
            //     key:'emergencyContact'
            // },
            {
                label: 'Location',
                key: 'prefLocationId'
            },
            {
                label: 'Status',
                key: 'status',
                width: 120,
                dynamicClass: 'text-center'
            },
            // {
            //     label: 'Active/Inactive',
            //     key:'activeInactive'
            // },
            // {
            //     label : 'Form status',
            //     key:'formStatus'
            // }
            {
                label: 'AASCF Waiver',
                key: 'aascfWaiver',
                dynamicClass: 'text-center',
                sortable: true,
                prop: 'filledAASCFParticipantWaiverForm'
            },
            {
                label: 'AASCF Membership',
                key: 'aascfMembership',
                dynamicClass: 'text-center',
                sortable: true,
                prop: 'filledAthleteMembershipForm'
            },
            {
                label: 'Invoiced',
                key: 'invoiced',
                dynamicClass: 'text-center',
                prop: 'invoice'
            },
            {
                label: 'Payment Set Up',
                key: 'paymentSetUp',
                dynamicClass: 'text-center',
                prop: 'payment'
            },
            {
                label: 'Active On',
                key: 'activeOn',
                dynamicClass: 'text-center',
                prop: 'activatedDate'
            },
            {
                label: 'Type',
                key: 'type',
                dynamicClass: 'text-center',
                prop: 'isChild'
            }
        ];
        this.filterQuery = {

            "searchKey": "",

            "sort": ["+firstName", "-createdAt"],
            "pagination": {
                "page": 0,
                "limit": this.currentRowLimit//10
            },
            //     "filters": {
            //         "type": "BOTH",
            //         "valueFilters": [

            //         ],
            //         "rangeFilter": []
            //     }

        };
        // commented below as multiple places had same code
        // if (this.selectedTabIndx != 2 && this.selectedTabIndx != 7) {
        //     var obj = {
        //         "key": "scopes",
        //         "value": "ATHLET"
        //     }
        //     this.filterQuery.filters.valueFilters.push(obj)
        // }
        // if (this.addLocFilter && this.selectedTabIndx != 7)  {
        //     if (this.selectedTabIndx != 2) {
        //         this.filterQuery.filters.valueFilters.push(this.locFilter)
        //     }
        //     else {
        //         this.filterQuery.filters.valueFilters.push(this.historyLocFilter)
        //     }
        // }

        this.columnList = this.globalColumnList;

        if (localStorage.getItem('atheleteTabIdx')) {
            this.selectedTabIndx = +localStorage.getItem('atheleteTabIdx');
        }
        this.onChangeTab();
        this.getSeasonsList();
    }
    /*  modified Hareesh */
    showPicker = false;
    showPickerTo = false
    // myDate = moment(new Date()).format('LT');
    showDate = false;
    showDateTo = false
    showTime = true;
    showTimeTo = true;
    showClear = false;
    showNow = false;
    closeButton: any = { show: false, label: 'Close Me!', cssClass: 'btn btn-sm btn-primary' };



    getSeasonsList(): void {
        this.loading = true;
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
                "-startDate"
            ]
        }
        this.SettingService.getSeasonDatesList(filters).subscribe(res => {
            this.loading = false;
            if (res && res['result'] && res['result']['data']) {
                this.seasonData = res['result']['data'];
                let selectedSeasonId = localStorage.getItem('selectedSeasonId')
                this.currentSeason = this.seasonData.filter(val => val.isActive == true)
                let lcoalSeasonValue = localStorage.getItem('selectedSeasonId')
                if (!lcoalSeasonValue && this.currentSeason && this.currentSeason[0].isActive) {
                    this.seasonId = this.currentSeason[0]._id
                    this.seasonName = this.currentSeason[0]._id
                    this.filterQuery.filters.valueFilters = [{
                        'key': 'season',
                        'value': this.currentSeason[0]._id
                    }]
                }
                else if (selectedSeasonId != 'All Season') {
                    this.seasonId = selectedSeasonId
                    this.seasonName = selectedSeasonId
                    this.filterQuery.filters.valueFilters = [{
                        'key': 'season',
                        'value': selectedSeasonId
                    }]
                } else {
                    this.seasonId = 'All Season';
                    this.seasonName = 'All Season';
                }
                if (this.seasonData && this.seasonData.length == 0) {
                    this.seasonId = 'All Season';
                }
                localStorage.setItem('selectedSeasonId', this.seasonId)
                console.log("season,this.seasonData.length", this.seasonData.length, this.seasonId);

                this.refreshList()
            }
        }, err => {

            //console.log("err++", err)
            this.loading = false;
            let showerror = JSON.parse(err._body);
            this.ErrorshowService.Showerror(showerror);
        });
    }



    changeSeason(seasonIdVal) {
        localStorage.setItem('selectedSeasonId', seasonIdVal)
        if (seasonIdVal != 'All Season') {
            this.seasonId = seasonIdVal
        } else {
            this.seasonId = '';
            //this.seasonId = 'All Season';
        }
        console.log(seasonIdVal);

        let init = {
            offset: 0
        };
        this.getMoreRecords(init);
    }



    onTogglePicker() {
        if (this.showPicker === false) {
            this.showPicker = true;
        }
    }
    callSearchFunc(text) {

        if (text != "") {
            localStorage.removeItem('searchKeyOfAthlete')
            this.filterQuery.searchKey = text;
            localStorage.setItem("searchKeyOfAthlete", text);
        }
        else {
            localStorage.removeItem('searchKeyOfAthlete')
            delete this.filterQuery.searchKey
        }
        // this.getInitialData();
        // this.getInitialData(this.filterQuery);
        let init = {
            offset: 0,
            searchKey: text
        };
        this.getMoreRecords(init);

    }

    searchKey(event) {
        //console.log('event', event.target.value);
    }

    onRowLimitChange(value) {
        this.currentRowLimit = +value
        this.onChangeTab();
    }

    getMoreRecords(event): void {
        this.addLocFilter = localStorage.getItem("locationName") !== "All Club" ? localStorage.getItem("locationName") : false;
        this.locFilter = {
            "key": "prefLocationId._id",
            "value": localStorage.getItem("locationName")
        };
        this.historyLocFilter = {
            "key": "user.prefLocationId._id",
            "value": localStorage.getItem("locationName")
        };
        if (localStorage.getItem('searchKeyOfAthlete')) {
            event.searchKey = localStorage.getItem('searchKeyOfAthlete');
            this.searchText.nativeElement.value = localStorage.getItem('searchKeyOfAthlete');
        }
        this.listLoader = true;
        //console.log(event.searchKey)
        var offsetValue = event.offset
        offsetValue = offsetValue + 1
        this.filterQuery = {
            "searchKey": event.searchKey,
            "sort": this.filterQuery.sort,
            "pagination": {
                "page": 0,
                "limit": this.currentRowLimit//10
            },
            "filters": {
                "type": "BOTH",
                "valueFilters": [

                ],
                "rangeFilter": []
            }

        };
        if (this.selectedTabIndx != 2 && this.selectedTabIndx != 7) {
            var obj = {
                "key": "scopes",
                "value": "ATHLET"
            }
            this.filterQuery.filters.valueFilters.push(obj)
        }
        // note commented below as multiple places had same code 
        // if (this.addLocFilter && this.selectedTabIndx != 7) {
        //     if (this.selectedTabIndx != 2) {
        //         this.filterQuery.filters.valueFilters.push(this.locFilter)
        //     }
        //     else {
        //         this.filterQuery.filters.valueFilters.push(this.historyLocFilter)
        //     }
        // }
        let selectedSeasonId = localStorage.getItem('selectedSeasonId');
        if ([0, 1, 2, 3, 5].includes(this.selectedTabIndx) && selectedSeasonId && selectedSeasonId != 'All Season' && _.isEmpty(this.seasonId)) {
            let obj = {
                'key': 'currentSeason',
                'value': selectedSeasonId
            }
            this.filterQuery.filters['valueFilters'].push(obj);
        }
        if ([7, 8].includes(this.selectedTabIndx) && selectedSeasonId && selectedSeasonId != 'All Season' && _.isEmpty(this.seasonId)) {
            let obj = {
                'key': 'season',
                'value': selectedSeasonId
            }
            this.filterQuery.filters['valueFilters'].push(obj);
        }
        this.filterQuery.pagination.index = (offsetValue - 1) * this.filterQuery.pagination.limit;
        this.filterQuery.pagination.page = event.offset;

        this.fetch(async (res) => {
            let data = res.data;

            for (let i = 0; i < data.length; i++) {
                if (data[i]) {


                    if (this.selectedTabIndx == 4) {
                        const target = data[i].user[0];
                        const source = data[i]
                        data[i] = Object.assign(target, source);
                        //console.log(this.seasonData)
                        this.seasonData.filter((season) => {
                            if (season._id === data[i].season) {
                                data[i]['startDate'] = season.startDate
                                data[i]['endDate'] = season.endDate
                            }
                        })
                        // //console.log("data[i]", data[i]['startDate'], data[i]['endDate'])
                    }

                    data[i]['setindex'] = i + this.filterQuery.pagination.index + 1;
                    if (Array.isArray(data[i].emergencyContact) && data[i].emergencyContact.length > 0) {
                        data[i]['emgContact'] = data[i].emergencyContact[0].phone
                    }

                    data[i]['name'] = getName(data[i])
                    data[i]['aascfWaiver'] = data[i]['filledAASCFParticipantWaiverForm'] ? "Submitted" : "Not Submitted"
                    data[i]['aascfMembership'] = data[i]['filledAthleteMembershipForm'] ? "Submitted" : "Not Submitted"
                    data[i]['invoiced'] = data[i]['invoice'] ? "Yes" : "No"
                    data[i]['isRegPaid'] = data[i]['isRegPaid'] ? "Yes" : "No"
                    data[i]['paymentSetUp'] = data[i]['payment'] ? "Yes" : "No"
                    data[i]['activeOn'] = data[i]['activatedDate']
                    data[i]['fromPreRegistration'] = data[i]['fromPreRegistration'] ? 'Yes' : 'No'
                    if ([0, 1, 2, 3, 5, 10, 4].includes(this.selectedTabIndx)) {
                        var scopes = Array.isArray(data[i].scopes) ? data[i].scopes : data[i].user ? (data[i].user[0].scopes ? data[i].user[0].scopes : []) : []

                        if (scopes.includes("ATHLET") && scopes.includes("COACH")) {
                            data[i]['type'] = "Athlete / Staff"
                        }
                        else if (data[i].isChild) {
                            data[i]['type'] = "Child Athlete"
                        }
                        else if (scopes.includes("COACH")) {
                            data[i]['type'] = "Staff"
                        }
                        else {
                            data[i]['type'] = "Athlete"
                        }
                    }
                    if (this.selectedTabIndx == 2) {
                        if (Array.isArray(data[i].user[0].emergencyContact) && data[i].user[0].emergencyContact.length > 0) {
                            data[i]['emgContact'] = data[i].user[0].emergencyContact[0].phone
                        }
                        data[i]['contact'] = data[i].user[0].contact
                    }
                    if (this.selectedTabIndx == 6) {
                        let user = data[i].userId[0]
                        let event = data[i].event[0]
                        data[i]['name'] = user.firstName + " " + user.lastName
                        data[i]['contact'] = user.contact
                        data[i]['emgContact'] = user.emergencyContact.length > 0 ?
                            user.emergencyContact.map((contact) => { return contact.phone }).join(", ") :
                            (user.parentsContact.length > 0 ? user.parentsContact.map((contact) => { return contact.phone }).join(", ") : "No Contacts")
                        data[i]['className'] = event.tittle
                        data[i]['classType'] = event.subType.length > 0 ? event.subType[0].name : ""
                        data[i]['classDate'] = moment(data[i].bookingDate).format("DD MMM YYYY")
                        data[i]['classTime'] = event.timeFrom
                    }
                    if (this.selectedTabIndx == 10) {
                        let user = data[i].user[0]
                        if (Array.isArray(user.emergencyContact) && user.emergencyContact.length > 0) {
                            data[i]['emgContact'] = user.emergencyContact[0].phone
                        }
                        data[i]['contact'] = user.contact
                        data[i]['userID'] = user._id

                    }
                    if (this.selectedTabIndx == 9) {
                        let user = data[i].athleteId[0]
                        data[i]['firstName'] = user.firstName
                        data[i]['lastName'] = user.lastName
                        data[i]['dob'] = user.dob
                        data[i]['prefLocationId'] = user.prefLocationId

                        if (Array.isArray(user.emergencyContact) && user.emergencyContact.length > 0) {
                            data[i]['emgContactName'] = user.emergencyContact[0].name
                            data[i]['emgContact'] = user.emergencyContact[0].phone
                            data[i]['emgMail'] = user.emergencyContact[0].email
                        }
                        if (data[i].details) {
                            data[i]['allergySummary'] = data[i].details.illness ? data[i].details.illness.summery : ""
                            data[i]['injurySummary'] = data[i].details.injury ? data[i].details.injury.summery : ""
                            data[i]['allergyDesc'] = data[i].details.illness ? data[i].details.illness.desc : ""
                            data[i]['injuryDesc'] = data[i].details.injury ? data[i].details.injury.desc : ""
                        }
                    }

                }
            };
            this.rows = data;

            if (res.pageInfo && res.pageInfo[0]) {
                this.totalCount = res.pageInfo[0].count;
                this.rowsNumber = res.pageInfo[0].count;
            } else {
                this.totalCount = 0;
            }

            this.onActivate({ page: this.filterQuery.pagination.page + 1 });
            this.listLoader = false;
        })
        // this.getTeamsOfUser(0)
    };

    sortCallback(sortInfo: { sorts: { dir: string, prop: string }[], column: {}, prevValue: string, newValue: string }) {

        if (!_.isEmpty(sortInfo.sorts) && !_.isEmpty(sortInfo.sorts[0].prop)) {
            let sortProperty = sortInfo.sorts[0].prop
            if (_.isEmpty(sortInfo.prevValue) && (this.itemsPropToSort.includes(sortProperty))) {
                sortInfo.sorts[0].dir = 'desc'
            }
            let sortDirection = sortInfo.sorts[0].dir === 'asc' ? '+' : '-'

            this.filterQuery["sort"] = [`${sortDirection}${sortProperty}`]
            this.casualClassSort = [`${sortDirection}${sortProperty}`]
            let page = {
                offset: this.filterQuery.pagination.page
            };
            //this.myTable.onFooterPage({ page: this.filterQuery.pagination.page + 1 })
            this.getMoreRecords(page);
            //console.log("Sort Called", `${sortDirection}${sortProperty}`)
        }
    }

    async exportAllergyList() {
        this.selected.forEach(async (allergyData) => {
            let user = allergyData.athleteId[0]
            allergyData['prefTeamIds'] = await this.getTeamsOfUser(user._id)
        });
        this.exportAllergyModel.selectedRecords = this.selected
        this.exportAllergyModel.openExportModel()
    }

    getTeamsOfUser(userID) {
        let filter = {
            sort: [
                "+name"
            ],
            filters: {
                type: "VALUE",
                valueFilters: [{
                    key: "athlets._id",
                    value: userID
                }]
            }
        };
        return new Promise((resolve) => {
            try {
                this.TeamService.getTeamList(filter).subscribe(
                    data => {
                        if (data.result.data && data.result.data.length > 0) {
                            //console.log(data.result.data)
                            resolve(data.result.data)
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

    /*
      When ever the tab click this function in fired
      that call server respective data is getted
     */
    onChangeTab() {
        this.hideSeasonFilter = false;
        this.logAmplitudeEvent()
        localStorage.setItem('atheleteTabIdx', this.selectedTabIndx.toString())
        this.listLoader = true;
        // //console.log(this.selectedTabIndx);
        // //console.log(this.offset);
        this.drawAgain = false;
        this.currentPage = 0;
        this.offset = 0;
        this.selected = [];
        let init = {
            offset: 0
        };
        this.page = 1;
        this.filterQuery = {

            "sort": this.filterQuery.sort,
            "pagination": {
                "page": 0,
                "limit": this.currentRowLimit//10
            },
            "filters": {
                "type": "BOTH",
                "valueFilters": [

                ],
                "rangeFilter": []
            }
        };
        if (this.selectedTabIndx != 2) {
            var obj = {
                "key": "scopes",
                "value": "ATHLET"
            }
            this.filterQuery.filters.valueFilters.push(obj)
        }
        // Injury report
        if (this.selectedTabIndx == 7) {
            this.hideSeasonFilter = true;
            this.columnList = [];
            this.columnList = [
                {
                    key: "checkbox",
                    width: 60,
                    dynamicClass: 'width60px'
                },
                {
                    label: '#',
                    key: 'setindex',
                    width: 60,
                    dynamicClass: 'width60px'
                },
                // {
                //     label: 'ID',
                //     key: '_id',
                //     width: 40
                // },
                {
                    label: 'Name',
                    key: 'name',
                    prop: 'athlete.firstName'
                },
                {
                    label: 'Date of Injury',
                    key: 'date',
                    prop: 'date'
                },
                {
                    label: 'DOB',
                    key: 'dob',
                    prop: 'athlete.dob'
                },
                {
                    label: 'Age',
                    key: 'age',
                    // width: 10,
                    prop: 'athlete.dob'
                },
                {
                    label: 'Submitted By',
                    key: 'submittedBy',
                    prop: 'createdBy.firstName'
                }
            ];
        }
        // Active
        else if (this.selectedTabIndx == 1) {
            this.columnList = [];
            this.columnList = [
                {
                    key: "checkbox",
                    width: 60,
                    dynamicClass: 'width60px'
                },
                {
                    label: '#',
                    key: 'setindex',
                    width: 60,
                    dynamicClass: 'width60px'
                },
                // {
                //     label: 'ID',
                //     key: '_id',
                //     width: 40
                // },
                {
                    label: 'Name',
                    key: 'name',
                    prop: 'firstName',
                    dynamicClass: 'width200px',
                    width: 200
                },
                {
                    label: 'Contact',
                    key: 'contact',
                    prop: 'contact'
                },
                // {
                //     label: 'Primary Parent',
                //     key:'primaryParent'
                // },
                {
                    label: 'Emergency Contact',
                    key: 'emgContact'
                },
                // {
                //     label: 'Emergency Contact Name',
                //     key:'emergencyContactName'
                // },
                //
                // {
                //     label: 'Emergency Contact',
                //     key:'emergencyContact'
                // },
                {
                    label: 'Location',
                    key: 'prefLocationId'
                },
                {
                    label: 'Status',
                    key: 'status',
                    width: 120,
                    dynamicClass: 'text-center'
                },
                // {
                //     label: 'Active/Inactive',
                //     key: 'activeInactive'
                // },
                {
                    label: 'AASCF Waiver',
                    key: 'aascfWaiver',
                    dynamicClass: 'text-center',
                    sortable: true,
                    prop: 'filledAASCFParticipantWaiverForm'
                },
                {
                    label: 'AASCF Membership',
                    key: 'aascfMembership',
                    dynamicClass: 'text-center',
                    sortable: true,
                    prop: 'filledAthleteMembershipForm'
                },
                {
                    label: 'Invoiced',
                    key: 'invoiced',
                    dynamicClass: 'text-center',
                    prop: 'invoice'
                },
                {
                    label: 'Registration Payment',
                    key: 'isRegPaid',
                    dynamicClass: 'text-center',
                    prop: 'invoiisRegPaid'
                },
                {
                    label: 'Payment Set Up',
                    key: 'paymentSetUp',
                    dynamicClass: 'text-center',
                    prop: 'payment'
                },
                {
                    label: 'Active On',
                    key: 'activeOn',
                    dynamicClass: 'text-center',
                    prop: 'activatedDate'
                },
                {
                    label: 'Type',
                    key: 'type',
                    dynamicClass: 'text-center',
                    prop: 'isChild'
                },
                {
                    label: 'From Pre-Registration',
                    key: 'fromPreRegistration',
                    dynamicClass: 'text-center',
                    prop: 'fromPreRegistration',
                    width: 200
                },
            ];
        }
        // Inactive
        else if (this.selectedTabIndx == 2) {
            this.columnList = [];
            this.columnList = [
                {
                    key: "checkbox",
                    width: 60,
                    dynamicClass: 'width60px'
                },
                {
                    label: '#',
                    key: 'setindex',
                    width: 60,
                    dynamicClass: 'width60px'
                },
                // {
                //     label: 'ID',
                //     key: '_id',
                //     width: 40
                // },
                {
                    label: 'Name',
                    key: 'name',
                    prop: 'user.firstName',
                    dynamicClass: 'width200px',
                    width: 200
                },
                {
                    label: 'Contact',
                    key: 'contact',
                    prop: 'contact'
                },
                // {
                //     label: 'Primary Parent',
                //     key:'primaryParent'
                // },
                {
                    label: 'Emergency Contact',
                    key: 'emgContact'
                },
                // {
                //     label: 'Emergency Contact Name',
                //     key:'emergencyContactName'
                // },
                //
                // {
                //     label: 'Emergency Contact',
                //     key:'emergencyContact'
                // },
                {
                    label: 'Location',
                    key: 'prefLocationId'
                },
                {
                    label: 'Status',
                    key: 'status',
                    width: 120,
                    dynamicClass: 'text-center'
                },
                // {
                //     label: 'Active/Inactive',
                //     key:'activeInactive'
                // },
                // {
                //     label: 'AASCF Waiver',
                //     key: 'aascfWaiver',
                //     dynamicClass: 'text-center',
                //     sortable: true,
                //     prop: 'filledAASCFParticipantWaiverForm'
                // },
                // {
                //     label: 'AASCF Membership',
                //     key: 'aascfMembership',
                //     dynamicClass: 'text-center',
                //     sortable: true,
                //     prop: 'filledAthleteMembershipForm'
                // },
                // {
                //     label: 'Invoiced',
                //     key: 'invoiced',
                //     dynamicClass: 'text-center',
                //     prop: 'invoice'
                // },
                // {
                //     label: 'Payment Set Up',
                //     key: 'paymentSetUp',
                //     dynamicClass: 'text-center',
                //     prop: 'payment'
                // },
                // {
                //     label: 'Active On',
                //     key: 'activeOn',
                //     dynamicClass: 'text-center',
                //     prop: 'activatedDate'
                // },
                {
                    label: 'Type',
                    key: 'type',
                    dynamicClass: 'text-center',
                    prop: 'isChild'
                }
            ];
            if(this.selectedTabIndx == 2){
                this.filterQuery.sort = ["+user.firstName"]
            } 
        }
        // Dual account request
        else if (this.selectedTabIndx == 10) {
            this.columnList = [
                {
                    label: '#',
                    key: 'setindex',
                    width: 60,
                    dynamicClass: 'width60px'
                },
                // {
                //     label: 'ID',
                //     key: '_id',
                //     width: 40
                // },
                {
                    label: 'Name',
                    key: 'name',
                    prop: 'user.firstName'
                },
                {
                    label: 'Contact',
                    key: 'contact',
                    prop: 'user.contact'
                },
                // {
                //     label: 'Primary Parent',
                //     key:'primaryParent'
                // },
                {
                    label: 'Emergency Contact',
                    key: 'emgContact'
                },
                // {
                //     label: 'Emergency Contact Name',
                //     key:'emergencyContactName'
                // },
                //
                // {
                //     label: 'Emergency Contact',
                //     key:'emergencyContact'
                // },
                {
                    label: 'Location',
                    key: 'prefLocationId'
                },
                {
                    label: 'Status',
                    key: 'status',
                    // width: 30,
                    dynamicClass: 'text-center'
                },
                // {
                //     label: 'Active/Inactive',
                //     key:'activeInactive'
                // },
                // {
                //     label : 'Form status',
                //     key:'formStatus'
                // }
                {
                    label: 'AASCF Waiver',
                    key: 'aascfWaiver',
                    dynamicClass: 'text-center',
                    sortable: true,
                    prop: 'user.filledAASCFParticipantWaiverForm'
                },
                {
                    label: 'AASCF Membership',
                    key: 'aascfMembership',
                    dynamicClass: 'text-center',
                    sortable: true,
                    prop: 'user.filledAthleteMembershipForm'
                },
                // {
                //     label: 'Invoiced',
                //     key: 'invoiced',
                //     dynamicClass: 'text-center',
                //     prop: 'user.invoice'
                // },
                // {
                //     label: 'Payment Set Up',
                //     key: 'paymentSetUp',
                //     dynamicClass: 'text-center',
                //     prop: 'user.payment'
                // },
                // {
                //     label: 'Active On',
                //     key: 'user.activatedDate',
                //     dynamicClass: 'text-center',
                //     prop: 'user.activatedDate'
                // },
                {
                    label: 'Type',
                    key: 'type',
                    dynamicClass: 'text-center',
                    prop: 'user.isChild'
                }
            ];
        }
        // Pending
        else if (this.selectedTabIndx == 0) {
            this.columnList = [
                {
                    label: '#',
                    key: 'setindex',
                    width: 60,
                    dynamicClass: 'width60px'
                },
                // {
                //     label: 'ID',
                //     key: '_id',
                //     width: 40
                // },
                {
                    label: 'Name',
                    key: 'name',
                    prop: 'firstName',
                    width: 200,
                    dynamicClass: 'width200px'
                },
                {
                    label: 'Contact',
                    key: 'contact',
                    prop: 'contact'
                },
                {
                    label: 'Emergency Contact',
                    key: 'emgContact'
                },
                {
                    label: 'Location',
                    key: 'prefLocationId'
                },
                {
                    label: 'Status',
                    key: 'status',
                    width: 120,
                    dynamicClass: 'text-center'
                },
                {
                    label: 'AASCF Waiver',
                    key: 'aascfWaiver',
                    dynamicClass: 'text-center',
                    sortable: true,
                    prop: 'filledAASCFParticipantWaiverForm'
                },
                {
                    label: 'AASCF Membership',
                    key: 'aascfMembership',
                    dynamicClass: 'text-center',
                    sortable: true,
                    prop: 'filledAthleteMembershipForm'
                },
                // {
                //     label: 'Invoiced',
                //     key: 'invoiced',
                //     dynamicClass: 'text-center',
                //     prop: 'user.invoice'
                // },
                // {
                //     label: 'Payment Set Up',
                //     key: 'paymentSetUp',
                //     dynamicClass: 'text-center',
                //     prop: 'user.payment'
                // },
                // {
                //     label: 'Active On',
                //     key: 'user.activatedDate',
                //     dynamicClass: 'text-center',
                //     prop: 'user.activatedDate'
                // },
                {
                    label: 'Type',
                    key: 'type',
                    dynamicClass: 'text-center',
                    prop: 'isChild'
                },
                {
                    label: 'From Pre-Registration',
                    key: 'fromPreRegistration',
                    dynamicClass: 'text-center',
                    prop: 'fromPreRegistration',
                    width: 200
                },
            ];
        }
        //pre-registration
        else if (this.selectedTabIndx == 4) {
            this.columnList = [
                {
                    label: '#',
                    key: 'setindex',
                    width: 60,
                    dynamicClass: 'width60px'
                },
                // {
                //     label: 'ID',
                //     key: '_id',
                //     width: 40
                // },
                {
                    label: 'Name',
                    key: 'name',
                    prop: 'firstName',
                    dynamicClass: 'width200px',
                    width: 200
                },
                {
                    label: 'Contact',
                    key: 'contact',
                    prop: 'contact'
                },
                {
                    label: 'Season Date',
                    key: 'dateRange',
                    width: 250
                },
                {
                    label: 'Location',
                    key: 'prefLocationId'
                },
                {
                    label: 'Status',
                    key: 'status',
                    // width: 30,
                    dynamicClass: 'text-center'
                },
                {
                    label: 'AASCF Waiver',
                    key: 'aascfWaiver',
                    dynamicClass: 'text-center',
                    sortable: true,
                    prop: 'filledAASCFParticipantWaiverForm'
                },
                {
                    label: 'AASCF Membership',
                    key: 'aascfMembership',
                    dynamicClass: 'text-center',
                    sortable: true,
                    prop: 'filledAthleteMembershipForm'
                },
                // {
                //     label: 'Invoiced',
                //     key: 'invoiced',
                //     dynamicClass: 'text-center',
                //     prop: 'user.invoice'
                // },
                // {
                //     label: 'Payment Set Up',
                //     key: 'paymentSetUp',
                //     dynamicClass: 'text-center',
                //     prop: 'user.payment'
                // },
                // {
                //     label: 'Active On',
                //     key: 'user.activatedDate',
                //     dynamicClass: 'text-center',
                //     prop: 'user.activatedDate'
                // },
                {
                    label: 'Type',
                    key: 'type',
                    dynamicClass: 'text-center',
                    prop: 'isChild'
                }
            ];
        }
        // Casual class bookings
        else if (this.selectedTabIndx == 6) {
            this.casualClassSort = []
            this.columnList = [];
            this.columnList = [
                {
                    key: "checkbox",
                    width: 60,
                    dynamicClass: 'width60px'
                },
                {
                    label: '#',
                    key: 'setindex',
                    width: 60,
                    dynamicClass: 'width60px'
                },
                {
                    label: 'Name',
                    key: 'name',
                    prop: 'userId.firstName',
                    dynamicClass: 'width200px',
                    width: 200
                },
                {
                    label: 'Contact',
                    key: 'contact',
                    prop: 'userId.contact'
                },
                {
                    label: 'Emergency Contact',
                    key: 'emgContact'
                },
                {
                    label: 'Class Name',
                    key: 'className',
                    prop: 'event.tittle'
                },
                {
                    label: 'Class Type',
                    key: 'classType',
                    prop: 'event.subType.name'
                },
                {
                    label: 'Date',
                    key: 'classDate',
                    prop: 'bookingDate',
                },
                {
                    label: '',
                    key: 'action'
                }


            ];
        }
        // Absence requests
        else if (this.selectedTabIndx == 8) {
            this.fromDate = undefined;
            this.toDate = undefined;
            this.columnList = [
                {
                    label: '#',
                    key: 'setindex',
                    width: 60,
                    dynamicClass: 'width60px'
                },
                // {
                //     label: 'ID',
                //     key: '_id',
                //     width: 40
                // },
                {
                    label: 'Name',
                    key: 'name',
                    prop: 'athlete.firstName'
                },
                {
                    label: 'Description',
                    key: 'desc',
                },
                // {
                //     label: 'Refering',
                //     key: 'refering'
                // },
                {
                    label: 'From',
                    key: 'from',
                    prop: 'from'
                },
                {
                    label: 'To',
                    key: 'to',
                    prop: 'to'
                },
                {
                    label: 'Created At',
                    key: 'createdAt',
                    prop: 'createdAt'
                },
                {
                    label: '',
                    key: 'action'
                }
            ];
        } 
        // Allergies/Past injuries
        else if (this.selectedTabIndx == 9) {
            this.hideSeasonFilter = true;
            this.columnList = [];
            this.columnList = [

                {
                    key: "checkbox",
                    width: 60,
                    dynamicClass: 'width60px'
                },
                {
                    label: '#',
                    key: 'setindex',
                    width: 60,
                    dynamicClass: 'width60px'
                },
                // {
                //     label: 'ID',
                //     key: 'id',
                //     width: 40
                // },
                {
                    label: 'Name',
                    key: 'name',
                    prop: 'athleteId.firstName'
                },
                {
                    label: 'Emergency contact',
                    key: 'emgContact'
                },
                {
                    label: 'Allergy / Condition Summary ',
                    key: 'allergySummary'
                },
                {
                    label: 'Past Injuries Summary ',
                    key: 'injurySummary'
                }

            ];
        }
        else {
            this.columnList = this.globalColumnList
        }
        this.onActivate(this.intialEvent);
        //this.getMoreRecords(init);
        this.drawAgain = true;
        this.myTable.onFooterPage({ page: 1 })
        // this.logAmplitudeEvent('ADMIN_ATHLET_LIST_VISIT');

    }

    //log amplitude event 
    logAmplitudeEvent(): void {
        let metaEvents = {
            0: "ATHLET_PENDING_VISIT",
            1: "ATHLET_ACTIVE_VISIT",
            2: "ATHLET_INACTIVE_VISIT",
            3: "ATHLET_REJECTED_VISIT",
            4: "ATHLET_PREAPPROVAL_REQ_VISIT",
            5: "ATHLET_CANCEL_MEMBERSHIP_REQ_VISIT",
            6: "ATHLET_CASUAL_CLASS_BOOKING_VISIT",
            7: "ATHLET_INURY_REP_VISIT",
            8: "ATHLET_ABSENCE_REQ_VISIT",
            9: "ATHLET_ALLERGIES_VISIT",
            10: "DUAL_ACCOUNT_STAFF_REQUEST_TO_ATHLET"
        }
        let amplitudeData = {
            eventName: metaEvents[this.selectedTabIndx],
            eventProperties: {}
        }
        this.ErrorshowService.logAmplitudeEvent(amplitudeData);
    };
    getCreatedByname(obj) {

        if (obj.createdBy) {
            let tempobj = obj.createdBy[0];
            if (tempobj) {
                return tempobj.firstName + ' ' + (tempobj.lastName ? tempobj.lastName : "");
            } else {
                return '';
            }
        } else {
            return '';
        }
    }
    getAthletDob(obj) {
        if (obj.athlete) {
            let tempobj = obj.athlete[0];
            if (tempobj) {
                return tempobj.dob;
            } else {
                return '';
            }
        } else {
            return '';
        }
    }
    getLocationList(obj) {
        let locationList = [];
        if (obj.prefLocationId) {
            obj.prefLocationId.forEach(obj => {
                locationList.push(obj.name);
            });
        }
        else if (obj.user) {
            let user = obj.user[0];
            if (user) {
                user.prefLocationId.forEach(obj => {
                    locationList.push(obj.name);
                });
            } else {
                return '';
            }
        }
        return locationList.join("\n");
    }
    getAthletAge(obj) {
        if (obj.athlete) {
            let tempobj = obj.athlete[0];
            if (tempobj) {
                let year;
                var now = moment(new Date()); //todays date
                var end = moment(tempobj.dob, 'YYYY-MM-DD'); // another date
                var duration = moment.duration(now.diff(end));
                year = duration.asYears();
                return parseInt(year);
            } else {
                return '';
            }
        } else {
            return '';
        }
    }
    doFilter() {
        this.filterApplied = true;
        var init = {
            offset: 0
        };
        this.listLoader = true;
        this.getMoreRecords(init);
    }

    fetch(cb) {
        if (this.selectedTabIndx == 0) {
            let obj1 = {
                "key": "isRegisterd",
                "value": false
            };
            let obj2 = {
                "key": "isRejected",
                "value": false
            };
            let obj3 = {
                "key": "isDeleted",
                "value": false
            }
            let obj4 = {
                "key": "isDeleted",
                "value": false
            }
            let obj5 = {
                "key": "currentSeason",
                "value": this.seasonId
            }
            this.filterQuery.filters['valueFilters'].push(obj1);
            this.filterQuery.filters['valueFilters'].push(obj2);
            this.filterQuery.filters['valueFilters'].push(obj3);
            this.filterQuery.filters['valueFilters'].push(obj4);
            if (!_.isEmpty(this.seasonId) && this.seasonId != 'All Season') {
                this.filterQuery.filters['valueFilters'].push(obj5);
            }
        } else if (this.selectedTabIndx == 1) {
            let obj = {
                "key": "isRegisterd",
                "value": true
            }
            let obj1 = {
                "key": "isDeleted",
                "value": false
            }
            let obj2 = {
                "key": "isActive",
                "value": true
            }
            let obj3 = {
                "key": "currentSeason",
                "value": this.seasonId
            }

            this.filterQuery.filters['valueFilters'].push(obj);
            this.filterQuery.filters['valueFilters'].push(obj1);
            this.filterQuery.filters['valueFilters'].push(obj2);
            if (!_.isEmpty(this.seasonId) && this.seasonId != 'All Season') {
                this.filterQuery.filters['valueFilters'].push(obj3);
            }
        } else if (this.selectedTabIndx == 2) {
            //console.log("this.seasonId", this.seasonId);

            let obj1 = {
                "key": "subType",
                "value": "USER_DEACTIVATION"
            }
            let obj2 = {
                "key": "miscellaneous.isReactivated",
                "value": false
            }
            let obj3 = {
                "key": "user.scopes",
                "value": "ATHLET"
            }
            let obj4 = {
                "key": "seasonId",
                "value": this.seasonId
            }
            this.filterQuery.filters['valueFilters'].push(obj1);
            this.filterQuery.filters['valueFilters'].push(obj2);
            this.filterQuery.filters['valueFilters'].push(obj3);
            if (!_.isEmpty(this.seasonId) && this.seasonId != 'All Season') {
                this.filterQuery.filters['valueFilters'].push(obj4);
            }
            // this.getHistory();
            // this.historyFilter = {
            //     "searchKey": "",
            //     "filters": {
            //         "type": "VALUE",
            //         "valueFilters": [
            //             {
            //                 "key": "subType",
            //                 "value": "USER_DEACTIVATION"
            //             },

            //             {
            //                 "key": "miscellaneous.isReactivated",
            //                 "value": false
            //             },
            //             {
            //                 "key": "user.scopes",
            //                 "value": "ATHLET"
            //             }


            //         ]

            //     },
            //     "sort": this.filterQuery.sort,
            //     "pagination": this.filterQuery.pagination
            // }
            // let obj3 = {
            //     "key": "seasonId",
            //     "value": this.seasonId
            // }
            // if (!_.isEmpty(this.seasonId) && this.seasonId != 'All Season') {
            //     this.historyFilter.filters['valueFilters'].push(obj3);
            // }

        } else if (this.selectedTabIndx == 3) {
            let obj = {
                "key": "isRejected",
                "value": true
            }
            let obj1 = {
                "key": "isDeleted",
                "value": false
            }
            let obj2 = {
                "key": "currentSeason",
                "value": this.seasonId
            }
            this.filterQuery.filters['valueFilters'].push(obj);
            this.filterQuery.filters['valueFilters'].push(obj1);
            if (!_.isEmpty(this.seasonId) && this.seasonId != 'All Season') {
                this.filterQuery.filters['valueFilters'].push(obj2);
            }
        } else if (this.selectedTabIndx == 5) {
            let obj = {
                "key": "isDeactivetRequested",
                "value": true
            }
            let obj1 = {
                "key": "isDeleted",
                "value": false
            }
            let obj2 = {
                "key": "currentSeason",
                "value": this.seasonId
            }
            this.filterQuery.filters['valueFilters'].push(obj);
            this.filterQuery.filters['valueFilters'].push(obj1);
            if (!_.isEmpty(this.seasonId) && this.seasonId != 'All Season') {
                this.filterQuery.filters['valueFilters'].push(obj2);
            }
        } else if (this.selectedTabIndx == 8) {
         
            this.filterQuery.filters.valueFilters = [];
            if (this.filterApplied && this.fromDate && this.toDate) {
                this.filterApplied = false;
                this.filterQuery.filters.rangeFilter = [
                    {
                        "key": "createdAt",
                        "value": {
                            "from": moment(this.fromDate).format('YYYY-MM-DD'),
                            "to": moment(this.toDate).add(1, 'days').format('YYYY-MM-DD')
                        }
                    }
                ];
            }
            else {
                this.filterQuery.filters.rangeFilter = [];
            }
            if (!_.isEmpty(this.seasonId) && this.seasonId != 'All Season') {
                this.filterQuery.filters.valueFilters.push({
                    key: 'seasonId',
                    value: this.seasonId
                })
            }
        } else if (this.selectedTabIndx == 10) {
            this.filterQuery.filters.valueFilters = [
                {
                    "key": "requestedScope",
                    "value": "ATHLET"
                },
                {
                    "key": "isApproved",
                    "value": false
                },
                {
                    "key": "isRejected",
                    "value": false
                },
                {
                    "key": "user.isActive",
                    "value": true
                },
                {
                    "key": "isRequestActive",
                    "value": true
                }];
            let obj1 = {
                "key": "season",
                "value": this.seasonId
            }
            if (!_.isEmpty(this.seasonId) && this.seasonId != 'All Season') {
                this.filterQuery.filters['valueFilters'].push(obj1);
            }
            if (this.addLocFilter) {
                this.filterQuery.filters.valueFilters.push(this.locFilter)
            }
            this.filterQuery.filters.rangeFilter = [];

        } else if (this.selectedTabIndx == 4) {
            let obj1 = {
                "key": "isActive",
                "value": true
            };
            let obj2 = {
                "key": "isRejected",
                "value": false
            };
            let obj3 = {
                "key": "season",
                "value": this.seasonId
            }
            this.filterQuery.filters['valueFilters'].push(obj1);
            if (!_.isEmpty(this.seasonId) && this.seasonId != 'All Season') {
                this.filterQuery.filters['valueFilters'].push(obj3);
            }
        }
        // note
        if (this.addLocFilter) {
            if ([0, 1, 3, 4, 5, 6, 10].includes(this.selectedTabIndx)) {
                this.filterQuery.filters.valueFilters.push(this.locFilter)
            }
            else if ([7].includes(this.selectedTabIndx)) {
                let locFilter = {
                    "key": "location._id",
                    "value": localStorage.getItem("locationName")
                };
                this.filterQuery.filters.type = "VALUE"
                this.filterQuery.filters.valueFilters.push(locFilter)
            }
            else if ([2].includes(this.selectedTabIndx)) {
                this.filterQuery.filters.valueFilters.push(this.historyLocFilter)
            } else if ([8].includes(this.selectedTabIndx)) {
                let locFilter = {
                    "key": "details.approvalDetails.event.locations._id",
                    "value": localStorage.getItem("locationName")
                };
                this.filterQuery.filters.valueFilters.push(locFilter)
            }
        }
        //console.log('this.listLoader', this.listLoader);

        var casualClassBookingFilter = null
        if (this.selectedTabIndx == 6) {
          casualClassBookingFilter = {
            sort: _.isEmpty(this.casualClassSort) ? ['+approvedDate', '+rejectedDate'] : this.casualClassSort,
            pagination: this.filterQuery.pagination,
            filters: {
              type: 'VALUE',
              valueFilters: [
                {
                  key: 'isCancelled',
                  value: false
                }
              ]
            }
          }
          //seasonId will be empty when All Season is selected
          if (!_.isEmpty(this.seasonId)) {
            casualClassBookingFilter.filters.valueFilters.push({
              key: 'event.season',
              value: this.seasonId
            })
          }
        }


        this.SettingService[this.metaJsonfile[this.selectedTabIndx]](casualClassBookingFilter ? casualClassBookingFilter : this.historyFilter ? this.historyFilter : this.filterQuery).subscribe(
            data => {
                cb(data.result);
            },
            error => {

                this.listLoader = false;
                let showerror = JSON.parse(error._body);
                this.ErrorshowService.Showerror(showerror);
            }
        )

    };


    export() {
        //return if not active or injuiry report tab
        if (![1, 7].includes(this.selectedTabIndx)) return

        this.idArray = this.selected.map(obj => {
            switch (this.selectedTabIndx) {
                case 1: return obj._id
                case 7: return obj.athlete[0]._id
            }
        });
        var requestObject = {
            "userIds": this.idArray
        };
        return new Promise((resolve, reject) => {
            try {
                this.AthleteService.getAthleteExportData(requestObject).subscribe(
                    res => {
                        if (this.selectedTabIndx == 1)
                            return this.exportResult = res.result;
                        let arrtoObject = {}
                        res.result.forEach(element => {
                            arrtoObject[element._id] = element
                        });
                        this.selected.map(obj => {
                            obj["athleteDetails"] = arrtoObject[obj.athlete[0]._id]
                        })
                        //console.log("this.exportResult", this.exportResult);
                    }
                    , err => {
                        //console.log(err);
                    })
            }
            catch (e) {
                //console.log("error " + e);
            }
        });

    }
    async onSelect({ selected }) {
        //console.log('Select Event', selected, this.selected);
        this.selected.splice(0, this.selected.length);
        this.selected.push(...selected);
        if (this.selected.length != 0) {
            await this.export()
        }

    }

    viewDetail(obj) {
        var url = ""

        if (this.selectedTabIndx == 5) {
            url = '/atheleteDetail/' + obj._id + '/deReq';
        }
        else if (this.selectedTabIndx == 6) {
            url = '/atheleteDetail/' + obj.userId[0]._id + '/approved';
        }
        else if (this.selectedTabIndx == 2) {
            url = '/atheleteDetail/' + obj._id + '/inactive';
        }
        else if (this.selectedTabIndx == 7) {
            url = '/injuryReport/athlete/' + obj._id;
        }
        else if (this.selectedTabIndx == 8) {
            url = '/atheleteDetail/' + obj.athlete[0]._id + '/approved';
        }
        else if (this.selectedTabIndx == 9) {
            url = '/allergyReport/athlete/' + obj._id
        }
        else if (this.selectedTabIndx == 10) {
            url = 'addAsAthlete/' + obj._id + '/pending'
        }
        else if (this.selectedTabIndx == 4) {

            if (obj.isApproved) {
                url = 'atheleteDetail/preApproval/' + obj._id + '/approved'
            }
            else {
                url = 'atheleteDetail/preApproval/' + obj._id + '/pending'
            }
        }
        else {
            var url = '/atheleteDetail/' + obj._id;
            if (obj.isRejected) {
                url += '/rejected';
            }
            else if (obj.isDeleted) {
                url += '/inactive';
            }
            else if (obj.isRegisterd) {
                url += '/approved';
            }
            else {
                url += '/pending';
            }
        }
        if (url != "") {
            this.router.navigate([url]);
        }
    }
    onActivate(event) {

        //console.log('Activate Event', event);
        this.rowsNumber = 0;
        if (event.page == 1 && this.totalCount >= this.currentRowLimit) {
            this.rowsNumber = this.currentRowLimit;
        } else if (event.page == 1 && this.totalCount < this.currentRowLimit) {
            this.rowsNumber = this.totalCount;
        } else {
            //console.log((this.totalCount - ((event.page - 1) * this.currentRowLimit)));
            if ((this.totalCount - ((event.page - 1) * this.currentRowLimit)) >= this.currentRowLimit || (this.totalCount - (event.page * this.currentRowLimit)) >= 0) {
                this.rowsNumber = this.currentRowLimit * (Number(event.page))
            } else {
                this.rowsNumber = (this.currentRowLimit * (Number(event.page) - 1)) + this.totalCount % this.currentRowLimit;
            }
        }

        //console.log(this.totalCount, this.rowsNumber, event);
        //console.log('this.totalCount', this.totalCount);
    }
    setDynamicClass(prm) {
        return prm;
    }

    viewMore(data) {
        //console.log(this.absenceReqModel);
        this.absenceReqModel.openExportModel('athlet', data);
        this.absenceReqModel.emitfun.subscribe(() => this.refreshList());
    }

    viewBookingDetail(data) {
        //console.log(this.casualClassBookingModel);
        this.casualClassBookingModel.openExportModel(data);
        this.casualClassBookingModel.emitfun.subscribe(() => this.refreshList());
    }
    refreshList() {

        let init = {
            offset: 0
        };
        this.getMoreRecords(init);
    }

    ngAfterViewInit() {
        $('.mat-list-item').removeClass('open');  // remoce active class
        $('.athelete_state').addClass('open');  // set active route class
        $('material-datepicker .datepicker').append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-10"></span>');
    }
    exportTeams() {
        this.snackBar.open(MESSAGES.msg["export_teams"], '', {
            duration: 3000
        });
    }

    getFormattedDate(date, format = "DD MMM YYYY") {
        if (date) {
            return (moment(date.slice(0, -1)).format(format))
        }
    }
}

