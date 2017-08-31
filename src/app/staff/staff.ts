import { Component ,ChangeDetectorRef , ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import {MapService} from '../services/errMapServices/errMapService';
import {MESSAGES} from "../services/messages/messages.services";
import {REGEX} from "../services/regx.service";
import {JazzDialogComponent} from "../shared/export/exportDialogue";
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import * as $ from "jquery";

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
    @ViewChild(NgxDatatableModule) datatable;

    constructor(private router: Router , private cd: ChangeDetectorRef) {
       // this.fetch((data) => { this.rows = data; });
        this.errorMap = new MapService();
    }

    ngOnInit(){
        this.metaJsonfile = [
            'assets/data/staff/pending.json',
            'assets/data/staff/active.json',
            'assets/data/staff/inactive.json',
            'assets/data/staff/rejected.json',
            'assets/data/staff/deactivationReq.json',
            'assets/data/staff/injuryReport.json'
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
                label: 'Coach / Receptionist',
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
        event.offset = event.offset+1;
        this.filterQuery.index =(event.offset-1)*this.filterQuery.limit;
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
        var init = {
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
                    label: 'Date of Injuiry',
                    key:'doi'
                },
                {
                    label: 'DOB',
                    key:'dob'
                },
                {
                    label: 'Age',
                    key:'age'
                },
                {
                    label: 'Submitted By',
                    key:'submittedBy'
                }
            ];
        }
        else {
            this.columnList = this.globalColumnList
        }
        this.getMoreRecords(init);
        this.drawAgain = true;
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
        if(this.selectedTabIndx == 5){
            url = '/injuryReport/staff/'+obj.id;
        }
        console.log('url', url);
        this.router.navigate([url]);
    }

    setDynamicClass(prm){
        return prm;
    }

    ngAfterViewInit(){
        $('material-datepicker .datepicker').append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-10"></span>');
    }
}
