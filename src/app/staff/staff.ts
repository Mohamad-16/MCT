import { Component, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { MapService } from '../services/errMapServices/errMapService';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import * as $ from "jquery";
import { AbsenceReqModel } from "../shared/dialouges/adsence_approvNreject/approvRejectDialouge";
import { NewFamilyModel } from "../shared/newFamily/newFamilyDialouge";
import { SettingService } from '../services/settingService';
import { ErrorshowService } from '../services/error_show.service';
import { ToastsManager } from 'ng2-toastr';
import * as moment from "moment";
import 'rxjs/Rx';
import { Observable } from 'rxjs';
import * as _ from 'underscore';
import { StaffService } from '../services/staffService';
import { getName } from 'app/shared/utilities/utils';
import { LocationRefreshService } from 'app/services/locationRefreshService';
@Component({
    selector: 'staff',
    templateUrl: './staff.html',
    styleUrls: ['./staff.scss']
})
export class StaffComponent implements OnDestroy {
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
    currentPage: number = 0;
    setValueDialogue: object;
    rowsNumber: any = 0;
    selected: any = [];
    intialEvent: any = {
        page: 1
    }
    addLocFilter: any
    locFilter: any
    historyLocFilter: any
    fromDate: any;
    toDate: any;
    seasonData;
    currentSeason;
    seasonId;
    seasonName;

    @ViewChild(AbsenceReqModel) absenceReqModel: AbsenceReqModel;
    @ViewChild(NewFamilyModel) newFamilyModel: NewFamilyModel;
    @ViewChild(NgxDatatableModule) datatable;
    @ViewChild('myTable') myTable;
    @ViewChild('searchText') searchText: ElementRef;
    filterApplied: boolean;
    currentRowLimit = 50 // Default number of rows per page as per client's requirement
    historyFilter: any;
    idArray: any = [];
    exportResult: any = [];
    hidePreRegTab: any;
    endedncurrentseason: any;
    subscription
    constructor(public toastr: ToastsManager, private locationRefreshService: LocationRefreshService, public ErrorshowService: ErrorshowService, private SettingService: SettingService, private router: Router, public StaffService: StaffService) {
        // this.fetch((data) => { this.rows = data; });
        this.errorMap = new MapService();
        this.subscription = this.locationRefreshService.getRefresh().subscribe(message => {
            console.log("Refresh");
            this.refreshList()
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
        $('.mat-list-item').removeClass('open');  // remoce active class
        $('.Staff_state').addClass('open'); // add Active class
        this.metaJsonfile = [
            'getAtheletList',
            'getAtheletList',
            'getHistoryList',
            'getAtheletList',
            'getPreApprovalList',
            'getAtheletList',
            'getCoachList',
            'getScopeChangeRequests'

        ]
        this.globalColumnList = [
            {
                list: [
                    {
                        label: '#',
                        key: 'setindex',
                        width: 30,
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
                        prop: 'firstName'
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
                        label: 'Status',
                        key: 'status',
                        width: 30,
                        dynamicClass: 'text-center'
                    },
                    {
                        label: 'Type',
                        key: 'type',
                        dynamicClass: 'text-center',
                        prop: 'isChild'
                    }
                ],
            },
            {
                list: [
                    {
                        label: '#',
                        key: 'setindex',
                        width: 30,
                        dynamicClass: 'width60px'
                    },
                    // {
                    //     label: 'ID',
                    //     key: '_id',
                    //     width: 40
                    // },
                    {
                        label: 'Name',
                        key: 'name'
                    },
                    {
                        label: 'Description',
                        key: 'desc'
                    },
                    {
                        label: 'Refering',
                        key: 'refering'
                    },
                    {
                        label: 'From',
                        key: 'from'
                    },
                    {
                        label: 'To',
                        key: 'to'
                    }
                ],
            }

        ];

        this.filterQuery = {

            "sort": ["+firstName", "-createdAt"],
            "pagination": {
                "page": 0,
                "limit": this.currentRowLimit//10
            },
            "filters": {
                "type": "BOTH",
                "valueFilters": [
                    {
                        "key": "scopes",
                        "value": "COACH"
                    },
                    {
                        "key": "scopes",
                        "value": "STAFF"
                    }
                ],
                "rangeFilter": []
            }

        };
        // commented below as multiple places had same code
        // if (this.addLocFilter) {
        //         if (this.selectedTabIndx != 2) {
        //             this.filterQuery.filters.valueFilters.push(this.locFilter)
        //         }
        //         else{
        //             this.filterQuery.filters.valueFilters.push(this.historyLocFilter)
        //         }
        // }

        if (localStorage.getItem('coachTabIdx')) {
            this.selectedTabIndx = +localStorage.getItem('coachTabIdx');
            this.onChangeTab();
        }
        else {
            this.getInitialData();
        }
        // this.logAmplitudeEvent('ADMIN_STAFF_VISIT');
        this.getSeasonsList();
    }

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
                "+startDate"
            ]
        }
        this.SettingService.getSeasonDatesList(filters).subscribe(res => {
            this.loading = false;
            if (res && res['result'] && res['result']['data']) {
                this.seasonData = res['result']['data'];
                let selectedSeasonId = localStorage.getItem('selectedSeasonId')
                this.currentSeason = this.seasonData.filter(val => val.isActive == true)
                let lcoalSeasonValue = localStorage.getItem('selectedSeasonId')
                this.endedncurrentseason = this.seasonData.filter(val => (val.isActive == true || val.isEnded == true)).map(val => val._id)
                if (this.endedncurrentseason.includes(selectedSeasonId)) {
                    this.hidePreRegTab = true;
                }
                else {
                    this.hidePreRegTab = false
                }
                if (!lcoalSeasonValue && this.currentSeason[0].isActive) {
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
                    this.seasonId = ''
                }
                localStorage.setItem('selectedSeasonId', this.seasonId)
                this.refreshList()
            }
        }, err => {
            let showerror = JSON.parse(err._body);
            //console.log("season data => showerror,showerror.statuscode", showerror, showerror.statusCode)

            this.loading = false;

            this.ErrorshowService.Showerror(showerror);




        });
    }



    changeSeason(seasonIdVal) {
        if (this.endedncurrentseason.includes(seasonIdVal)) {
            this.hidePreRegTab = true;
        }
        else {
            this.hidePreRegTab = false
        }
        localStorage.setItem('selectedSeasonId', seasonIdVal)
        if (seasonIdVal != 'All Season') {
            this.seasonId = seasonIdVal
        } else {
            this.seasonId = '';

        }

        let init = {
            offset: 0
        };
        //console.log("changeSeason");

        this.getMoreRecords(init);
    }


    //log amplitude event 
    logAmplitudeEvent(): void {
        let metaEvents = {
            0: "STAFF_PENDING_VISIT",
            1: "STAFF_ACTIVE_VISIT",
            2: "STAFF_INACTIVE_VISIT",
            3: "STAFF_REJECTED_VISIT",
            4: "STAFF_PREAPPROVAL_REQ_VISIT",
            5: "STAFF_DEACTIVATION_REQ_VISIT",
            6: "STAFF_ABSENCE_REQ_VISIT",
            7: "DUAL_ACCOUNT_REQ_ATHELET_REQ_TO_STAFF"
        }
        let amplitudeData = {
            eventName: metaEvents[this.selectedTabIndx],
            eventProperties: {}
        }
        this.ErrorshowService.logAmplitudeEvent(amplitudeData);
    };

    getInitialData() {
        this.onChangeTab();
    }
    callSearchFunc(text) {
        localStorage.removeItem('searchKey')
        this.filterQuery.searchKey = text;
        // this.getInitialData(this.filterQuery);
        localStorage.setItem("searchKey", text);
        let init = {
            offset: 0,
            searchKey: text
        };
        this.getMoreRecords(init);
    }

    onRowLimitChange(value) {
        this.currentRowLimit = +value
        this.onChangeTab();
    }

    getMoreRecords(event) {
        // //console.log("get more records", localStorage.getItem('searchKey'));
        this.addLocFilter = localStorage.getItem("locationName") !== "All Club" ? localStorage.getItem("locationName") : false;
        this.locFilter = {
            "key": "prefLocationId._id",
            "value": localStorage.getItem("locationName")
        };
        this.historyLocFilter = {
            "key": "user.prefLocationId._id",
            "value": localStorage.getItem("locationName")
        };
        if (localStorage.getItem('searchKey')) {
            event.searchKey = localStorage.getItem('searchKey');
            this.searchText.nativeElement.value = localStorage.getItem('searchKey');
            // this.searchText.nativeElement.form.value = localStorage.getItem('searchKey');
        }
        this.listLoader = true;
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
        if (this.selectedTabIndx != 2) {
            var obj1 = {
                "key": "scopes",
                "value": "COACH"
            }
            var obj2 = {
                "key": "scopes",
                "value": "STAFF"
            }
            this.filterQuery.filters.valueFilters.push(obj1)
            this.filterQuery.filters.valueFilters.push(obj2)
        }
        if (this.addLocFilter) {
            if ([0, 1, 3, 4, 5].includes(this.selectedTabIndx)) {
                this.filterQuery.filters.valueFilters.push(this.locFilter)
            }
            if ([2].includes(this.selectedTabIndx)) {
                this.filterQuery.filters.valueFilters.push(this.historyLocFilter)
            }
            if ([6].includes(this.selectedTabIndx)) {
                let locFilter = {
                    "key": "details.approvalDetails.event.locations._id",
                    "value": localStorage.getItem("locationName")
                };
                this.filterQuery.filters.valueFilters.push(locFilter)
            }
        }
        let selectedSeasonId = localStorage.getItem('selectedSeasonId');
        if ([0, 1, 2, 3, 5].includes(this.selectedTabIndx) && selectedSeasonId && selectedSeasonId != 'All Season' && _.isEmpty(this.seasonId)) {
            let obj = {
                'key': 'currentSeason',
                'value': selectedSeasonId
            }
            // let obj2 = {
            //     'key': 'currentSeason',
            //     'value': null
            // }
            // this.filterQuery.filters['valueFilters'].push(obj);
            // this.filterQuery.filters['valueFilters'].push(obj2);
            if (!_.isEmpty(selectedSeasonId) && selectedSeasonId != 'All Season') {
                this.filterQuery.filters['valueFilters'].push(obj);
            }
        }
        if ([7, 4].includes(this.selectedTabIndx) && selectedSeasonId && selectedSeasonId != 'All Season' && _.isEmpty(this.seasonId)) {
            let obj = {
                'key': 'season',
                'value': selectedSeasonId
            }
            this.filterQuery.filters['valueFilters'].push(obj);
        }
        this.filterQuery.pagination.index = (offsetValue - 1) * this.filterQuery.pagination.limit;
        this.filterQuery.pagination.page = event.offset;
        //console.log("fetch,fetch,out");

        this.fetch((res) => {
            this.rows = [];
            let data = res.data;
            for (let i = 0; i < data.length; i++) {
                if (data[i]) {

                    if (this.selectedTabIndx == 4) {
                        const target = data[i].user[0];
                        const source = data[i]
                        data[i] = Object.assign(target, source);
                        this.seasonData.filter((season) => {
                            if (season._id === data[i].season) {
                                data[i]['startDate'] = season.startDate
                                data[i]['endDate'] = season.endDate
                            }
                        })
                        //console.log("data[i]", data[i]['startDate'], data[i]['endDate'])
                    }

                    data[i]['setindex'] = i + this.filterQuery.pagination.index + 1;
                    if (Array.isArray(data[i].emergencyContact) && data[i].emergencyContact.length > 0) {
                        data[i]['emgContact'] = data[i].emergencyContact[0].phone
                    }

                    data[i]['name'] = getName(data[i])
                    var scopes = Array.isArray(data[i].scopes) ? data[i].scopes : data[i].user ? (data[i].user[0].scopes ? data[i].user[0].scopes : []) : []

                    if (scopes.includes("ATHLET") && scopes.includes("COACH")) {
                        data[i]['type'] = "Staff / Athlete"
                    }
                    else if (scopes.includes("ATHLET")) {
                        data[i]['type'] = "Athlete"
                    }
                    else if (scopes.includes("COACH")) {
                        data[i]['type'] = "Staff"
                    }
                    else {
                        data[i]['type'] = "Receptionist"
                    }

                    if (this.selectedTabIndx == 1) {
                        data[i]['status'] = 'Pending';
                    }
                    if (this.selectedTabIndx == 7 || this.selectedTabIndx == 2) {
                        let user = data[i].user[0]
                        if (Array.isArray(user.emergencyContact) && user.emergencyContact.length > 0) {
                            data[i]['emgContact'] = user.emergencyContact[0].phone
                        }
                        data[i]['contact'] = user.contact
                        data[i]['userID'] = user._id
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
        if (localStorage.getItem('StaffTabIdx')) {
            this.selectedTabIndx = +localStorage.getItem('StaffTabIdx');
            localStorage.removeItem('StaffTabIdx');
            this.onChangeTab();
        }

    }

    sortCallback(sortInfo: { sorts: { dir: string, prop: string }[], column: {}, prevValue: string, newValue: string }) {
        console.log(sortInfo)
        if (!_.isEmpty(sortInfo.sorts) && !_.isEmpty(sortInfo.sorts[0].prop)) {

            let sortProperty = sortInfo.sorts[0].prop
            if (_.isEmpty(sortInfo.prevValue) && (sortProperty === 'firstName' || sortProperty === 'activatedDate')) {
                sortInfo.sorts[0].dir = 'desc'
            }
            let sortDirection = sortInfo.sorts[0].dir === 'asc' ? '+' : '-'

            this.filterQuery["sort"] = [`${sortDirection}${sortProperty}`]
            let page = {
                offset: this.filterQuery.pagination.page
            };
            //this.myTable.onFooterPage({ page: this.filterQuery.pagination.page + 1 })
            //console.log("sortCallback");

            this.getMoreRecords(page);
            //console.log("Sort Called", `${sortDirection}${sortProperty}`)
        }
    }

    onChangeTab() {
        this.logAmplitudeEvent()
        localStorage.setItem('coachTabIdx', this.selectedTabIndx.toString())
        if (this.selectedTabIndx != 6) {
            this.columnList = this.globalColumnList[0]['list'];

        } else {
            this.columnList = this.globalColumnList[1]['list'];
        }
        this.listLoader = true;
        //console.log(this.selectedTabIndx);
        this.drawAgain = false;
        this.currentPage = 0;
        this.selected = [];
        this.currentPage = JSON.parse(JSON.stringify(this.currentPage));
        var init = {
            offset: 0
        };

        this.filterQuery = {

            "sort": this.filterQuery.sort,
            "pagination": {
                "page": 0,
                "limit": this.currentRowLimit//10
            },
            "filters": {
                "type": "BOTH",
                "valueFilters": [
                    {
                        "key": "scopes",
                        "value": "COACH"
                    },
                    {
                        "key": "scopes",
                        "value": "STAFF"
                    }
                ],
                "rangeFilter": []
            }

        };
        if (this.addLocFilter) {
            if ([0, 1, 3, 4, 5, 7].includes(this.selectedTabIndx)) {
                this.filterQuery.filters.valueFilters.push(this.locFilter)
            }
            if ([2].includes(this.selectedTabIndx)) {
                this.filterQuery.filters.valueFilters.push(this.historyLocFilter)
            }
        }
        //console.log('init', init);
        // if(this.selectedTabIndx == 5){
        //     this.columnList = [];
        //     this.columnList=[
        //         {
        //             label: '#',
        //             key:'setindex',
        //             width : 30,
        //             dynamicClass : 'width60px'
        //         },
        //         {
        //             label: 'ID',
        //             key:'id',
        //             width : 40
        //         },
        //         {
        //             label: 'Name',
        //             key:'name'
        //         },
        //         {
        //             label: 'Date of Injuiry',
        //             key:'doi'
        //         },
        //         {
        //             label: 'DOB',
        //             key:'dob'
        //         },
        //         {
        //             label: 'Age',
        //             key:'age'
        //         },
        //         {
        //             label: 'Submitted By',
        //             key:'submittedBy'
        //         }
        //     ];
        // }
        // else
        if (this.selectedTabIndx == 6) {
            //console.log(this.selectedTabIndx);
            this.fromDate = undefined;
            this.toDate = undefined;
            this.columnList = [

                {
                    label: '#',
                    key: 'setindex',
                    width: 30,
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
                    prop: 'coach.firstName'
                },
                {
                    label: 'Description',
                    key: 'desc'
                },
                {
                    label: 'Refering',
                    key: 'refering'
                },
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

        } else if (this.selectedTabIndx == 1 ){
            this.columnList = [];
            this.columnList = [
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
                // {
                //     label: 'Staff / Receptionist',
                //     key:'type'
                // },
                {
                    label: 'Contact',
                    key: 'contact',
                    prop: 'contact'
                },
                // {
                //     label: 'Emergency Contact Name',
                //     key:'emergencyContactName'
                // },

                {
                    label: 'Emergency Contact',
                    key: 'emgContact'
                },
                {
                    label: 'Status',
                    key: 'status',
                    width: 30,
                    dynamicClass: 'text-center'
                },
                {
                    label: 'Type',
                    key: 'type',
                    dynamicClass: 'text-center',
                    prop: 'isChild'
                }
                // {
                //     label: 'Active/Inactive',
                //     key:'activeInactive'
                // },
                // {
                //     label : 'Form status',
                //     key:'formStatus'
                // }
            ]

        }
        else if ( this.selectedTabIndx == 2) {
            this.columnList = [];
            this.columnList = [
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
                // {
                //     label: 'Staff / Receptionist',
                //     key:'type'
                // },
                {
                    label: 'Contact',
                    key: 'contact',
                    prop: 'contact'
                },
                // {
                //     label: 'Emergency Contact Name',
                //     key:'emergencyContactName'
                // },

                {
                    label: 'Emergency Contact',
                    key: 'emgContact'
                },
                {
                    label: 'Status',
                    key: 'status',
                    width: 30,
                    dynamicClass: 'text-center'
                },
                {
                    label: 'Type',
                    key: 'type',
                    dynamicClass: 'text-center',
                    prop: 'isChild'
                }
                // {
                //     label: 'Active/Inactive',
                //     key:'activeInactive'
                // },
                // {
                //     label : 'Form status',
                //     key:'formStatus'
                // }
            ]
        }
        else if (this.selectedTabIndx == 7) {
            this.columnList = [
                {
                    label: '#',
                    key: 'setindex',
                    width: 30,
                    dynamicClass: 'width60px'
                },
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
                {
                    label: 'Emergency Contact',
                    key: 'emgContact'
                },
                {
                    label: 'Status',
                    key: 'status',
                    width: 30,
                    dynamicClass: 'text-center'
                },
                {
                    label: 'Type',
                    key: 'type',
                    dynamicClass: 'text-center',
                    prop: 'user.isChild'
                }
            ]
        } else if (this.selectedTabIndx == 4) {
            this.columnList = [
                {
                    label: '#',
                    key: 'setindex',
                    width: 30,
                    dynamicClass: 'width60px'
                },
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
                {
                    label: 'Season Date',
                    key: 'dateRange',
                    width: 200
                },
                {
                    label: 'Location',
                    key: 'prefLocationId'
                },
                {
                    label: 'Status',
                    key: 'status',
                    width: 30,
                    dynamicClass: 'text-center'
                },
                {
                    label: 'Type',
                    key: 'type',
                    dynamicClass: 'text-center',
                    prop: 'isChild'
                }
            ];
        }
        else {
            this.columnList = this.globalColumnList[0]['list'];
        }
        //this.getMoreRecords(init);
        this.onActivate(this.intialEvent);
        this.drawAgain = true;
        this.myTable.onFooterPage({ page: 1 })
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
        return locationList.join(", ");
    }
    async onSelect({ selected }) {
        //console.log('Select Event', selected, this.selected);
        this.selected.splice(0, this.selected.length);
        this.selected.push(...selected);
        if (this.selected.length != 0) {
            await this.export()
        }
    }
    export() {
        this.idArray;
        this.selected.filter(obj => { this.idArray.push(obj._id) });
        var requestObject = {

            "userIds": this.idArray

        };

        return new Promise((resolve, reject) => {
            try {
                this.StaffService.getCoachExportData(requestObject).subscribe(
                    res => {
                        this.exportResult = res.result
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
    refresh() {
        let init = {
            offset: 0
        };
        setTimeout(() => {
            //console.log("refresh");
            this.getMoreRecords(init);
        }, 2000);

    }
    refreshList() {
        let init = {
            offset: 0
        };

        this.getMoreRecords(init);


    }
    // getCellClass({ row, column, value }) {
    //     //console.log(row, column, value);
    //     // return {
    //     //     'is-female': value === 'female'
    //     // };
    // }
    // getRowClass(row) {
    //     //console.log(row);
    //     // return {
    //     //     'age-is-ten': (row.age % 10) === 0
    //     // };
    // }
    doFilter() {
        this.filterApplied = true;
        var init = {
            offset: 0
        };
        this.listLoader = true;
        //console.log("doFilter");
        this.getMoreRecords(init);

    }

    fetch(cb) {
        //console.log("fetch");

        // this.listLoader = true;
        if (this.selectedTabIndx == 0) {
            let obj = {
                "key": "isRegisterd",
                "value": false
            };
            let obj1 = {
                "key": "isRejected",
                "value": false
            }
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
            this.filterQuery.filters['valueFilters'].push(obj);
            this.filterQuery.filters['valueFilters'].push(obj1);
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
            // let obj = {
            //     "key": "isDeleted",
            //     "value": false
            // }
            // let obj1 = {
            //     "key": "isRegisterd",
            //     "value": true
            // }
            // let obj2 = {
            //     "key": "isActive",
            //     "value": false
            // }
            // let obj3 = {
            //     "key": "currentSeason",
            //     "value": this.seasonId
            // }
            // this.filterQuery.filters['valueFilters'].push(obj);
            // this.filterQuery.filters['valueFilters'].push(obj1);
            // this.filterQuery.filters['valueFilters'].push(obj2);
            // if (!_.isEmpty(this.seasonId) && this.seasonId != 'All Season') {
            //     this.filterQuery.filters['valueFilters'].push(obj3);
            // }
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
            //                 "value": "COACH"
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
            // // this.historyFilter.filters['valueFilters'].push(obj3);
            // if (!_.isEmpty(this.seasonId) && this.seasonId != 'All Season') {
            //     this.historyFilter.filters['valueFilters'].push(obj3);
            // }
            // this.filterQuery = this.historyFilter;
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
                "value": "COACH"
            }
            let obj4 = {
                "key": "seasonId",
                "value": this.seasonId
            }
            let obj5 = {
                "key": "user.scopes",
                "value": "STAFF"
            }
            this.filterQuery.filters['valueFilters'].push(obj1);
            this.filterQuery.filters['valueFilters'].push(obj2);
            this.filterQuery.filters['valueFilters'].push(obj3);
            if (!_.isEmpty(this.seasonId) && this.seasonId != 'All Season') {
                this.filterQuery.filters['valueFilters'].push(obj4);
            }
            this.filterQuery.filters['valueFilters'].push(obj5);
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
        } else if (this.selectedTabIndx == 6) {
            // let obj = {
            //     "key": "season",
            //     "value": this.seasonId
            // }
            this.filterQuery.filters.valueFilters = [];
            if (this.addLocFilter) {
                let locFilter = {
                    "key": "details.approvalDetails.event.locations._id",
                    "value": localStorage.getItem("locationName")
                };
                this.filterQuery.filters.valueFilters.push(locFilter)
            }
            // if (!_.isEmpty(this.seasonId) && this.seasonId != 'All Season') {
            //     this.filterQuery.filters['valueFilters'].push(obj);
            // }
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
        }
        else if (this.selectedTabIndx == 7) {
            let obj = {
                "key": "season",
                "value": this.seasonId
            }
            this.filterQuery.filters.valueFilters = [
                {
                    "key": "requestedScope",
                    "value": "COACH"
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

            if (!_.isEmpty(this.seasonId) && this.seasonId != 'All Season') {
                this.filterQuery.filters['valueFilters'].push(obj);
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
        this.SettingService[this.metaJsonfile[this.selectedTabIndx]](this.filterQuery).subscribe(
            data => {
                // if (data.result.length > 10) {
                //     this.rowsNumber = 10;
                // } else {
                //     this.rowsNumber = data.result.length;
                // }
                cb(data.result);
            },
            error => {

                let showerror = JSON.parse(error._body);
                // //console.log("settings => showerror,showerror.statuscode",showerror,showerror.statusCode)
                this.listLoader = false;
                this.ErrorshowService.Showerror(showerror);


            }
        )
        // const req = new XMLHttpRequest();
        // req.open('GET', this.metaJsonfile[this.selectedTabIndx]);

        // req.onload = () => {
        //     cb(JSON.parse(req.response));
        //     if(JSON.parse(req.response).length > 10){
        //         this.rowsNumber = 10;
        //     }else{
        //         this.rowsNumber = JSON.parse(req.response).length;
        //     }
        // };

        // req.send();

    };

    viewDetail(obj) {

        if (this.selectedTabIndx == 6) {
            let url = '/staffDetail/' + obj.coach[0]._id + '/approved';
            this.router.navigate([url]);
        }
        else if (this.selectedTabIndx == 7) {
            let url = 'addAsCoach/' + obj._id + '/pending'
            this.router.navigate([url]);
        }
        else if (this.selectedTabIndx == 2) {
            let url = 'staffDetail/' + obj._id + '/inactive'
            this.router.navigate([url]);
        }
        else if (this.selectedTabIndx == 4) {

            //console.log(obj);

            if (obj.isApproved) {
                url = 'staffDetail/preApproval/' + obj._id + '/approved'
            }
            else {
                url = 'staffDetail/preApproval/' + obj._id + '/pending'
            }

            this.router.navigate([url]);
        }
        else {
            var url = '/staffDetail/' + obj._id;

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
            if (this.selectedTabIndx == 5) {
                url = '/staffDetail/' + obj._id + '/deReq/';
            }
            this.router.navigate([url]);
        }
    }

    setDynamicClass(prm) {
        return prm;
    }

    ngAfterViewInit() {
        $('material-datepicker .datepicker').append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-10"></span>');
    }

    /*
        click view More button
     */
    viewMore(obj, data) {
        //console.log(obj);
        this.setValueDialogue = {};
        this.setValueDialogue = obj;
        //console.log(this.absenceReqModel);
        this.absenceReqModel.openExportModel('coah', data);
        this.absenceReqModel.emitfun.subscribe(() => this.refresh());
    }
    onActivate(event) {
        this.rowsNumber = 0;
        //console.log('Activate Event', event);
        //console.log(event);
        //console.log(1, this.totalCount);
        if (event.page == 1 && this.totalCount >= this.currentRowLimit) {
            this.rowsNumber = this.currentRowLimit;
            //console.log(2);
        } else if (event.page == 1 && this.totalCount < this.currentRowLimit) {
            //console.log(3)
            this.rowsNumber = this.totalCount;
        } else {
            //console.log(4);
            //console.log((this.totalCount - ((event.page - 1) * this.currentRowLimit)));
            if ((this.totalCount - ((event.page - 1) * this.currentRowLimit)) >= this.currentRowLimit || (this.totalCount - (event.page * this.currentRowLimit)) >= 0) {
                this.rowsNumber = this.currentRowLimit * (Number(event.page))
            } else {
                this.rowsNumber = (this.currentRowLimit * (Number(event.page) - 1)) + this.totalCount % this.currentRowLimit;
            }

        }

    }

    getFormattedDate(date) {
        if (date) {
            return (moment(date.slice(0, -1)).format("DD MMM YYYY"))
        }
    }
}
