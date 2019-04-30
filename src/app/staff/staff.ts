import { Component, ChangeDetectorRef, ViewChild, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { MapService } from '../services/errMapServices/errMapService';
import { MESSAGES } from "../services/messages/messages.services";
import { REGEX } from "../services/regx.service";
import { JazzDialogComponent } from "../shared/export/exportDialogue";
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import * as $ from "jquery";
import { AbsenceReqModel, ApprovRejComponent } from "../shared/dialouges/adsence_approvNreject/approvRejectDialouge";
import { NewFamilyModel, NewFamilyModelDialoueComponet } from "../shared/newFamily/newFamilyDialouge";
import { SettingService } from '../services/settingService';
import { ErrorshowService } from '../services/error_show.service';
import { ToastsManager } from 'ng2-toastr';
import { environment } from '../../environments/environment';
import * as moment from "moment";
import 'rxjs/Rx';
import { Observable } from 'rxjs';
@Component({
    selector: 'staff',
    templateUrl: './staff.html',
    styleUrls: ['./staff.scss']
})
export class StaffComponent {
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
    addLocFilter: any = localStorage.getItem("locationName") !== "All Club" ? localStorage.getItem("locationName") : false;
    locFilter: any = {
        "key": "prefLocationId._id",
        "value": localStorage.getItem("locationName")
    };
    fromDate: any;
    toDate: any;

    @ViewChild(AbsenceReqModel) absenceReqModel: AbsenceReqModel;
    @ViewChild(NewFamilyModel) newFamilyModel: NewFamilyModel;
    @ViewChild(NgxDatatableModule) datatable;
    @ViewChild('myTable') myTable;
    @ViewChild('searchText') searchText: ElementRef;
    filterApplied: boolean;

    constructor(public toastr: ToastsManager, public ErrorshowService: ErrorshowService, private SettingService: SettingService, private router: Router, private cd: ChangeDetectorRef) {
        // this.fetch((data) => { this.rows = data; });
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
        $('.mat-list-item').removeClass('open');  // remoce active class
        $('.Staff_state').addClass('open'); // add Active class
        this.metaJsonfile = [
            'getAtheletList',
            'getAtheletList',
            'getAtheletList',
            'getAtheletList',
            'getAtheletList',
            'getCoachList'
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
                        key: 'firstName'
                    },
                    {
                        label: 'Contact',
                        key: 'contact'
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
                        key: 'firstName'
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

        this.getInitialData();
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
    getMoreRecords(event) {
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
        if (localStorage.getItem('StaffTabIdx')) {
            this.selectedTabIndx = +localStorage.getItem('StaffTabIdx');
            localStorage.removeItem('StaffTabIdx');
            this.onChangeTab();
        }
    }

    onChangeTab() {
        if (this.selectedTabIndx != 5) {
            this.columnList = this.globalColumnList[0]['list'];

        } else {
            this.columnList = this.globalColumnList[1]['list'];
        }
        this.listLoader = true;
        console.log(this.selectedTabIndx);
        this.drawAgain = false;
        this.currentPage = 0;
        this.selected = [];
        this.currentPage = JSON.parse(JSON.stringify(this.currentPage));
        var init = {
            offset: 0
        };

        this.filterQuery = {

            "sort": ["+firstName"],
            "pagination": {
                "page": 0,
                "limit": 10
            },
            "filters": {
                "type": "BOTH",
                "valueFilters": [
                    {
                        "key": "scopes",
                        "value": "COACH"
                    }
                ],
                "rangeFilter": []
            }

        };
        if (this.addLocFilter) {
            if (this.addLocFilter) {
                if (this.locFilter.value != 'All Club') {
                    this.filterQuery.filters.valueFilters.push(this.locFilter)
                }
            }
        }
        console.log('init', init);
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
        if (this.selectedTabIndx == 5) {
            console.log(this.selectedTabIndx);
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
                },
                {
                    label: 'Action',
                    key: 'action'
                },
                {
                    label: 'Created At',
                    key: 'createdAt'
                }
            ];

        } else if (this.selectedTabIndx == 0 || this.selectedTabIndx == 1 || this.selectedTabIndx == 2) {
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
                // {
                //     label: 'Staff / Receptionist',
                //     key:'type'
                // },
                {
                    label: 'Contact',
                    key: 'contact'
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
        else {
            this.columnList = this.globalColumnList
        }
        //this.getMoreRecords(init);
        this.onActivate(this.intialEvent);
        this.drawAgain = true;
        this.myTable.onFooterPage({ page: 1 })
    }
    getCouchName(obj) {
        if (obj.coach) {
            let tempobj = obj.coach[0];
            if (tempobj) {
                return tempobj.firstName + ' ' + tempobj.lastName;
            } else {
                return '';
            }
        } else {
            return '';
        }
    }
    onSelect({ selected }) {
        console.log('Select Event', selected, this.selected);
        this.selected.splice(0, this.selected.length);
        this.selected.push(...selected);
    }
    // getCellClass({ row, column, value }) {
    //     console.log(row, column, value);
    //     // return {
    //     //     'is-female': value === 'female'
    //     // };
    // }
    // getRowClass(row) {
    //     console.log(row);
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
        this.getMoreRecords(init);
    }

    fetch(cb) {
        if (this.selectedTabIndx == 0) {
            let obj = {
                "key": "isRegisterd",
                "value": false
            };
            let obj1 = {
                "key": "isRejected",
                "value": false
            }
            this.filterQuery.filters['valueFilters'].push(obj);
            this.filterQuery.filters['valueFilters'].push(obj1);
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
        } else if (this.selectedTabIndx == 3) {
            let obj = {
                "key": "isRejected",
                "value": true
            }
            this.filterQuery.filters['valueFilters'].push(obj);
        } else if (this.selectedTabIndx == 4) {
            let obj = {
                "key": "isDeactivetRequested",
                "value": true
            }
            this.filterQuery.filters['valueFilters'].push(obj);
        } else if (this.selectedTabIndx == 5) {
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
                this.listLoader = false;
                // let showerror = JSON.parse(err._body);
                // this.ErrorshowService.Showerror(showerror); 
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
        console.log('obj', obj);

        var url = '/staffDetail/' + obj.id;
        if (obj.status == 'available') {
            //  url = '/atheleteDetail/'+obj.id+'/approved';
            url += '/approved/' + obj.type;
        } else {
            //url = '/atheleteDetail/'+obj.id+'/unapproved';
            url += '/unapproved/' + obj.type;
        }
        if (this.selectedTabIndx == 4) {
            //  url = '/atheleteDetail/'+obj.id+'/deReq';
            url = '/staffDetail/' + obj.id + '/deReq/' + obj.type;
        }
        // if(this.selectedTabIndx == 5){
        //     url = '/injuryReport/staff/'+obj.id;
        // }
        console.log('url', url);
        if (this.selectedTabIndx == 5) {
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
                            "value": obj.coach[0]._id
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
        console.log(obj);
        this.setValueDialogue = {};
        this.setValueDialogue = obj;
        console.log(this.absenceReqModel);
        this.absenceReqModel.openExportModel('coah', data);
    }
    onActivate(event) {
        this.rowsNumber = 0;
        console.log('Activate Event', event);
        console.log(event);
        console.log(1, this.totalCount);
        if (event.page == 1 && this.totalCount >= 10) {
            this.rowsNumber = 10;
            console.log(2);
        } else if (event.page == 1 && this.totalCount < 10) {
            console.log(3)
            this.rowsNumber = this.totalCount;
        } else {
            console.log(4);
            console.log((this.totalCount - ((event.page - 1) * 10)));
            if ((this.totalCount - ((event.page - 1) * 10)) >= 10 || (this.totalCount - (event.page * 10)) >= 0) {
                this.rowsNumber = 10 * (Number(event.page))
            } else {
                this.rowsNumber = (10 * (Number(event.page) - 1)) + this.totalCount % 10;
            }

            console.log(this.rowsNumber);
        }

    }
}
