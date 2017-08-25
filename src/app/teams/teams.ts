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
    currentPage : number = 0;
    timeout: any;
    selected = [];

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
           // this.totalCount = data.length;
            // external pagination.
           /* for (let i = 0; i < this.filterQuery.limit; i++) {
                if(data[i]){
                    data[i]['setindex'] = i+1;
                    this.rows.push(data[i]);
                }
            }*/
          //  var updateRow = data.splice(0, this.filterQuery.limit);
          /*  for(let obj of updateRow){
                this.rows.push(obj);
            }*/
          var i = 1;
            this.rows = [];
          for(let obj of data){
              obj['setindex'] = i;
              this.rows.push(obj);
              i++;
          }
        });

        console.log('this.rows' , this.rows);

    }


    getInitialData(cb){
        const req = new XMLHttpRequest();
        req.open('GET', 'assets/data/teamLists/teamLists.json');
        req.onload = () => {
            cb(JSON.parse(req.response));
            /*const rows = JSON.parse(req.response);
            for(const row of rows) {
               // row.height = Math.floor(Math.random() * 80) + 50;
                row.height = 50;
            }

            cb(rows);*/
        };
        req.send();
    }

    /*getMoreRecords(event) {
        console.log(event);
        event.offset = event.offset+1;
        this.filterQuery.index =(event.offset-1)*this.filterQuery.limit;
        this.getInitialData((data) => {
            console.log('data' , data);
            const start = this.filterQuery.index
            const end = start + this.filterQuery.limit;
            this.totalCount = data.length;
            console.log('start' , start , 'end' , end);
            this.rows = [];
            for (let i = start; i < end; i++) {
                if(data[i]){
                    data[i]['setindex'] = i+1;
                }
            }

           // var updateRow = data.splice(start, end);
           /!* console.log('updateRow', updateRow);
            for(let obj of updateRow){
                this.rows.push(obj);
            }*!/
            console.log('rowData',  this.rows);
        });
    }*/

    getCellClass(){
        return ' testShellclass';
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


    onSelect({ selected }) {
        console.log('Select Event', selected, this.selected);

        this.selected.splice(0, this.selected.length);
        this.selected.push(...selected);
    }

    onActivate(event) {
        console.log('Activate Event', event);
    }

}
