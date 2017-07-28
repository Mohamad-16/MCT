import {Component} from '@angular/core';
import { Router } from '@angular/router';
import {MapService} from '../services/errMapServices/errMapService';
import {MESSAGES} from "../services/messages/messages.services";
import {REGEX} from "../services/regx.service";
import {JazzDialogComponent} from "../shared/export/exportDialogue";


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
    columnList : any;
    totalCount:number = 0;
    filterQuery:any;
    metaJsonfile : any;
    drawAgain : boolean  = false;


    constructor( private router: Router){
        this.errorMap = new MapService();
    }

    ngOnInit(){
        this.metaJsonfile = [
            'assets/data/athlete/pending.json',
            'assets/data/athlete/active.json',
            'assets/data/athlete/rejected.json',
            'assets/data/athlete/deactivationReq.json',
            'assets/data/athlete/injuryReport.json'
        ]
        this.columnList=[
            {
                label: '#',
                key:'setindex',
                width : 10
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
            {
                label: 'Emg Contact Name',
                key:'emergencyContactName'
            },

            {
                label: 'Emg Contact',
                key:'emergencyContact'
            },
            {
                label: 'Location',
                key:'location'
            },
            {
                label: 'Status',
                key:'status',
                width : 30
            },
            {
                label: 'Active/Inactive',
                key:'activeInactive'
            }
        ];
        this.getInitialData();
    }

    getInitialData(){
      this.onChangeTab();
    }



    //pagination Event
    getMoreRecords(event) {
        console.log(event);
        event.offset = event.offset+1;
        this.filterQuery.index =(event.offset-1)*this.filterQuery.limit;
        console.log("count",this.filterQuery);
        /*  if (this.filterQuery.text != null && this.filterQuery.text != '') {
         // this.searchFilter(this.modelSearchReq);
         }else{
         // this.userList(this.modelSearchReq);
         }*/
        this.drawAgain = false;
        this.fetch((data) => {
            const start = this.filterQuery.index
            const end = start + this.filterQuery.limit;
            const rows = [];
            this.totalCount = data.length;
          //  console.log('totalCount', this.totalCount);
            for (let i = start; i < end; i++) {
                if(data[i]){
                    data[i]['setindex'] = i+1;
                    rows[i] = data[i];
                }
            }
            this.rows = rows;
            console.log('rows' , rows);
            this.drawAgain = true;
        });
    }

    onChangeTab(){
        console.log(this.selectedTabIndx);
        var init = {
            offset : 0
        };
        this.filterQuery= {
            "index": 0,
            "limit": 10,
            "filters":[]
        };
        this.getMoreRecords(init);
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

    exportFun(){

    }

    viewDetail(obj){
        console.log('obj', obj);
        this.router.navigate(['/atheleteDetail/'+obj.id]);
    }


}

