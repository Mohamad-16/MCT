import { Component,ChangeDetectorRef , ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import {MapService} from '../services/errMapServices/errMapService';
import {MESSAGES} from "../services/messages/messages.services";
import {REGEX} from "../services/regx.service";
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import * as $ from "jquery";

@Component({
    selector: 'setting',
    templateUrl: './settings.html',
    styleUrls: ['./settings.scss']
})
export class SettingComponent {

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
      //  this.fetch((data) => { this.rows = data; });
        this.errorMap = new MapService();
    }

    ngOnInit(){
        this.metaJsonfile = [
            'assets/data/location/locationList.json',
            'assets/data/setup/document.json',
            'assets/data/setup/music.json',
            'assets/data/setup/club.json'
        ];

        this.filterQuery= {
            "index": 0,
            "limit": 10,
            "filters":[]
        };

        this.globalColumnList = [
            {
                list : [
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
                        label: 'Created On',
                        key:'cDate'
                    },
                    {
                        label: 'Action',
                        key:'deleteAction',
                        dynamicClass : 'width60px'
                    }
                ],
            },
            {
                list : [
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
                        label: 'File Name',
                        key:'fileName'
                    },
                    {
                        label: 'Club share status',
                        key:'sharedStatus'
                    },
                    {
                        label: 'Uploaded On',
                        key:'cDate'
                    },
                    {
                        label: 'Action',
                        key:'deleteAction',
                        dynamicClass : 'width60px'
                    }
                ]
            },
            {
                list : [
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
                        label: 'File Name',
                        key:'fileName'
                    },
                    {
                        label: 'Club share status',
                        key:'sharedStatus'
                    },
                    {
                        label: 'Uploaded On',
                        key:'cDate'
                    },
                    {
                        label: 'Action',
                        key:'deleteAction',
                        dynamicClass : 'width60px'
                    }
                ]
            }
        ];


      this.onChangeTab();

    };


    getInitialData(cb) {
        const req = new XMLHttpRequest();
        req.open('GET', this.metaJsonfile[this.selectedTabIndx]);
        req.onload = () => {
            cb(JSON.parse(req.response));
        };
        req.send();
    }

    onChangeTab(){
        if(this.selectedTabIndx != 3){
            this.columnList = this.globalColumnList[this.selectedTabIndx]['list'];
            this.getInitialData((data) => {
                console.log('data' , data)
                var i = 1;
                this.rows = [];
                for(let obj of data){
                    obj['setindex'] = i;
                    this.rows.push(obj);
                    i++;
                }
            });
        }
        else {

        }


        console.log('this.rows', this.rows);
    }

    viewDetail(){

    }


    deleteAction(res){
        var afterDelete =  JSON.parse(JSON.stringify(this.rows));
        afterDelete.splice(res-1,1);
        this.rows = [];
        for(let i=0; i < afterDelete.length; i++ ){
            afterDelete[i]['setindex'] = i+1;
            this.rows.push( afterDelete[i]);
        }
    }

    setDynamicClass(prm){
        return prm;
    }
}
