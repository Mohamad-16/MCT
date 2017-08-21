import {Component} from '@angular/core';
import { Router , ActivatedRoute } from '@angular/router';
import {MdSnackBar} from '@angular/material';
import {MapService} from '../services/errMapServices/errMapService';
import {MESSAGES} from "../services/messages/messages.services";
import {REGEX} from "../services/regx.service";

@Component({
    selector : 'newTeam',
    templateUrl : './newTeam.html',
    styleUrls : ['./newTeam.scss']
})

export class NewTeamComponent {

    reportObj : any ={};
    createDOM : boolean = false;
    param : any;
    totalCount:number = 0;
    filterQuery:any;
    metaJsonfile : any;
    metaColumnList : any;
    count = 0;
    rows = [];
    drawAgain : boolean  = false;
    tabListArr : any = ['Athletes', 'Coaches' , 'Events'];
    toEnableEditLink : any = [0 , 1, 2];
    selectedTabIndx : number = 0;
    columnList : any;
    locationListArr : any;
    teamdata : any;
    editOrNew : string = 'new';

    constructor(private router: Router , private route: ActivatedRoute, public snackBar: MdSnackBar){

    }

    ngOnInit(){

        this.route.params.subscribe( params =>
            this.param = params);
        console.log('this.param' , this.param);
        this.teamdata = {};
        if(this.param.teamlId){
            this.editOrNew = 'edit';
            this.teamdata.name = 'Bullets';
            this.teamdata.location = 'L006';
        }

        this.filterQuery= {
            "index": 0,
            "limit": 10,
            "filters":[]
        };

        this.metaJsonfile = [
            'assets/data/athlete/active.json',
            'assets/data/staff/active.json',
            'assets/data/event/eventList.json'
        ];

        this.metaColumnList = [
            {
                mycolumn : [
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
                        label: 'Action',
                        key:'deleteAction',
                        width : 30
                    },
                ]
            },
            {
                mycolumn : [
                    {
                        label: '#',
                        key:'setindex',
                        width : 10
                    },
                    {
                        label: 'ID',
                        key:'id',
                        width : 30
                    }, {
                        label: 'Name',
                        key:'name'
                    },
                    {
                        label: 'Action',
                        key:'deleteAction',
                        width : 30
                    },
                ]
            },
            {
                mycolumn : [
                    {
                        label: '#',
                        key:'setindex',
                        width : 10
                    },
                    {
                        label: 'ID',
                        key:'id',
                        width : 30
                    }, {
                        label: 'Date',
                        key:'date'
                    },
                    {
                        label: 'Name',
                        key:'name'
                    },
                    {
                        label: 'Type',
                        key:'type'
                    },
                ]
            }
        ];

      this.athleteDetailTabChange();
      this.locationList();

    }



    fetch(cb) {
        const req = new XMLHttpRequest();

        req.open('GET', this.metaJsonfile[this.selectedTabIndx]);

        req.onload = () => {
            cb(JSON.parse(req.response));
        };

        req.send();

    };


    athleteDetailTabChange(){
        console.log(this.selectedTabIndx);
        var init = {
            offset : 0
        };
        this.filterQuery= {
            "index": 0,
            "limit": 10,
            "filters":[]
        };
        this.getColumnList();
        this.getMoreRecords(init);
    }

    getColumnList(){
        this.columnList = this.metaColumnList[this.selectedTabIndx]['mycolumn'];
        console.log('this.columnList', this.columnList);
    }

    //pagination Event
    getMoreRecords(event) {
        console.log(event);
        event.offset = event.offset+1;
        this.filterQuery.index =(event.offset-1)*this.filterQuery.limit;
        console.log("count",this.filterQuery);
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


    deleteAction_list(res){
        var afterDelete =  JSON.parse(JSON.stringify(this.rows));
        afterDelete.splice(res-1,1);
        this.totalCount = afterDelete.length;
        this.rows = [];
        for(let i=0; i < afterDelete.length; i++ ){
            afterDelete[i]['setindex'] = i+1;
            this.rows.push( afterDelete[i]);
        }

        console.log('  this.rows' ,   this.rows)
    }

    deleteTeam(res){
        console.log('team deleted..');
        this.router.navigate(['Teams']);
    }

    locationList(){
        const req = new XMLHttpRequest();
        req.open('GET', 'assets/data/location/locationList.json');

        req.onload = () => {
            console.log('req.response',(JSON.parse(req.response)));
            this.locationListArr = JSON.parse(req.response);
        };

        req.send();
    }

    copyEmailId(){
        this.snackBar.open(MESSAGES.msg["copyMailIds"],'', {
            duration: 3000
        });
    }



}