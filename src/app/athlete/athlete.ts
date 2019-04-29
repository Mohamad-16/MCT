import { Component, ChangeDetectorRef, ViewChild, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { MapService } from '../services/errMapServices/errMapService';
import { MESSAGES } from "../services/messages/messages.services";
import { REGEX } from "../services/regx.service";
import { JazzDialogComponent } from "../shared/export/exportDialogue";
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { AbsenceReqModel, ApprovRejComponent } from "../shared/dialouges/adsence_approvNreject/approvRejectDialouge";
import { NewFamilyModel, NewFamilyModelDialoueComponet } from "../shared/newFamily/newFamilyDialouge";
import { MdSnackBar } from '@angular/material';
import * as $ from "jquery";
import { SettingService } from '../services/settingService';
import { ErrorshowService } from '../services/error_show.service';
import { ToastsManager } from 'ng2-toastr';
import { environment } from '../../environments/environment';
import * as moment from "moment";
import _date = moment.unitOfTime._date;
import 'rxjs/Rx';
import { Observable } from 'rxjs';
import { from } from 'rxjs/observable/from';

@Component({
    selector: 'athelete',
    templateUrl: './athlete.html',
    styleUrls: ['./athlete.scss']
})

export class AthleteComponent {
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
    addLocFilter: any = localStorage.getItem("locationName") !== "All Club" ? localStorage.getItem("locationName") : false;
    locFilter: any = {
        "key": "prefLocationId._id",
        "value": localStorage.getItem("locationName")
    };
    @ViewChild(NgxDatatableModule) datatable;
    @ViewChild(AbsenceReqModel) absenceReqModel: AbsenceReqModel;
    @ViewChild(NewFamilyModel) newFamilyModel: NewFamilyModel;
    @ViewChild('myTable') myTable;
    @ViewChild('searchText') searchText: ElementRef;

    constructor(public toastr: ToastsManager, public ErrorshowService: ErrorshowService, private SettingService: SettingService, private router: Router, private cd: ChangeDetectorRef, public snackBar: MdSnackBar) {
        this.errorMap = new MapService();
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
            // $('.brdr-rgt-black-l2').removeClass('text-color-9999ff');
            // $('.brdr-rgt-black-r5').addClass('text-color-9999ff');
            // $('.brdr-rgt-black-l1').removeClass('text-color-9999ff');
            // $('.brdr-rgt-black-r2').addClass('text-color-9999ff');
            // $('.brdr-rgt-black-l2').removeClass('text-color-9999ff');
            // $('.brdr-rgt-black-r5').addClass('text-color-9999ff');
            // this.staffAddanceView = this.staffAddandance.absent;
            // $('.brdr-rgt-black-l1').removeClass('text-color-9999ff');
            // $('.brdr-rgt-black-r2').addClass('text-color-9999ff');
            // this.athletAttandanceView = this.athletAttandance.absent;

        }, 1000)
        this.metaJsonfile = [
            'getAtheletList',
            'getAtheletList',
            'getAtheletList',
            'getAtheletList',
            'getAtheletList',
            'getInjuryReport',
            'getAthletAbsentList',
            'getAllergiesList'
        ]
        this.globalColumnList = [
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
                key: 'firstName'
            },
            {
                label: 'Contact',
                key: 'contact'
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
                key: 'location'
            },
            {
                label: 'Status',
                key: 'status',
                width: 30,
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
        ];
        this.filterQuery = {

            "sort": ["+firstName"],
            "pagination": {
                "page": 0,
                "limit": 10
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": [
                    {
                        "key": "scopes",
                        "value": "ATHLET"
                    }
                ]
            }

        };
        if (this.addLocFilter) {
            if (this.locFilter.value != 'All Club') {
                this.filterQuery.filters.valueFilters.push(this.locFilter)
            }
        }
        this.columnList = this.globalColumnList;
        this.getInitialData();
        if (localStorage.getItem('atheleteTabIdx')) {
            this.selectedTabIndx = +localStorage.getItem('atheleteTabIdx');
            localStorage.removeItem('atheleteTabIdx');
            this.onChangeTab();
        }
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

    onTogglePicker() {
        if (this.showPicker === false) {
            this.showPicker = true;
        }
    }
    getInitialData() {
        this.onChangeTab();
    }
    callSearchFunc(text) {
        this.filterQuery.searchKey = text;
        // this.getInitialData(this.filterQuery);
        let init = {
            offset: 0
        };
        this.getMoreRecords(init);

    }

    searchKey(event) {
        console.log('event', event.target.value);
    }
    //pagination Event

    getMoreRecords(event) {
        console.log('evnt', event);

        // console.log(event);
        // event.offset = event.offset+1;
        var offsetValue = event.offset
        offsetValue = offsetValue + 1
        this.filterQuery.pagination.index = (offsetValue - 1) * this.filterQuery.pagination.limit;
        this.fetch((data) => {
            const start = this.filterQuery.pagination.index;
            const end = start + this.filterQuery.pagination.limit;
            this.totalCount = data.length;
            for (let i = start; i < end; i++) {
                if (data[i]) {
                    data[i]['setindex'] = i + 1;
                    if (Array.isArray(data[i].emergencyContact) && data[i].emergencyContact.length > 0) {
                        data[i]['emgContact'] = data[i].emergencyContact[0].phone
                    }
                    if (this.selectedTabIndx == 1) {
                        data[i]['status'] = 'Pending';
                    }
                }
            }
            console.log('before data', data);
            console.log('start end', start, end);
            this.rows = [];
            var updateRow = data.splice(start, end);
            console.log(updateRow);
            if (this.drawAgain) {
                for (let obj of updateRow) {
                    this.rows.push(obj);
                }
            }
            this.listLoader = false;

            console.log('rowData', this.rows);
        });
    }

    /*
      When ever the tab click this function in fired
      that call server respective data is getted
     */
    onChangeTab() {
        this.listLoader = true;
        // console.log(this.selectedTabIndx);
        // console.log(this.offset);
        this.drawAgain = false;
        this.currentPage = 0;
        this.offset = 0;
        this.selected = [];
        let init = {
            offset: 0
        };
        this.filterQuery = {};
        this.filterQuery = {

            "sort": ["+firstName"],
            "pagination": {
                "page": 0,
                "limit": 10
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": []
            }
        };
        console.log('init', init);
        if (this.selectedTabIndx == 5) {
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
                    width: 10,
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
                    label: 'Date of Injury',
                    key: 'date'
                },
                {
                    label: 'DOB',
                    key: 'dob'
                },
                {
                    label: 'Age',
                    key: 'age',
                    width: 10
                },
                {
                    label: 'Submitted By',
                    key: 'submittedBy'
                }
            ];
        }
        else if (this.selectedTabIndx == 1 || this.selectedTabIndx == 2) {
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
                    key: 'firstName'
                },
                {
                    label: 'Contact',
                    key: 'contact'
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
                    key: 'location'
                },
                {
                    label: 'Status',
                    key: 'status',
                    width: 30,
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
            ];
        } else if (this.selectedTabIndx == 6) {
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
                    key: 'name'
                },
                {
                    label: 'Description',
                    key: 'desc'
                },
                // {
                //     label: 'Refering',
                //     key: 'refering'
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
                    label: 'View More',
                    key: 'action'
                }
            ];
        } else if (this.selectedTabIndx == 7) {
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
                {
                    label: 'ID',
                    key: 'id',
                    width: 40
                },
                {
                    label: 'Name',
                    key: 'name'
                },
                {
                    label: 'Allergy',
                    key: 'allergy'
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
    }
    getNameAthlet(obj) {

        if (obj.athlete) {
            let tempobj = obj.athlete[0];
            if (tempobj) {
                return tempobj.firstName + ' ' + tempobj.lastName;
            } else {
                return '';
            }
        } else {
            return '';
        }
    }
    getCreatedByname(obj) {

        if (obj.createdBy) {
            let tempobj = obj.createdBy[0];
            if (tempobj) {
                return tempobj.firstName + ' ' + tempobj.lastName;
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
        let locationList=[];
        if(obj.prefLocationId) {
            obj.prefLocationId.forEach(obj => {
                locationList.push(obj.name);
            });
        }
        return locationList.toString();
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
            var init = {
                offset: 0
            };
            this.filterQuery = {
                "index": 0,
                "limit": 10,
                "filters": []
            };
            //  this.currentPage = 0;

            this.getMoreRecords(init);
            this.getAthleteList();
        }

        getAthleteList() {
            console.log('responce..')
        }

        fetch(cb) {
            // const req = new XMLHttpRequest();
            // req.open('GET', this.metaJsonfile[this.selectedTabIndx]);

            // req.onload = () => {
            //     cb(JSON.parse(req.response));
            //     if(JSON.parse(req.response).length > 10){
            //         this.rowsNumber = 10;
            //     }else{
            //         this.rowsNumber = JSON.parse(req.response).length;
            //     }
            //     // if(this.selectedTabIndx == 6){
            //     //     this.filterDataValue(JSON.parse(req.response));
            //     // }
            // };

            // req.send();

            let scopeFilter = {
                "key": "scopes",
                "value": "ATHLET"
            };
            if (this.selectedTabIndx == 0) {
                let obj = {
                    "key": "scopes",
                    "value": "ATHLET"
                }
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
                this.filterQuery.filters['valueFilters'].push(obj);
                this.filterQuery.filters['valueFilters'].push(obj1);
                this.filterQuery.filters['valueFilters'].push(obj2);
                this.filterQuery.filters['valueFilters'].push(obj3);
                this.filterQuery.filters['valueFilters'].push(scopeFilter);

            } else if (this.selectedTabIndx == 1) {
                let obj = {
                    "key": "isRegisterd",
                    "value": true
                }
                let obj1 = {
                    "key": "isDeleted",
                    "value": false
                }
                this.filterQuery.filters['valueFilters'].push(obj);
                this.filterQuery.filters['valueFilters'].push(obj1);
                this.filterQuery.filters['valueFilters'].push(scopeFilter);
            } else if (this.selectedTabIndx == 2) {
                let obj = {
                    "key": "isDeleted",
                    "value": true
                }
                let obj1 = {
                    "key": "isRegisterd",
                    "value": true
                }
                this.filterQuery.filters['valueFilters'].push(obj);
                this.filterQuery.filters['valueFilters'].push(obj1);
                this.filterQuery.filters['valueFilters'].push(scopeFilter);
            } else if (this.selectedTabIndx == 3) {
                let obj = {
                    "key": "isRejected",
                    "value": true
                }
                this.filterQuery.filters['valueFilters'].push(obj);
                this.filterQuery.filters['valueFilters'].push(scopeFilter);
            } else if (this.selectedTabIndx == 4) {
                let obj = {
                    "key": "isDeactivetRequested",
                    "value": true
                }
                this.filterQuery.filters['valueFilters'].push(obj);
                this.filterQuery.filters['valueFilters'].push(scopeFilter);
            } else if (this.selectedTabIndx == 6) {
                delete this.filterQuery.filters;
            }
            if (this.addLocFilter) {
                this.filterQuery.filters.valueFilters.push(this.locFilter)
            }
            this.SettingService[this.metaJsonfile[this.selectedTabIndx]](this.filterQuery).subscribe(
                data => {
                    if (data.result.length > 10) {
                        this.rowsNumber = 10;
                    } else {
                        this.rowsNumber = data.result.length;
                    }
                    cb(data.result.data);
                },
                err => {
                    this.rows = [];
                    let data = [];
                    cb(data);
                    // let showerror = JSON.parse(err._body);
                    // this.ErrorshowService.Showerror(showerror); 
                }
            )

        };



        dateFilterfrom(event, period) {
            console.log('from date', this.frmdte);
            this.filterQuery['filters'] = {
                "rangeFilter": [
                    {
                        "key": "createdAt",
                        "value": {
                            "from": event,

                        }
                    }
                ]
            }

            console.log('date chanfefd', this.filterQuery);
        }
        dateFilterto() {
            this.filterQuery['filters'] = {
                "rangeFilter": [
                    {
                        "key": "createdAt",
                        "value": {
                            "to": event
                        }
                    }
                ]
            }
            console.log('date chanfefd', this.filterQuery)
        }
        exportFun() {

        }
        onSelect({ selected }) {
            console.log('Select Event', selected, this.selected);
            this.selected.splice(0, this.selected.length);
            this.selected.push(...selected);
        }
        viewDetail(obj) {
            console.log('obj', obj);
            var url = '/atheleteDetail/' + obj._id;
            localStorage.setItem('currentData', JSON.stringify(obj));
            if (obj.status == 'available') {
                //  url = '/atheleteDetail/'+obj.id+'/approved';
                url += '/approved';
            } else {
                //url = '/atheleteDetail/'+obj.id+'/unapproved';
                url += '/unapproved';
            }
            if (this.selectedTabIndx == 4) {
                url = '/atheleteDetail/' + obj._id + '/deReq';
                // url += '/deReq';
            }
            if (this.selectedTabIndx == 5) {
                url = '/injuryReport/athlete/' + obj._id;
            }
            if (this.selectedTabIndx == 7) {
                url = '/allergyReport/athlete/' + obj._id
            }
            if (this.selectedTabIndx==6) {
                let filterQuery = 
                    {
                        "sort": [
                            "+firstName"
                        ],
                        "filters": {
                            "type": "VALUE",
                            "valueFilters": [
                                {
                                    "key": "_id",
                                    "value": obj.athlete[0]._id
                                }
                            ]
                        },
                        "pagination": {
                            "page": 0,
                            "limit": 0
                        }
                    }
                    this.listLoader = true;
                this.SettingService.getAtheletList(filterQuery).subscribe(res => {            
                    if (res.result.data && res.result.data[0]) {
                        localStorage.setItem('currentData', JSON.stringify(res.result.data[0]));
                        this.router.navigate([url]);
                    } else {
                        this.listLoader = false;
                    }
                }, err => {
                    this.listLoader = false;
                })
            } else {
                localStorage.setItem('currentData', JSON.stringify(obj));
                this.router.navigate([url]);
            }
        }
        onActivate(event) {

            console.log('Activate Event', event);
            this.rowsNumber = 0;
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
            }
        }
        setDynamicClass(prm) {
            return prm;
        }

        viewMore(data) {
            //console.log(obj);
            //this.setValueDialogue = {};
            //this.setValueDialogue = obj;
            console.log(this.absenceReqModel);
            this.absenceReqModel.openExportModel('athlet', data);
        }
        // filter(value: any): void {
        //     this.rows = [];
        //     if(value == 'All'){
        //         this.onChangeTab();
        //     }else if(value == 'Approved'){
        //         this.rows = this.approvedAbsentArray;
        //         this.totalCount = this.rows.length;
        //     }else if(value == 'Pending'){
        //         console.log(value);
        //         this.rows = this.pendingAbsentArray;
        //         this.totalCount = this.rows.length;
        //     }else if(value == 'Rejected'){
        //         this.rows = this.rejectedAbsentArray;
        //         this.totalCount = this.rows.length;
        //     }
        // }
        // approvedAbsentArray: any = [];
        // rejectedAbsentArray: any = [];
        // pendingAbsentArray: any = [];
        //
        // filterDataValue(data) : void{
        //     this.approvedAbsentArray = [];
        //     this.rejectedAbsentArray = [];
        //     this.pendingAbsentArray = [];
        //     var k = 1 , l = 1, m = 1;
        //     for(let i = 0; i< this.totalCount; i++){
        //         if(data[i].status == "approved"){
        //             data[i].setindex = k;
        //             this.approvedAbsentArray.push(data[i]);
        //             k++;
        //         }else if(data[i].status == "rejected"){
        //             data[i].setindex = l;
        //             this.rejectedAbsentArray.push(data[i]);
        //             l++
        //         }else{
        //             data[i].setindex = m;
        //             this.pendingAbsentArray.push(data[i]);
        //             m++;
        //         }
        //     }
        // }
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
    }

