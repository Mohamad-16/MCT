import { Component, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { MapService } from '../services/errMapServices/errMapService';
import { MESSAGES } from "../services/messages/messages.services";
import { REGEX } from "../services/regx.service";
import { SettingService } from '../services/settingService';
import { ErrorshowService } from '../services/error_show.service';
import { ToastsManager } from 'ng2-toastr';
import { environment } from '../../environments/environment';
import { Location } from '@angular/common';
import { DomSanitizer, SafeHtml } from "@angular/platform-browser";
import * as $ from 'jquery';
import * as moment from 'moment';

@Component({
    selector: 'newInjuryReport',
    templateUrl: './newInjuryReport.html',
    styleUrls: ['./newInjuryReport.scss']
})

export class NewInjuryReportComponent {
    InjuryType: '';
    athletList: any = [];
    radioBtn_1: any = [
        {
            label: 'Athlete',
            value: 'athlete'
        },
        {
            label: 'Coach',
            value: 'coach'
        }
    ];
    reqObj: any = {
        "athleteId": "",
        "date": "",
        "locationId": "",
        "injuiryReport": [],
        "desc": "",
        "treatmentDone": ""
    };
    dte_dob: any = new Date();
    list: any = {
        status: false
    };
    reportObj: any = {};
    createDOM: boolean = false;
    param: any;
    selectedUser: any;
    arrayOfStrings = [];
    errorMap: any;
    injuryDate: Date;
    listLoader: boolean = false

    constructor(private _sanitizer: DomSanitizer, public toastr: ToastsManager, public ErrorshowService: ErrorshowService, private SettingService: SettingService, private router: Router, private route: ActivatedRoute, private _location: Location, ) {
        this.getAthletList();
        this.errorMap = new MapService()
        this.injuryDate = new Date()
    }

    ngOnInit() {

        this.route.params.subscribe(params =>
            this.param = params);

        $('.mat-list-item').removeClass('open');  // remoce active class

        if (this.param.param == 'athelete') {
            $('.athelete_state').addClass('open');
        } else {
            $('.Staff_state').addClass('open');  // set active route class
        }

        this.fetch((data) => {
            console.log('data', data);
            this.reportObj = data;
            this.createDOM = true
        });
        this.arrayOfStrings = [{
            "id": 'A9714',
            "value": "Olivia Hughes",
            "email": "Dorsey@hm.com",
            "number": "+61 0278 5603"
        },
        {
            "id": 'A8035',
            "value": "Sara Hernandez",
            "email": "GonzaleJaden@hm.com",
            "contactNumb": "++61 2279 8301"
        },
        {
            "id": 'A9347',
            "value": "Shay Shaw",
            "email": "WillaKnox@gm.com",
            "contactNumb": "+61 3180 6772"
        },
        {
            "id": 'A5485',
            "value": "Ella Fleming",
            "email": "Deirdrerichmond@gm.com",
            "contactNumb": "+61 5281 3542"
        },
        {
            "id": 'A6166',
            "value": "Morgan Richard",
            "email": "Yardley@gm.com",
            "contactNumb": "+61 3180 6772"
        }
        ];
    }
    autocompleListFormatter = (data: any) => {
        let html = `${data.firstName + " " + data.lastName}`;
        return this._sanitizer.bypassSecurityTrustHtml(html);
    }
    getAthletList() {
        let reqObj = {
            "sort": [
                "+firstName"
            ],
            "pagination": {
                "page": 0,
                "limit": 1000,
                "index": 0
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": [
                    {
                        "key": "scopes",
                        "value": "ATHLET"
                    },
                    {
                        "key": "isRegisterd",
                        "value": true
                    },
                    {
                        "key": "isDeleted",
                        "value": false
                    }
                ]
            }
        }
        this.SettingService.getAtheletList(reqObj).subscribe(
            data => {
                this.athletList = data.result.data;
                this.athletList = this.athletList.map((athlete) => {
                    athlete['name'] = athlete.firstName + " " + athlete.lastName
                    return athlete
                })
            },
            err => {
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
            }
        )
    }

    fetch(cb) {
        const req = new XMLHttpRequest();
        req.open('GET', 'assets/data/injuryReport/newinjuryReport.json');

        req.onload = () => {
            cb(JSON.parse(req.response));
        };

        req.send();
    };

    validateReport() {
        if (this.reqObj.athleteId == "") {
            this.errorMap.put("athleteError", "Please choose an athlete.")
        }
        else {
            this.errorMap.remove("athleteError")
        }

        if (this.reqObj.desc == "") {
            this.errorMap.put("descriptionError", "Please describe how the injury happened.")
        }
        else {
            this.errorMap.remove("descriptionError")
        }

        if (this.reqObj.treatmentDone == "") {
            this.errorMap.put("treatmentError", "Please enter the treatment provided.")
        }
        else {
            this.errorMap.remove("treatmentError")
        }

        if (this.errorMap.isEmpty()) {
            return true;
        } else {
            return false;
        }
    }

    validateChildReport() {
        this.reqObj.injuiryReport = []
        this.reportObj.reportList.forEach(obj => {
            let insObj = {
                "question": "",
                "options": [],
                "other": ""
            }
            this.errorMap.remove(obj.id)
            if (obj.status) {
                insObj.question = obj.name;
                obj.childReport.forEach(reportObj => {
                    if (reportObj.status) {
                        insObj.options.push(reportObj.name);
                    }
                });
                insObj.other = obj.others.value;
                if (insObj.options.length == 0 && !insObj.other && insObj.other == "") {
                    this.errorMap.put(obj.id, "Please choose atleast one under this category")
                }
                else {
                    this.errorMap.remove(obj.id)
                }
                this.reqObj.injuiryReport.push(insObj);
            }
        });
    }

    saveInjury() {

        this.reqObj.date = moment(this.injuryDate).format('YYYY-MM-DD')
        this.validateChildReport()

        if (this.reqObj.injuiryReport.length == 0) {
            this.errorMap.put("noInjuryReportError", "Please choose atleast one of the following")
        }
        else {
            this.errorMap.remove("noInjuryReportError")
        }

        if (this.validateReport()) {
            this.listLoader = true
            this.SettingService.createInjuryReport(this.reqObj).subscribe(
                data => {
                    this.ErrorshowService.showRespMesg(data);
                    this.backFun()
                    this.listLoader = false
                },
                err => {
                    this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                    this.listLoader = false
                }
            )
            console.log('request object', this.reqObj);
            console.log('reportObj.reportList', this.reportObj.reportList);
        }
    }


    validateDate() {
        if (moment(this.injuryDate).isAfter(moment())) {
            this.errorMap.put("futureDataError", "The injury date cannot be in future.")
        }
        else {
            this.errorMap.remove("futureDataError")
        }
    }


    backFun() {
        this._location.back();
    }

    autoCompleteChanged(event) {
        console.log('event', event);
        this.reqObj.athleteId = event._id;
        this.reqObj.locationId = event.prefLocationId[0]._id;
    }
}