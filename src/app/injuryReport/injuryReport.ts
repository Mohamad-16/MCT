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
import { ErrorshowService } from '../services/error_show.service';
import * as _ from 'underscore'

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
        this.logAmplitudeEvent('ADMIN_INJURY_REPORT_VIEW');
    }


    ngOnInit() {
        this.route.params.subscribe(params =>
            this.param = params);
        console.log('this.param', this.param);
        this.getInjuryData();
    }

    //log amplitude event 
    logAmplitudeEvent(eventName): void {
        let amplitudeData = {
            eventName: eventName,
            eventProperties: {}
        }
        this.ErrorshowService.logAmplitudeEvent(amplitudeData);
    };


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
        var ageDay = calculateDay - birthDay;

        if (ageMonth < 0 || (ageMonth == 0 && ageDay < 0)) {
            age = age - 1;
        }
        this.data.age = Math.ceil(age);
        console.log('calculateAge', age)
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
        let url = '/atheleteDetail/' + id + '/approved'
        this.router.navigate([url]);
    }

    viewAthleteProfile(): void {
        this.getAthletData(this.data.athleteId);
    }

    formInjuryDetails(injuryDetals): void {
        // let injuryDetals = JSON.parse(localStorage.getItem('currentData'));
        let athleteData = injuryDetals.athlete[0];
        this.data = {
            fname: athleteData.firstName,
            lname: athleteData.lastName,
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
        // var printContents = document.getElementById(divName).innerHTML;
        // var originalContents = document.body.innerHTML;

        // document.body.innerHTML = printContents;

        // window.print();

        // document.body.innerHTML = originalContents;
        // var pdf = new jsPDF('p', 'pt', 'letter');
        // // source can be HTML-formatted string, or a reference
        // // to an actual DOM element from which the text will be scraped.
        // let source = $('#printReport')[0];

        // // we support special element handlers. Register them with jQuery-style 
        // // ID selector for either ID or node name. ("#iAmID", "div", "span" etc.)
        // // There is no support for any other type of selectors 
        // // (class, of compound) at this time.
        // let specialElementHandlers = {
        //     // element with id of "bypass" - jQuery style selector
        //     '#bypassme': function (element, renderer) {
        //         // true = "handled elsewhere, bypass text extraction"
        //         return true
        //     }
        // };
        // let margins = {
        //     top: 80,
        //     bottom: 60,
        //     left: 40,
        //     width: 522
        // };
        // // all coords and widths are in jsPDF instance's declared units
        // // 'inches' in this case
        // pdf.fromHTML(
        //     source, // HTML string or DOM elem ref.
        //     margins.left, // x coord
        //     margins.top, { // y coord
        //     'width': margins.width, // max width of content on PDF
        //     'elementHandlers': specialElementHandlers
        // },

        //     function (dispose) {
        //         // dispose: object with X, Y of the last line add to the PDF 
        //         //          this allow the insertion of new lines after html
        //         pdf.save('Test.pdf');
        //     }, margins);

        // var pdf = new jsPDF('p', 'pt', 'letter', [1200, 900]);
        // html2canvas(document.getElementById('printReport')).then(function (canvas) {
        //     pdf.addImage(canvas.toDataURL("image/jpeg"), 5, 20);
        //     pdf.save()
        // });

    }

    getImageUrl(id) {
        return this.rootUrl + 'file/' + id + '?authorization=' + localStorage.getItem('authorization') + '&docType=USER'
    }
}