import {Component} from '@angular/core';
import { Router } from '@angular/router';
import {MapService} from '../services/errMapServices/errMapService';
import {MESSAGES} from "../services/messages/messages.services";
import {REGEX} from "../services/regx.service";


@Component({
    selector : 'athelete',
    templateUrl : './athlete.html',
    styleUrls : ['./athlete.scss']
})

export class AthleteComponent {
    login : any;
    forgot : any;
    showLogin : boolean = true;
    errorMap : any;
    indx : number = 0;
    titleDummy : boolean = false;
    count = 0;
    offset = 0;
    limit = 10;
    showHideTable : boolean = false;
    rows = [];

    columns = [
        { name: 'Company' },
        { name: 'Name' },
        { name: 'Gender' },
        { name: 'Status' }
    ];

    constructor( private router: Router){
        this.errorMap = new MapService();
       /* this.fetch();*/
    }

    ngOnInit(){
        this.page(this.offset, this.limit);
    }

    page(offset, limit) {
        this.fetch((results) => {
            this.count = results.length;

            const start = offset * limit;
            const end = start + limit;
            const rows = [...this.rows];

            for (let i = start; i < end; i++) {
                rows[i] = results[i];
            }

            this.rows = rows;
            this.showHideTable = true;
            console.log('Page Results', start, end, rows);
        });
    }

    onChangeTab(){

       this.doFilter();
    }

    doFilter(){
        this.getAthleteList();
    }

    getAthleteList(){
        console.log('responce..')
    }

    fetch(cb) {
        const req = new XMLHttpRequest();
        req.open('GET', `assets/data/company.json`);

        req.onload = () => {
            cb(JSON.parse(req.response));
        };

        req.send();

    };

    onPage(event) {
        console.log('Page Event', event);
        this.page(event.offset, event.limit);
    }


}

