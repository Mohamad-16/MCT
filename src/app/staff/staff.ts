import { Component ,ChangeDetectorRef , ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import {MapService} from '../services/errMapServices/errMapService';
import {MESSAGES} from "../services/messages/messages.services";
import {REGEX} from "../services/regx.service";
import {JazzDialogComponent} from "../shared/export/exportDialogue";
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import * as $ from "jquery";
import { AbsenceReqModel, ApprovRejComponent} from "../shared/dialouges/adsence_approvNreject/approvRejectDialouge";
import { NewFamilyModel, NewFamilyModelDialoueComponet } from "../shared/newFamily/newFamilyDialouge";

@Component({
    selector: 'staff',
    templateUrl: './staff.html',
    styleUrls: ['./staff.scss']
})
export class StaffComponent {

    errorMap : any;
    selectedTabIndx : number = 0;
    count = 0;
    rows = [];
    globalColumnList : any;
    columnList : any;
    totalCount:number = 0;
    filterQuery:any;
    metaJsonfile : any;
    drawAgain : boolean  = true;
    loading: boolean = false;
    currentPage : number = 0;
    setValueDialogue: object;
    rowsNumber : any = 0;
    selected : any = [];
    intialEvent: any = {
        page: 1
    }


    @ViewChild(AbsenceReqModel) absenceReqModel: AbsenceReqModel;
    @ViewChild(NewFamilyModel) newFamilyModel: NewFamilyModel;
    @ViewChild(NgxDatatableModule) datatable;
    @ViewChild('myTable') myTable;
    constructor(private router: Router , private cd: ChangeDetectorRef) {
       // this.fetch((data) => { this.rows = data; });
        this.errorMap = new MapService();

    }

    ngOnInit(){
        $('.mat-list-item').removeClass('open');  // remoce active class
        $('.Staff_state').addClass('open'); // add Active class
        this.metaJsonfile = [
            'assets/data/staff/pending.json',
            'assets/data/staff/active.json',
            'assets/data/staff/inactive.json',
            'assets/data/staff/rejected.json',
            'assets/data/staff/deactivationReq.json',
           // 'assets/data/staff/injuryReport.json',
            'assets/data/staff/leaveRequest.json'
        ]
        this.globalColumnList=[
            {
                label: '#',
                key:'setindex',
                width : 30,
                dynamicClass : 'width60px'
            },
            {
                label: 'ID',
                key:'id',
                width : 40
            },
            {
                label: 'Name',
                key:'name'
            },
            {
                label: 'Staff / Receptionist',
                key:'type'
            },
            {
                label: 'Contact',
                key:'contact'
            },
            {
                label: 'Emg Contact Name',
                key:'emergencyContactName'
            },

            {
                label: 'Emg Contact',
                key:'emergencyContact'
            },
            {
                label: 'Status',
                key:'status',
                width : 30,
                dynamicClass : 'text-center'
            },
            {
                label: 'Active/Inactive',
                key:'activeInactive'
            },
            {
                label : 'Form status',
                key:'formStatus'
            }
        ];
        this.columnList = this.globalColumnList;
        this.getInitialData();
    }

    getInitialData(){
        this.onChangeTab();
    }

    getMoreRecords(event) {
        console.log(event);
        var offsetValue = event.offset
        offsetValue = offsetValue + 1
        this.filterQuery.index =(offsetValue - 1)*this.filterQuery.limit;
        this.fetch((data) => {
            const start = this.filterQuery.index
            const end = start + this.filterQuery.limit;
            this.totalCount = data.length;
            for (let i = start; i < end; i++) {
                if(data[i]){
                    data[i]['setindex'] = i+1;
                }
            }
            this.rows = [];
            var updateRow = data.splice(start, end);
            if(this.drawAgain){
                for(let obj of updateRow){
                    this.rows.push(obj);
                }
            }
            console.log('rowData',  this.rows);
        });
    }

    onChangeTab(){
        console.log(this.selectedTabIndx);
        this.drawAgain = false;
        this.currentPage = 0;
        this.selected = [];
        this.currentPage = JSON.parse(JSON.stringify(this.currentPage));
        var init = {
            offset : 0
        };
        this.filterQuery= {
            "index": 0,
            "limit": 10,
            "filters":[]
        };
        console.log('init' , init);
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
            if(this.selectedTabIndx == 5){
            console.log(this.selectedTabIndx);
            this.columnList = [

                {
                    label: '#',
                    key:'setindex',
                    width : 30,
                    dynamicClass : 'width60px'
                },
                {
                    label: 'ID',
                    key: 'id',
                    width : 40
                },
                {
                    label: 'Name',
                    key: 'name',
                    width: 250
                },
                {
                    label: 'From Date',
                    key: 'fDte',
                    width: 150
                },
                {
                    label: 'To Date',
                    key: 'toDte',
                    width: 150
                },
                {
                    label: 'No of Classes',
                    key: 'classes',
                    width: 50
                },
                {
                    label: 'Applied',
                    key: 'appliedDate',
                    width: 150
                }
                ,
                {
                    label: '',
                    key: 'action'
                }
            ];

        }else if (this.selectedTabIndx == 1 || this.selectedTabIndx == 2){
                this.columnList = [];
                this.columnList = [
                    {
                        key:"checkbox",
                        width : 30,
                        dynamicClass : 'width60px'
                    },
                    {
                        label: '#',
                        key:'setindex',
                        width : 30,
                        dynamicClass : 'width60px'
                    },
                    {
                        label: 'ID',
                        key:'id',
                        width : 40
                    },
                    {
                        label: 'Name',
                        key:'name'
                    },
                    {
                        label: 'Staff / Receptionist',
                        key:'type'
                    },
                    {
                        label: 'Contact',
                        key:'contact'
                    },
                    {
                        label: 'Emg Contact Name',
                        key:'emergencyContactName'
                    },

                    {
                        label: 'Emg Contact',
                        key:'emergencyContact'
                    },
                    {
                        label: 'Status',
                        key:'status',
                        width : 30,
                        dynamicClass : 'text-center'
                    },
                    {
                        label: 'Active/Inactive',
                        key:'activeInactive'
                    },
                    {
                        label : 'Form status',
                        key:'formStatus'
                    }
                ]
            }
        else {
            this.columnList = this.globalColumnList
        }
        this.getMoreRecords(init);
        this.onActivate(this.intialEvent);
        this.drawAgain = true;
        this.myTable.onFooterPage({page:1})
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
    doFilter(){
        var init = {
            offset : 0
        };
        this.filterQuery= {
            "index": 0,
            "limit": 10,
            "filters":[]
        };
        //  this.currentPage = 0;

        this.getMoreRecords(init);
        this.getAthleteList();
    }

    getAthleteList(){
        console.log('responce..')
    }

    fetch(cb) {
        const req = new XMLHttpRequest();
        req.open('GET', this.metaJsonfile[this.selectedTabIndx]);

        req.onload = () => {
            cb(JSON.parse(req.response));
            if(JSON.parse(req.response).length > 10){
                this.rowsNumber = 10;
            }else{
                this.rowsNumber = JSON.parse(req.response).length;
            }
        };

        req.send();

    };

    dateFilter(prms){
        if(prms == 'frmDte'){

        }
        else {

        }
        console.log('date chanfefd');
    }

    viewDetail(obj){
        console.log('obj', obj);
        var url = '/staffDetail/'+obj.id;
        if(obj.status == 'available'){
            //  url = '/atheleteDetail/'+obj.id+'/approved';
            url += '/approved/'+obj.type;
        }else {
            //url = '/atheleteDetail/'+obj.id+'/unapproved';
            url += '/unapproved/'+obj.type;
        }
        if(this.selectedTabIndx == 4){
            //  url = '/atheleteDetail/'+obj.id+'/deReq';
            url = '/staffDetail/'+obj.id+'/deReq/'+obj.type;
        }
        // if(this.selectedTabIndx == 5){
        //     url = '/injuryReport/staff/'+obj.id;
        // }
        console.log('url', url);
        this.router.navigate([url]);
    }

    setDynamicClass(prm){
        return prm;
    }

    ngAfterViewInit(){
        $('material-datepicker .datepicker').append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-10"></span>');
    }

    /*
        click view More button
     */
    viewMore(obj) {
        console.log(obj);
        this.setValueDialogue = {};
        this.setValueDialogue = obj;
        console.log(this.absenceReqModel);
        this.absenceReqModel.openExportModel(this.setValueDialogue);
    }
    onActivate(event) {
        this.rowsNumber = 0;
        console.log('Activate Event', event);
        console.log(event);
        console.log(1,this.totalCount);
        if(event.page == 1 && this.totalCount >= 10){
            this.rowsNumber = 10;
            console.log(2);
        }else if(event.page == 1 && this.totalCount < 10){
            console.log(3)
            this.rowsNumber = this.totalCount;
        }else{
            console.log(4);
            console.log((this.totalCount-((event.page-1)*10)));
            if((this.totalCount-((event.page-1)*10)) >= 10 || (this.totalCount-(event.page*10)) >= 0){
                this.rowsNumber =  10*(Number(event.page))
            }else{
                this.rowsNumber = (10*(Number(event.page) - 1))+ this.totalCount%10;
            }

            console.log(this.rowsNumber);
        }

    }
}
