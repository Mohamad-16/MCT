import {Component} from '@angular/core';
import { Router , ActivatedRoute } from '@angular/router';
import {MdSnackBar} from '@angular/material';
import {MapService} from '../services/errMapServices/errMapService';
import {MESSAGES} from "../services/messages/messages.services";
import {REGEX} from "../services/regx.service";
import * as $ from 'jquery';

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
    errorMap : any;

    constructor(private router: Router , private route: ActivatedRoute, public snackBar: MdSnackBar){

    }

    ngOnInit(){
        this.errorMap = new MapService();
        $('.mat-list-item').removeClass('open');  // remoce active class
        $('.Teams_state').addClass('open');

        this.route.params.subscribe( params =>
            this.param = params);
        console.log('this.param' , this.param);
        this.teamdata = {
            name : '',
            location : ''
        };
        if(this.param.teamlId){
            this.editOrNew = 'edit';
            this.teamdata.name = 'Bullets';
            this.teamdata.location = 'L006';
        }

        this.filterQuery= {
            "index": 0,
            "limit": 5,
            "filters":[]
        };

        this.metaJsonfile = [
            'assets/data/newTeam/athlete.json',
            'assets/data/newTeam/coach.json',
            'assets/data/event/eventList.json'
        ];

        this.metaColumnList = [
            {
                mycolumn : [
                    {
                        label: '#',
                        key:'setindex',
                        width : 10,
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
                        width : 10,
                        dynamicClass : 'width60px'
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
                        width : 10,
                        dynamicClass : 'width60px'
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
            "limit": 5,
            "filters":[]
        };
        this.getColumnList();
        if(this.editOrNew == 'edit'){
            this.getMoreRecords(init);
        }
    }

    getColumnList(){
        this.columnList = this.metaColumnList[this.selectedTabIndx]['mycolumn'];
        console.log('this.columnList', this.columnList);
    }

    //pagination Event
    getMoreRecords(event) {
        event.offset = event.offset+1;
        this.filterQuery.index =(event.offset-1)*this.filterQuery.limit;
        this.drawAgain = false;
        this.fetch((data) => {
            const start = this.filterQuery.index;
            const end = start + this.filterQuery.limit;
            this.totalCount = data.length;
            for (let i = start; i < end; i++) {
                if(data[i]){
                    data[i]['setindex'] = i+1;
                }
            }
            this.rows = [];
            var rec = JSON.parse(JSON.stringify(data));
            this.rows = rec.splice(start, end);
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
        this.snackBar.open(MESSAGES.msg["delete_success"],'', {
            duration: 1500
        });

        setTimeout(()=>{
            this.router.navigate(['Teams']);
        }, 1500)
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


    addNewAthlete(res){
        console.log('addNewAthlete emiteddd' , res);
        this.addAction(res);
    }

    addNewCoach(res){
        console.log('addNewCoach emiteddd' , res);
        this.addAction(res);
    }

    addAction(res){
        if(res.length > 0) {
            for(let list of res){
                list['setindex'] = this.rows.length + 1;
                this.rows.push(list);
            }
            this.totalCount = this.rows.length;
            console.log('addAction..' ,   this.rows)
        }
    }

    saveTeam(){
        if(this.validation_saveTeam(0)){
            this.snackBar.open(MESSAGES.msg["save_success"],'', {
                duration: 1500
            });

            setTimeout(()=>{
                this.router.navigate(['Teams']);
            }, 1500)
        }
    }

    validation_saveTeam(vCode){
        this.errorMap = new MapService();
        var regexp_empty = new RegExp(REGEX.replaceEmpty);
        this.teamdata.name = this.teamdata.name.replace(regexp_empty , '');
        this.teamdata.location = this.teamdata.location.replace(regexp_empty, '');

        if(!this.teamdata.name || this.teamdata.name == ''){
            this.errorMap.put("teamName",MESSAGES.msg["ERR5"]);
        }

        if(!this.teamdata.location || this.teamdata.location == ''){
            this.errorMap.put("teamLocation",MESSAGES.msg["ERR9"]);
        }

        console.log('this.teamdata', this.teamdata);

        if(this.errorMap.isEmpty()){
            return true;
        }else{
            return false;
        }
    }

    cancelFun(){
        this.router.navigate(['Teams']);
    }


    setDynamicClass(prm){
        return prm;
    }



}