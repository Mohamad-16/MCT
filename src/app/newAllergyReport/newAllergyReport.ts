import { Component, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { MapService } from '../services/errMapServices/errMapService';
import { MESSAGES } from "../services/messages/messages.services";
import { REGEX } from "../services/regx.service";
import { Location } from '@angular/common';
import { Ng2AutoCompleteModule } from 'ng2-auto-complete';
import { DomSanitizer, SafeHtml } from "@angular/platform-browser";
import { SettingService } from '../services/settingService';
import { ErrorshowService } from '../services/error_show.service';
import * as moment from 'moment';


@Component({
    selector: 'newAllergyReport',
    templateUrl: './newAllergyReport.html',
    styleUrls: ['newAllergyReport.scss']
})

export class NewAllergyReport {
    dte_dob: any = new Date();
    list: any = {
        status: false
    }

    createDOM: boolean = false;
    param: any;
    selectedUser: any;
    arrayOfStrings: any;
    errorMap: any;
    allergyDate: Date;
    listLoader: boolean = false
    athletList: any = [];
    reqObj: any = {
        "athleteId": "",
        "allergyReport": "",
        "startDate": ""
    };


    constructor(public ErrorshowService: ErrorshowService, private SettingService: SettingService, private _sanitizer: DomSanitizer, private router: Router, private route: ActivatedRoute, private _location: Location) {
        this.getAthletList();
        this.errorMap = new MapService()
        this.allergyDate = new Date()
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

    validateReport() {
        if (this.reqObj.athleteId == "") {
            this.errorMap.put("athleteError", "Please choose an athlete.")
        }
        else {
            this.errorMap.remove("athleteError")
        }

        if (this.reqObj.allergyReport == "") {
            this.errorMap.put("allergyReportError", "Please enter the allergy report")
        }
        else {
            this.errorMap.remove("allergyReportError")
        }

        if (this.errorMap.isEmpty()) {
            return true;
        } else {
            return false;
        }
    }


    saveAllergy() {

        this.reqObj.startDate = moment(this.allergyDate).format('YYYY-MM-DD')

        if (this.validateReport()) {
            this.listLoader = true
            this.SettingService.createAllergyReport(this.reqObj).subscribe(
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
        }
    }

    validateDate() {
        if (moment(this.allergyDate).isAfter(moment())) {
            this.errorMap.put("futureDataError", "The allergy date cannot be in future.")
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
    }
}