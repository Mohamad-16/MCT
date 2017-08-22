import { Component } from '@angular/core';
import { Router , ActivatedRoute } from '@angular/router';
import {MapService} from '../services/errMapServices/errMapService';
import {MESSAGES} from "../services/messages/messages.services";
import {MdSnackBar} from '@angular/material';


@Component({
    selector: 'team',
    templateUrl: './teams.html',
    styleUrls: ['./teams.scss']
})
export class TeamComponent {

    rows = [];
    columnList : any;
    count = 0;
    drawAgain : boolean  = false;
    param : any;
    totalCount : number = 10;
    filterQuery:any;

    constructor(private router: Router , private route: ActivatedRoute,public snackBar: MdSnackBar) {
        //this.fetch((data) => { this.rows = data; });
    }

    ngOnInit(){
        this.filterQuery= {
            "index": 0,
            "limit": 10,
            "filters":[]
        };
        this.columnList = [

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
                        label: 'Team Name',
                        key:'name'
                    },
                    {
                        label: 'Location',
                        key:'location',
                        width : 30
                    }
        ];
        this.route.params.subscribe( params =>
            this.param = params);
        this.getInitialData((data) => {
            this.totalCount = data.length;
            for (let i = 0; i < this.filterQuery.limit; i++) {
                if(data[i]){
                    data[i]['setindex'] = i+1;
                }
            }
            var updateRow = data.splice(0, this.filterQuery.limit);
            for(let obj of updateRow){
                this.rows.push(obj);
            }
        });

    }


    getInitialData(cb){
        const req = new XMLHttpRequest();
        req.open('GET', 'assets/data/teamLists/teamLists.json');
        req.onload = () => {
            cb(JSON.parse(req.response));
        };
        req.send();
    }

    getMoreRecords(event) {
        console.log(event);
        event.offset = event.offset+1;
        this.filterQuery.index =(event.offset-1)*this.filterQuery.limit;
        this.getInitialData((data) => {
            console.log('data' , data);
            const start = this.filterQuery.index
            const end = start + this.filterQuery.limit;
            this.totalCount = data.length;
            console.log('start' , start , 'end' , end);
            for (let i = start; i < end; i++) {
                if(data[i]){
                    data[i]['setindex'] = i+1;
                }
            }
            this.rows = [];
            var updateRow = data.splice(start, end);
            console.log('updateRow', updateRow);
            for(let obj of updateRow){
                this.rows.push(obj);
            }
            console.log('rowData',  this.rows);
        });
    }

    getCellClass(){
        return ' testShellclass';
    }

    onSelect(selected){
        console.log('selected' , selected);
    }

    viewDetail(data){
        this.router.navigate(['editTeam/'+data.id]);
        console.log(data);
    }

    copyEmailId(){
        this.snackBar.open(MESSAGES.msg["copyMailIds"],'', {
            duration: 3000
        });
    }
}
