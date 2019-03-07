import {Component , ViewChild} from '@angular/core';
import { Router , ActivatedRoute } from '@angular/router';
import {MapService} from '../services/errMapServices/errMapService';
import {MESSAGES} from "../services/messages/messages.services";
import {REGEX} from "../services/regx.service";
import {Location} from '@angular/common';
import { Ng2AutoCompleteModule } from 'ng2-auto-complete';


@Component({
    selector : 'newAllergyReport',
    templateUrl: './newAllergyReport.html',
    styleUrls : ['newAllergyReport.scss']
})
export class NewAllergyReport{
    radioBtn_1 : any = [
        {
            label : 'Athlete',
            value : 'athlete'
        },
        {
            label : 'Coach',
            value : 'coach'
        }
    ];
    dte_dob :any = new Date();
    list :any = {
        status : false
    }

    reportObj : any ={};
    createDOM : boolean = false;
    param : any;
    selectedUser : any;
    arrayOfStrings : any;



    constructor(private router: Router , private route: ActivatedRoute, private _location: Location){


    }

    ngOnInit(){


        this.route.params.subscribe( params =>
            this.param = params);

        $('.mat-list-item').removeClass('open');  // remoce active class

        if(this.param.param == 'athelete'){
            $('.athelete_state').addClass('open');
        }else {
            $('.Staff_state').addClass('open');  // set active route class
        }

        this.fetch((data) => {
            console.log('data' , data);
            this.reportObj = data;
            this.createDOM = true
        });

        this.arrayOfStrings = [
            {
                "id": 'A9714',
                "value": "Olivia Hughes",
                "email" : "Dorsey@hm.com",
                "number" : "+61 0278 5603"
            },
            {
                "id": 'A8035',
                "value": "Sara Hernandez",
                "email" : "GonzaleJaden@hm.com",
                "contactNumb" : "++61 2279 8301"
            },
            {
                "id": 'A9347',
                "value": "Shay Shaw",
                "email" : "WillaKnox@gm.com",
                "contactNumb" : "+61 3180 6772"
            },
            {
                "id": 'A5485',
                "value": "Ella Fleming",
                "email" : "Deirdrerichmond@gm.com",
                "contactNumb" : "+61 5281 3542"
            },
            {
                "id": 'A6166',
                "value": "Morgan Richard",
                "email" : "Yardley@gm.com",
                "contactNumb" : "+61 3180 6772"
            }
        ];

    }



    fetch(cb) {
        const req = new XMLHttpRequest();
        req.open('GET', 'assets/data/injuryReport/newinjuryReport.json');

        req.onload = () => {
            cb(JSON.parse(req.response));
        };

        req.send();

    };



    calculateAge(){
        console.log('dte_dob', this.dte_dob);
        var dateOfBirth = new Date(this.dte_dob);
        var dateToCalculate = new Date();
        var calculateYear = dateToCalculate.getFullYear();
        var calculateMonth = dateToCalculate.getMonth();
        var calculateDay = dateToCalculate.getDate();

        var birthYear = dateOfBirth.getFullYear();
        var birthMonth = dateOfBirth.getMonth();
        var birthDay = dateOfBirth.getDate();

        var age = calculateYear - birthYear;
        var ageMonth = calculateMonth - birthMonth;
        var ageDay = calculateDay - birthDay;
        var gotAge;

        if (ageMonth < 0 || (ageMonth == 0 && ageDay < 0)) {
            age = age - 1;
        }
        console.log('calculateAge', age)
        // this.athleteDetail.age = Math.ceil(age);;
    }


    backFun(){

        /*   if(this.param.param == 'athelete'){
               console.log('athelete', this.param);
               this.router.navigate(['/athelete']);
           }else {
               console.log('Staff', this.param);
               this.router.navigate(['/Staff']);
           }*/
        this._location.back();
    }

    autoCompleteChanged(event){

    }
}