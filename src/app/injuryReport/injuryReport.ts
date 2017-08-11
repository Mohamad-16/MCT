import {Component , ViewChild} from '@angular/core';
import { Router , ActivatedRoute } from '@angular/router';
import {MapService} from '../services/errMapServices/errMapService';
import {MESSAGES} from "../services/messages/messages.services";
import {REGEX} from "../services/regx.service";

@Component({
    selector : 'injuryReport',
    templateUrl : './injuryReport.html',
    styleUrls : ['./injuryReport.scss']
})

export class InjuryReportComponent {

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

    param : any;
    data :any;

    constructor(private router: Router , private route: ActivatedRoute){

    }


    ngOnInit(){
        this.route.params.subscribe( params =>
            this.param = params);
        console.log('this.param' , this.param);
        this.data = {
            fname : 'Steve',
            lanme : 'Jone',
            dob : new Date('20-09-1992')
        }
    }


    backFun(){
        if(this.param.purl == 'athelete'){
            this.router.navigate(['/athelete']);
        }else {
            this.router.navigate(['/Staff']);
        }
    }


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
       // this.athleteDetail.age = age;
    }
}