import {Component ,ChangeDetectorRef , ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import {MapService} from '../services/errMapServices/errMapService';
import {MESSAGES} from "../services/messages/messages.services";
import {REGEX} from "../services/regx.service";
import {JazzDialogComponent} from "../shared/export/exportDialogue";
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { AbsenceReqModel, ApprovRejComponent} from "../shared/dialouges/adsence_approvNreject/approvRejectDialouge";
import { NewFamilyModel, NewFamilyModelDialoueComponet } from "../shared/newFamily/newFamilyDialouge";
import {MdSnackBar} from '@angular/material';
import * as $ from "jquery";


@Component({
    selector : 'athelete',
    templateUrl : './athlete.html',
    styleUrls : ['./athlete.scss']
})

export class AthleteComponent {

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
    currentPage : any = 0;
    rowsNumber: number = 0;
    // curPage : number = 0;
    offset: number = 0;
    selected: any = [];
    setValueDialogue: any;
    filterData: any;
    intialEvent: any = {
        page: 1
    }
    @ViewChild(NgxDatatableModule) datatable;
    @ViewChild(AbsenceReqModel) absenceReqModel: AbsenceReqModel;
    @ViewChild(NewFamilyModel) newFamilyModel: NewFamilyModel;
    @ViewChild('myTable') myTable;

    constructor( private router: Router , private cd: ChangeDetectorRef, public snackBar: MdSnackBar){
        this.errorMap = new MapService();
    }

    ngOnInit(){
        this.metaJsonfile = [
            'assets/data/athlete/pending.json',
            'assets/data/athlete/active.json',
            'assets/data/athlete/inactive.json',
            'assets/data/athlete/rejected.json',
            'assets/data/athlete/deactivationReq.json',
            'assets/data/athlete/injuryReport.json',
            'assets/data/staff/leaveRequest.json',
            'assets/data/athlete/allergy.json'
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
                label: 'Contact',
                key:'contact'
            },
            {
                label: 'Primary Parent',
                key:'primaryParent'
            },
            {
                label: 'Contact',
                key:'pContact'
            },
            // {
            //     label: 'Emg Contact Name',
            //     key:'emergencyContactName'
            // },
            //
            // {
            //     label: 'Emg Contact',
            //     key:'emergencyContact'
            // },
            {
                label: 'Location',
                key:'location'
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
        this.columnList = this.globalColumnList
        this.getInitialData();
    }

    getInitialData(){
        this.onChangeTab();
    }



    //pagination Event
    getMoreRecords(event) {
        // console.log(event);
        // event.offset = event.offset+1;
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
            console.log(updateRow);
            if(this.drawAgain){
                for(let obj of updateRow){
                    this.rows.push(obj);
                }
            }
            console.log('rowData',  this.rows);
        });
    }

 /*
   When ever the tab click this function in fired
   that call server respective data is getted
  */
    onChangeTab(){
        // console.log(this.selectedTabIndx);
        // console.log(this.offset);
        this.drawAgain = false;
        this.currentPage = 0;
        this.offset = 0;
        this.selected = [];
        let init = {
            offset : 0
        };
        this.filterQuery= {
            "index": 0,
            "limit": 10,
            "filters":[]
        };
        console.log('init' , init);
        if(this.selectedTabIndx == 5){
            this.columnList = [];
            this.columnList=[
                {
                    key:"checkbox",
                    width : 30,
                    dynamicClass : 'width60px'
                },
                {
                    label: '#',
                    key:'setindex',
                    width : 10,
                    dynamicClass : 'width60px'
                },
                {
                    label: 'ID',
                    key:'id',
                    width : 20
                },
                {
                    label: 'Name',
                    key:'name'
                },
                {
                    label: 'Date of Injury',
                    key:'doi'
                },
                {
                    label: 'DOB',
                    key:'dob'
                },
                {
                    label: 'Age',
                    key:'age',
                    width : 10
                },
                {
                    label: 'Submitted By',
                    key:'submittedBy'
                }
            ];
        }
        else if(this.selectedTabIndx == 1 || this.selectedTabIndx == 2){
            this.columnList = [];
            this.columnList=[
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
                    label: 'Contact',
                    key:'contact'
                },
                {
                    label: 'Primary Parent',
                    key:'primaryParent'
                },
                {
                    label: 'Contact',
                    key:'pContact'
                },
                // {
                //     label: 'Emg Contact Name',
                //     key:'emergencyContactName'
                // },
                //
                // {
                //     label: 'Emg Contact',
                //     key:'emergencyContact'
                // },
                {
                    label: 'Location',
                    key:'location'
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
        }else if(this.selectedTabIndx == 6){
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
                },
                // {
                //     label: 'Status',
                //     key: 'status',
                //     width: 150
                // },
                {
                    label: '',
                    key: 'action'
                }
            ];
        }else if(this.selectedTabIndx == 7){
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
                    label: 'Allergy',
                    key: 'allergy'
                }

            ];
        }
        else {
            this.columnList = this.globalColumnList
        }
        this.onActivate(this.intialEvent);
        this.getMoreRecords(init);
        this.drawAgain = true;
        this.myTable.onFooterPage({page:1})
    }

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
            // if(this.selectedTabIndx == 6){
            //     this.filterDataValue(JSON.parse(req.response));
            // }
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

    exportFun(){

    }
    onSelect({ selected }) {
        console.log('Select Event', selected, this.selected);
        this.selected.splice(0, this.selected.length);
        this.selected.push(...selected);
    }
    viewDetail(obj){
        console.log('obj', obj);
        var url = '/atheleteDetail/'+obj.id;
        if(obj.status == 'available'){
            //  url = '/atheleteDetail/'+obj.id+'/approved';
            url += '/approved';
        }else {
            //url = '/atheleteDetail/'+obj.id+'/unapproved';
            url += '/unapproved';
        }
        if(this.selectedTabIndx == 4){
            url = '/atheleteDetail/'+obj.id+'/deReq';
            // url += '/deReq';
        }
        if(this.selectedTabIndx == 5){
            url = '/injuryReport/athlete/'+obj.id;
        }
        if(this.selectedTabIndx == 7){
            url = '/allergyReport/athlete/'+obj.id
        }
        this.router.navigate([url]);
    }
    onActivate(event) {
        
        console.log('Activate Event', event);
        this.rowsNumber = 0;
        if(event.page == 1 && this.totalCount >= 10){
            this.rowsNumber = 10;
        }else if(event.page == 1 && this.totalCount < 10){
            this.rowsNumber = this.totalCount;
        }else{
            console.log((this.totalCount-((event.page-1)*10)));
            if((this.totalCount-((event.page-1)*10)) >= 10 || (this.totalCount-(event.page*10)) >= 0){
                this.rowsNumber =  10*(Number(event.page))
            }else{
                this.rowsNumber = (10*(Number(event.page) - 1))+ this.totalCount%10;
            }
        }
    }
    setDynamicClass(prm){
        return prm;
    }

    viewMore(obj) {
        console.log(obj);
        this.setValueDialogue = {};
        this.setValueDialogue = obj;
        console.log(this.absenceReqModel);
        this.absenceReqModel.openExportModel(this.setValueDialogue);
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
    ngAfterViewInit(){
        $('.mat-list-item').removeClass('open');  // remoce active class
        $('.athelete_state').addClass('open');  // set active route class
        $('material-datepicker .datepicker').append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-10"></span>');
    }
    exportTeams(){
        this.snackBar.open(MESSAGES.msg["export_teams"],'', {
            duration: 3000
        });
    }
}

