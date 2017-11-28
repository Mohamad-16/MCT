import { Component,OnInit, ViewChild} from "@angular/core";
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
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
    rowList_musicDoc: any;
    metaJsonfile: any = [];
    columnList: any;
    globalColumnList: any;
    viewValue: number = 0;
    @ViewChild(NgxDatatableModule) datatable;
    constructor() {

    }
    ngOnInit(){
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
                    dynamicClass : 'width60px'
                },
                {
                    label: 'ID',
                    key:'id',
                    //width : 60,
                    //dynamicClass : 'width60px'
                },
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



    getInitialData(cb) {
        const req = new XMLHttpRequest();
        req.open('GET', this.metaJsonfile[this.selectedTabIndx]);
        req.onload = () => {
            console.log(JSON.parse(req.response));
            cb(JSON.parse(req.response));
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
        });

        setTimeout(()=>{
            $(".datatable-header-inner").css({
                "background-color" : "#ffffff"
            });
            $(".datatable-footer-inner").css({
                "background-color" : "#ffffff"
            });
        }, 100)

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
    onActivate(event) {
        console.log('Activate Event', event);
    }

    viewData(viewNumber: number): void {
        this.viewValue = this.viewValue + viewNumber;
        var globalRows = [];
        console.log(this.viewValue);
         for(let j = 0 ; j < this.rows.length ; j++) {
             if(this.rows[j].aryAttendanceList[this.viewValue + 0]){
                 this.rows[j].key1 = this.rows[j].aryAttendanceList[this.viewValue + 0].status;
             }else{
                 this.rows[j].key1 = "";
             }
             if( this.rows[j].aryAttendanceList[this.viewValue + 1]){
                 this.rows[j].key2 = this.rows[j].aryAttendanceList[this.viewValue + 1].status;
             }else{
                 this.rows[j].key2 = "";
             }
             if(this.rows[j].aryAttendanceList[this.viewValue + 2]){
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

        for(let i = 0; i < 7; i++){
            console.log(date);
            var dateColumn = moment(new Date(date));
            this.globalColumnList[3+i].label = dateColumn.add(i,'days').format('DD/MM');
        }
        this.columnList = JSON.parse(JSON.stringify(this.globalColumnList));
        console.log(this.columnList);
    }
}