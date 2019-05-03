import { Component, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { MapService } from '../services/errMapServices/errMapService';
import { MESSAGES } from "../services/messages/messages.services";
import { REGEX } from "../services/regx.service";
import { Location } from '@angular/common';
import { environment } from '../../environments/environment';
import { SettingService } from '../services/settingService';
import { AthleteService } from '../services/athleteService';
import { from } from 'rxjs/observable/from';

@Component({
    selector: 'injuryReport',
    templateUrl: './injuryReport.html',
    styleUrls: ['./injuryReport.scss']
})

export class InjuryReportComponent {
    dte_dob: any = new Date();

    param: any;
    data: any = false;
    rootUrl: string = environment.apiHost;
    reqFilters: any;
    constructor(private router: Router, private route: ActivatedRoute, private _location: Location, private SettingService: SettingService, private AthleteService: AthleteService) {
        this.reqFilters = {
            "sort": [
                "+firstName"
            ],
            "pagination": {
                "page": 0,
                "limit": 10,
                "index": 0
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": []
            }
        };
    }


    ngOnInit() {
        this.route.params.subscribe(params =>
            this.param = params);
        console.log('this.param', this.param);
        this.getInjuryData();
        // this.formInjuryDetails();
    }


    backFun() {
        /* if(this.param.purl == 'athelete'){
             this.router.navigate(['/athelete']);
         }else {
             this.router.navigate(['/Staff']);
         }*/
        this._location.back();
    }


    calculateAge() {
        console.log('dte_dob', this.data.dob);
        var dateOfBirth = new Date(this.data.dob);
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
        this.data.age = Math.ceil(age);
        console.log('calculateAge', age)
        // this.athleteDetail.age = age;
    }

    getInjuryData(): void {
        let reqObj = this.reqFilters;
        reqObj.filters.valueFilters.push({
            "key": "_id",
            "value": this.param.id
        });
        this.SettingService.getInjuryReport(reqObj).subscribe(res => {
            if (res && res.result && res.result.data && res.result.data[0]) {
                this.formInjuryDetails(res.result.data[0]);
            }
        }, err => {

        })
    }

    getAthletData(id): void {
        // let reqObj = this.reqFilters;
        // reqObj.filters.valueFilters.push({
        //     "key": "_id",
        //     "value": id
        // });
        // this.SettingService.getAtheletList(reqObj).subscribe(res => {
        //     if (res && res.result && res.result.data && res.result.data[0]) {
        // localStorage.setItem('currentData', JSON.stringify(res.result.data[0]));
        let url = '/atheleteDetail/' + id + '/approved'
        this.router.navigate([url]);
        //     }
        // }, err => {

        // })
    }

    viewAthleteProfile(): void {
        this.getAthletData(this.data.athleteId);
    }

    formInjuryDetails(injuryDetals): void {
        // let injuryDetals = JSON.parse(localStorage.getItem('currentData'));
        let athleteData = injuryDetals.athlete[0];
        this.data = {
            fname: athleteData.firstName,
            lanme: athleteData.lastName,
            dob: new Date(athleteData.dob),
            doi: new Date(injuryDetals.date),
            membershipNumber: '',
            minAge: '20',
            maxAge: '35',
            sex: athleteData.gender,
            reports: injuryDetals.details,
            treatment: injuryDetals.treatment,
            createdBy: injuryDetals.createdBy[0],
            athleteId: athleteData._id,
            description: injuryDetals.desc
        };
        this.calculateAge();
    }

    printReport(divName): void {
        var printContents = document.getElementById(divName).innerHTML;
        var originalContents = document.body.innerHTML;

        document.body.innerHTML = printContents;

        window.print();

        document.body.innerHTML = originalContents;
        // this.formInjuryDetails()
    }

    getImageUrl(id) {
        return this.rootUrl + 'file/' + id + '?authorization=' + localStorage.getItem('authorization') + '&docType=USER'
    }
}