import { Component } from '@angular/core';
import { Router , ActivatedRoute } from '@angular/router';
import {MapService} from '../services/errMapServices/errMapService';
import {MESSAGES} from "../services/messages/messages.services";
import {SharedDataService} from "../services/sharedDataService";
import {MdSnackBar} from '@angular/material';
import {JazzDialogComponent} from "../shared/export/exportDialogue";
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
    rowsNumber: number = 0;
    offsetValue: number = 1;
    locations: any = [];
    constructor(private router: Router , private route: ActivatedRoute,private sharedDataService: SharedDataService,public snackBar: MdSnackBar) {
        //this.fetch((data) => { this.rows = data; });
        this.newTeam();
    }

    ngOnInit(){
        $('.mat-list-item').removeClass('open');  // remoce active class
        $('.Teams_state').addClass('open'); // add active class
        this.filterQuery= {
            "index": 0,
            "limit": 10,
            "filters":[]
        };
        this.columnList = [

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
            if (JSON.parse(req.response).length > 10) {
                this.rowsNumber = 10;
            } else {
                this.rowsNumber = JSON.parse(req.response).length;
            }
        };
        req.send();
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

    exportTeams(){
        this.snackBar.open(MESSAGES.msg["export_teams"],'', {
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

            console.log('Activate Event', event);
            console.log('Activate Event', event);
            this.totalCount= this.rows.length;
            if(event.page){
                this.rowsNumber = 0;
                this.offsetValue = event.page;
                console.log(event.page);
                if(event.page == 1 && this.totalCount >= 10){
                    this.rowsNumber = 10;
                }else if(event.page == 1 && this.totalCount < 10){
                    this.rowsNumber = this.totalCount;
                }else{
                    console.log((this.totalCount-((event.page-1)*10)));
                    if((this.totalCount-((event.page-1)*10)) >= 10 || (this.totalCount-(event.page*10)) >= 0){
                        this.rowsNumber =  10*(Number(event.page))
                    }else{
                        this.rowsNumber = (10*(Number(event.page) - 1))+ this.totalCount%10;
                    }

                    console.log(this.rowsNumber);
                }
            }else {
                console.log(this.offsetValue);
            }



    }

    setDynamicClass(prm){
        return prm;
    }
    newTeam(){
        //console.log('Fired');
        //setTimeout(()=>{
            if (this.sharedDataService.get() == 1){
                this.router.navigate(['newTeam']);
            }
            this.sharedDataService.set(0);
       // },0);
    }
}
