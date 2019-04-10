import { Component,OnInit, ViewChild} from "@angular/core";
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { Location } from '@angular/common';
import * as $ from "jquery";
import * as moment from 'moment';

@Component({
    selector: 'AttendanceView',
    templateUrl : 'attendanceView.html',
    styleUrls : ['attendanceView.scss']
})
export class AttendanceView implements OnInit{
    selectedTabIndx: number = 0;
    rows: any = [];
    selected : any;
    openRightContainer: boolean;
    visibility: string;
    currentPage: number;
    cIndex: string;
    totalCount: number = 0;
    metaJsonfile: any = [];
    columnList: any;
    globalColumnList: any;
    viewValue: number = 0;
    leftIcon: boolean = true;
    rightIcon: boolean = false;
    firstDate: any;
    lastDate: any;
    rowsNumber: any = 0;
    initialEvent: any = {
        page : 1
    }
    @ViewChild(NgxDatatableModule) datatable;

    constructor(private location: Location) {
        console.log()
    }
    ngOnInit(){
        setTimeout(()=>{
            $('.mat-list-item').removeClass('open');  // remoce active class
            $('.Calendar_state').addClass('open');// add open class

        },1000)
        /*
         This array of string are url of the Json files
         */
        this.metaJsonfile = [
            'assets/data/attendance/attendanceAthlete.json',
            'assets/data/attendance/attendanceCoach.json'
        ]
        this.onChangeTab();
           this.globalColumnList = [
                {
                    label: '#',
                    key:'setindex',
                    //width : 30,
                    //dynamicClass : 'width60px'
                },
                // {
                //     label: 'ID',
                //     key:'id',
                //     width : 150,
                //     dynamicClass : 'width60px'
                // },
                {
                    label: 'Name',
                    key:'name',
                    // Modified
                    width : 250
                },
               {
                   key:'key1'
               },
               {
                   key:'key2'
               },
               {

                   key:'key3'
               },
               {
                   key:'key4'
               },
               {
                   key:'key5'
               },
               {
                   key:'key6'
               },
               {
                   key:'key7'
               }
               ]

    }
    /*
      This function get data form Json files
      and set the footer page last number(show) of the in data
     */
    getInitialData(cb) {
        const req = new XMLHttpRequest();
        req.open('GET', this.metaJsonfile[this.selectedTabIndx]);
        req.onload = () => {
            cb(JSON.parse(req.response));
            /* Edited by Hareesh */
            console.log(JSON.parse(req.response))
            if(JSON.parse(req.response).length > 10){
                this.rowsNumber = 10;
            }else{
                this.rowsNumber = JSON.parse(req.response).length;
            }
        };
        req.send();
    }
    onChangeTab(): void {
        this.selected = [];
        this.openRightContainer = false;
        this.visibility = 'hidden';
        this.currentPage = 0;
        this.cIndex = '';
        this.viewValue = 0;
        this.getInitialData((data) => {
            console.log('data' , data)
            var i = 1;
            this.rows = [];
            for(let obj of data){
                obj['setindex'] = i;
                this.rows.push(obj);
                i++;
            }
            this.viewData(0);
            this.totalCount = this.rows.length;

        });

        setTimeout(()=>{
            $(".datatable-header-inner").css({
                "background-color" : "#ffffff"
            });
            $(".datatable-footer-inner").css({
                "background-color" : "#ffffff"
            });
        }, 100)

        this.onActivate(this.initialEvent);
    }

    setDynamicClass(prm){
        return prm;
    }
    onChange(event: any): void {
        this.currentPage = event.offset;
    }
    viewDetail(row): void {
        console.log(row);
    }
    eventBack(res){
        console.log(res);
        this.location.back();
    }
    onActivate(event) {
        console.log('Activate Event', event);
        console.log(this.rows.length);
        if(event.page == 1 && this.rows.length >= 10){
            this.rowsNumber = 10;
        }else if(event.page == 1 && this.rows.length < 10){
            this.rowsNumber = this.rows.length;
        }else if(event.page == 1){

        }
        else{
            console.log(this.rows.length-((event.page-1)*10))
            if((this.rows.length-((event.page-1)*10)) >= 10  || (this.rows.length-(event.page*10)) == 0){
                this.rowsNumber =  10*(Number(event.page))
            }else{
                this.rowsNumber = (10*(Number(event.page) - 1))+ this.rows.length%10;
            }
        }

    }

    viewData(viewNumber: number): void {
        this.viewValue = this.viewValue + viewNumber;
        if(this.viewValue  == 0){
            this.leftIcon = true;
        }else{
            this.leftIcon = false;
        }
        if((this.viewValue + 7) < this.rows[0].aryAttendanceList.length){
            this.rightIcon = false;
        }else{
            this.rightIcon = true;
        }
        var globalRows = [];
        console.log(this.rows);
         for(let j = 0 ; j < this.rows.length ; j++) {
             if(this.rows[j].aryAttendanceList[this.viewValue + 0] && (this.rows[j].aryAttendanceList[this.viewValue + 0].date == '24/11/2017' || this.rows[j].aryAttendanceList[this.viewValue + 0].date == '01/12/2017')){
                 this.rows[j].key1 = this.rows[j].aryAttendanceList[this.viewValue + 0].status;
             }else{
                 this.rows[j].key1 = "";
             }
             if( this.rows[j].aryAttendanceList[this.viewValue + 1] && (this.rows[j].aryAttendanceList[this.viewValue + 1].date == '25/11/2017' || this.rows[j].aryAttendanceList[this.viewValue + 1].date == '02/12/2017')){
                 this.rows[j].key2 = this.rows[j].aryAttendanceList[this.viewValue + 1].status;
             }else{
                 this.rows[j].key2 = "";
             }
             if(this.rows[j].aryAttendanceList[this.viewValue + 2] && (this.rows[j].aryAttendanceList[this.viewValue + 2].date == '26/11/2017' || this.rows[j].aryAttendanceList[this.viewValue + 2].date == '03/12/2017')){
                 this.rows[j].key3 = this.rows[j].aryAttendanceList[this.viewValue + 2].status;
             }else{
                 this.rows[j].key3 = "";
             }
             if(this.rows[j].aryAttendanceList[this.viewValue + 3]) {
                 this.rows[j].key4 = this.rows[j].aryAttendanceList[this.viewValue + 3].status;
             }else{
                 this.rows[j].key4 = "";
             }
             if(this.rows[j].aryAttendanceList[this.viewValue + 4]){
                 this.rows[j].key5 = this.rows[j].aryAttendanceList[this.viewValue + 4].status;
             }else{
                 this.rows[j].key5 = "";
             }
             if(this.rows[j].aryAttendanceList[this.viewValue + 5]){
                 this.rows[j].key6 = this.rows[j].aryAttendanceList[this.viewValue + 5].status;
             }else{
                 this.rows[j].key6 = "";
             }
             if(this.rows[j].aryAttendanceList[this.viewValue + 6]){
                 this.rows[j].key7 = this.rows[j].aryAttendanceList[this.viewValue + 6].status;
             }else{
                 this.rows[j].key7 = "";
             }
             globalRows.push(this.rows[j]);
         }
        this.rows = globalRows;
        var date = this.rows[0].aryAttendanceList[this.viewValue + 0].date.slice(3,6) + this.rows[0].aryAttendanceList[this.viewValue + 0].date.slice(0,3)+this.rows[0].aryAttendanceList[this.viewValue + 0].date.slice(6);
        this.firstDate = moment(new Date(date)).format('DD/MM/YYYY');
        this.lastDate = moment(new Date(date)).add(6,'days').format('DD/MM/YYYY');
        for(let i = 0; i < 7; i++){
            var dateColumn = moment(new Date(date));
            this.globalColumnList[3+i].label = dateColumn.add(i,'days').format('DD/MM');
            //this.globalColumnList[3+i].width = 100;
        }
        this.columnList = JSON.parse(JSON.stringify(this.globalColumnList));
    }
}