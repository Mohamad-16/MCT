import { Component, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { MapService } from '../services/errMapServices/errMapService';
import { MESSAGES } from "../services/messages/messages.services";
import { REGEX } from "../services/regx.service";
import { Location } from '@angular/common';
import { environment } from '../../environments/environment';
import { SettingService } from '../services/settingService';
import { AthleteService } from '../services/athleteService';
import { ErrorshowService } from '../services/error_show.service';

@Component({
    selector: 'allergyReport',
    templateUrl: './allergyReport.html',
    styleUrls: ['./allergyReport.scss']
})
export class AllergyReport {
    dte_dob: any = new Date();
    param: any;
    data: any;
    rootUrl: string = environment.apiHost;
    reqFilters: any;
    constructor(private router: Router, private route: ActivatedRoute, private _location: Location, private SettingService: SettingService, private AthleteService: AthleteService, private ErrorshowService: ErrorshowService) {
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
        this.logAmplitudeEvent('ADMIN_ALERGY_REPORT_VISIT');

    }

    //log amplitude event 
    logAmplitudeEvent(eventName): void {
        let amplitudeData = {
            eventName: eventName,
            eventProperties: {}
        }
        this.ErrorshowService.logAmplitudeEvent(amplitudeData);
    };

    ngOnInit() {
        this.route.params.subscribe(params =>
            this.param = params);
        console.log('this.param', this.param);
        this.getAllergyData();
    }


    backFun() {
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
        var ageDay = calculateDay - birthDay;;

        if (ageMonth < 0 || (ageMonth == 0 && ageDay < 0)) {
            age = age - 1;
        }
        this.data.age = age;
        console.log('calculateAge', age)
    }

    getAllergyData(): void {
        let reqObj = this.reqFilters;
        reqObj.filters.valueFilters.push({
            "key": "_id",
            "value": this.param.id
        });
        this.SettingService.getAllergiesList(reqObj).subscribe(res => {
            if (res && res.result && res.result.data && res.result.data[0]) {
                this.formAllegryDetails(res.result.data.filter((allergyReport) => {
                    return allergyReport._id == this.param.id
                })[0]);
            }
        }, err => {

        })
    }

    getAthletData(id): void {
        let url = '/atheleteDetail/' + id + '/approved'
        this.router.navigate([url]);
    }

    viewAthleteProfile(): void {
        this.getAthletData(this.data.athleteId);
    }

    formAllegryDetails(allergyDetail): void {

        let athleteData = allergyDetail.athleteId[0];
        this.data = {
            fname: athleteData.firstName,
            lname: athleteData.lastName,
            dob: new Date(athleteData.dob),
            doa: allergyDetail.allergyStartDate ? new Date(allergyDetail.allergyStartDate) : null,
            membershipNumber: '',
            minAge: '20',
            maxAge: '35',
            sex: athleteData.gender,
            report: allergyDetail.allergyReport,
            createdBy: allergyDetail.createdBy[0] ? allergyDetail.createdBy[0] : null,
            athleteId: athleteData._id,
            pics: allergyDetail.pics ? allergyDetail.pics : []
        };
        this.calculateAge();
    }

    printReport(divName): void {
        var printContents = document.getElementById(divName).innerHTML;
        var originalContents = document.body.innerHTML;

        document.body.innerHTML = printContents;

        window.print();

        document.body.innerHTML = originalContents;

    }

    getImageUrl(id) {
        return this.rootUrl + 'file/' + id + '?authorization=' + localStorage.getItem('authorization') + '&docType=USER'
    }
}