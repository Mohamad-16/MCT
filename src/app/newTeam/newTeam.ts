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
    floorListArr: any;
    floorBol: boolean= false;
    teamdata : any;
    editOrNew : string = 'new';
    errorMap : any;
    athleteListArr : any;
    coachListArr : any;
    allArrList : any;
    selected = [];
    locations : any = [];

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
            location : '',
            maxAthelte : 5,
            maxCoach : 5
        };
        if(this.param.teamlId){
            this.editOrNew = 'edit';
            this.teamdata.name = 'Bullets';
            this.teamdata.location = 'L006';
            this.teamdata.floor = "";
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

        this.allArrList = ['athleteListArr', 'coachListArr'];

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
        console.log(this.allArrList[this.selectedTabIndx]);
        console.log(this[this.allArrList[this.selectedTabIndx]]);

        var init = {
            offset : 0
        };
        this.filterQuery= {
            "index": 0,
            "limit": 5,
            "filters":[]
        };
        this.getColumnList();
        if(typeof this[this.allArrList[this.selectedTabIndx]] == 'undefined'){
            if(this.editOrNew == 'edit'){
                this.getMoreRecords(init);
            }
        }
        else {
            console.log('in else partttt');
            this.rows =  this[this.allArrList[this.selectedTabIndx]]
        }

    }

    getColumnList(){
        this.columnList = this.metaColumnList[this.selectedTabIndx]['mycolumn'];
        console.log('this.columnList', this.columnList);
    }

    getMoreRecords(event) {
        this.fetch((data) => {
            var i = 1;
            this.rows = [];
            for(let obj of data){
                obj['setindex'] = i;
                this.rows.push(obj);
                i++;
            }
            this[this.allArrList[this.selectedTabIndx]] = JSON.parse(JSON.stringify(this.rows));
        });
    }


    deleteAction_list(res){
        var afterDelete =  JSON.parse(JSON.stringify(this.rows));
        afterDelete.splice(res-1,1);
       // this.totalCount = afterDelete.length;
        this.rows = [];
        for(let i=0; i < afterDelete.length; i++ ){
            afterDelete[i]['setindex'] = i+1;
            this.rows.push( afterDelete[i]);
        }
        this[this.allArrList[this.selectedTabIndx]] = JSON.parse(JSON.stringify(this.rows));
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
        req.open('GET', 'assets/data/location/locationList1.json');

        req.onload = () => {
            console.log('req.response',(JSON.parse(req.response)));
            this.locationListArr = JSON.parse(req.response);
        };

        req.send();
    }
    floorList(selectedLocation): void {
        // console.log(this.locationListArr);
        // console.log(selectedLocation);
        for(var i = 0; i < this.locationListArr.length; i++){
            if(this.locationListArr[i].id == selectedLocation && this.locationListArr[i].floors[0].floorName.length != 0){
                //console.log(this.locationListArr[i]);
                this.floorBol = true;
                this.floorListArr = this.locationListArr[i].floors;
            }else{
                this.floorBol = false;
            }
        }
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
            this[this.allArrList[this.selectedTabIndx]] = JSON.parse(JSON.stringify(this.rows));

            // this.totalCount = this.rows.length;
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
        var regexp_number = new RegExp(REGEX.number);
        this.teamdata.name = this.teamdata.name.replace(regexp_empty , '');
        this.teamdata.location = this.teamdata.location.replace(regexp_empty, '');

        if(!this.teamdata.name || this.teamdata.name == ''){
            this.errorMap.put("teamName",MESSAGES.msg["ERR5"]);
        }

        if(!this.teamdata.location || this.teamdata.location == ''){
            this.errorMap.put("teamLocation",MESSAGES.msg["ERR9"]);
        }
        if(!this.teamdata.maxAthelte || this.teamdata.maxAthelte == '' || !regexp_number.test(this.teamdata.maxAthelte)){
            this.errorMap.put("maxAthelte",MESSAGES.msg["ERR11"]);
        }
        else {
            console.log('loggini', parseInt(this.teamdata.maxAthelte) > this.athleteListArr.length, this.teamdata.maxAthelte, this.athleteListArr.length)
            if(typeof this.athleteListArr != 'undefined' && parseInt(this.teamdata.maxAthelte) < this.athleteListArr.length){
                this.errorMap.put("athleteListLonger",MESSAGES.msg["ERR12"]);
            }
        }
        if(!this.teamdata.maxCoach || this.teamdata.maxCoach == '' || !regexp_number.test(this.teamdata.maxCoach)){
            this.errorMap.put("maxCoach",MESSAGES.msg["ERR11"]);
        }
        else {
            if(typeof this.coachListArr != 'undefined' && parseInt(this.teamdata.maxCoach) < this.coachListArr.length){
                this.errorMap.put("coachlistLonger",MESSAGES.msg["ERR13"]);
            }
        }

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

    onSelect({ selected }) {
        console.log('Select Event', selected, this.selected);

        this.selected.splice(0, this.selected.length);
        this.selected.push(...selected);
    }

    onActivate(event) {
        console.log('Activate Event', event);
    }

    existingEvent(){
       // this.router.navigate([])
        this.router.navigate(['/eventDetail/'+'E0092017112420171127']);
    }
    // addExistingEvent(){
    //      this.router.navigate(['/newEvent']]);
    // }

}