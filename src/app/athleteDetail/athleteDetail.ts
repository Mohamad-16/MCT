import {Component} from '@angular/core';
import { Router } from '@angular/router';
import {MapService} from '../services/errMapServices/errMapService';
import {MESSAGES} from "../services/messages/messages.services";
import {REGEX} from "../services/regx.service";
import {JazzDialogComponent} from "../shared/export/exportDialogue";


@Component({
    selector : 'atheleteDetail',
    templateUrl : './athleteDetail.html',
    styleUrls : ['./athleteDetail.scss']
})

export class AthleteDetailComponent {

    errorMap : any;
    selectedTabIndx : number = 0;
    columnList : any;
    totalCount:number = 0;
    filterQuery:any;
    metaJsonfile : any;
    metaColumnList : any
    count = 0;
    rows = [];
    drawAgain : boolean  = false;
    ansRadio_1 : string;
    radioBtn_1 : any = [
        {
            label : 'Active',
            value : 'active'
        },
        {
            label : 'Inactive',
            value : 'inactive'
        }
    ]

    constructor( private router: Router){
        this.errorMap = new MapService();
    }

    ngOnInit(){
        this.metaJsonfile = [
            'assets/data/athleteDetail/familyUnit.json',
            'assets/data/athleteDetail/teams.json',
            'assets/data/athleteDetail/classes.json',
            'assets/data/athlete/deactivationReq.json',
            'assets/data/athlete/injuryReport.json'
        ];

        this.metaColumnList = [{
            mycolumn : [
                {
                    label: '#',
                    key:'setindex'
                },
                {
                    label: 'ID',
                    key:'id'
                },
                {
                    label: 'Name',
                    key:'name'
                },
                {
                    label: 'Type',
                    key:'type'
                },
                {
                    label: 'Contact',
                    key:'contact'
                },
                {
                    label: 'Email',
                    key:'email'
                },
                {
                    label: 'Action',
                    key:'deleteAction'
                },
            ]
        },
            {
                mycolumn : [
                    {
                        label: '#',
                        key:'setindex'
                    },
                    {
                        label: 'ID2',
                        key:'id'
                    }, {
                        label: 'Team Name',
                        key:'name'
                    },
                    {
                        label: 'Action',
                        key:'deleteAction'
                    },
                ]
            },
            {
                mycolumn : [
                    {
                        label: '#',
                        key:'setindex'
                    },
                    {
                        label: 'ID2',
                        key:'id'
                    }, {
                        label: 'Class Name',
                        key:'name'
                    },
                    {
                        label: 'Action',
                        key:'deleteAction'
                    },
                ]
            }
        ]

        this.getInitialData();
    }

    getInitialData(){
        this.athleteDetailTabChange();
    }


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

    doFilter(){
        var init = {
            offset : 0
        };
        this.filterQuery= {
            "index": 0,
            "limit": 10,
            "filters":[]
        };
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


    deleteAction(key, indx){
            console.log('key, indx', key, indx)
    }



}

