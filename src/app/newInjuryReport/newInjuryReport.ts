import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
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
import * as _ from 'underscore';
import { FormControl } from '@angular/forms';
import { getName } from 'app/shared/utilities/utils';
@Component({
    selector: 'newInjuryReport',
    templateUrl: './newInjuryReport.html',
    styleUrls: ['./newInjuryReport.scss']
})

export class NewInjuryReportComponent implements OnInit {
    InjuryType: '';
    athletList: any = [];
    athleteNameFormControl = new FormControl();
    filteredAthLetes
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
    locations = []
    @ViewChild("autocompleteTextEl")  autocompleteTextEl:ElementRef
    selectedLocation = localStorage.getItem("locationName")
    isSelectedLocation = this.selectedLocation !== "All Club" 
    constructor(private _sanitizer: DomSanitizer, public toastr: ToastsManager, public ErrorshowService: ErrorshowService, private SettingService: SettingService, private router: Router, private route: ActivatedRoute, private _location: Location, ) {
        this.errorMap = new MapService()
        this.injuryDate = new Date()
        this.logAmplitudeEvent('ADMIN_NEW_INJURY_REP');
        this.filteredAthLetes = this.athleteNameFormControl.valueChanges
            .startWith(null)
            .map(user => user && typeof user === 'object' ? user.firstName : user)
            .map(firstName => firstName ? this.filter(firstName) : this.athletList.slice());
    }
    filter(name: string) {
        return this.athletList.filter((user: any) => (user.firstName + user.lastName).toLowerCase().indexOf(name.toLowerCase()) > -1);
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
            //console.log('data', data);
            this.reportObj = data;
            this.createDOM = true
        });
        this.locationList().then(()=>this.getAthletList())
    }

    //log amplitude event 
    logAmplitudeEvent(eventName): void {
        let amplitudeData = {
            eventName: eventName,
            eventProperties: {}
        }
        this.ErrorshowService.logAmplitudeEvent(amplitudeData);
    };

    fetch(cb) {
        const req = new XMLHttpRequest();
        req.open('GET', 'assets/data/injuryReport/newinjuryReport.json');

        req.onload = () => {
            cb(JSON.parse(req.response));
        };

        req.send();
    };

    autocompleListFormatter = (data: any) => {
        return _.isEmpty(data) ? '' : data.name
    }
    getAthletList() {
        let location = localStorage.getItem("locationName")
        let canAddLocationFilter  = location !== "All Club"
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
                    },
                    {
                        "key": "prefLocationId._id",
                        "value": this.reqObj.locationId
                    }
                ]
            }
        }
        if (!_.isEmpty(this.reqObj.locationId)) {
            this.athletList = []
            this.listLoader = true
            this.athleteNameFormControl.setValue('')
            this.SettingService.getAtheletList(reqObj).subscribe(
                data => {
                    this.athletList = data.result.data.map((athlete) => {
                        athlete['name'] = getName(athlete)
                        return athlete
                    })
                    this.athleteNameFormControl.setValue('')
                    this.listLoader = false
                },
                err => {
                    let showerror = JSON.parse(err._body);
                    this.ErrorshowService.Showerror(showerror);
                    this.listLoader = false
                }
            )
        }
    }
   
    validateReport() {
        if (_.isEmpty( this.reqObj.locationId)) {
            this.errorMap.put("location", MESSAGES.msg["ERR9"])
        }
        else {
            this.errorMap.remove("location")
        }
        if (_.isEmpty(this.reqObj.athleteId)) {
            this.errorMap.put("athleteError", "Please choose an athlete.")
        }
        else {
            this.errorMap.remove("athleteError")
        }

        if (this.reqObj.desc == "" || _.isEmpty(this.reqObj.desc.trim())) {
            this.errorMap.put("descriptionError", "Please describe how the injury happened.")
        }
        else {
            this.errorMap.remove("descriptionError")
        }

        if (this.reqObj.treatmentDone == "" || _.isEmpty(this.reqObj.treatmentDone.trim( ))) {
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

    validateChildReport(id: string = null, validateSub: boolean = true) {
        this.reqObj.injuiryReport = []
        this.reportObj.reportList.forEach(obj => {
            let insObj = {
                "question": "",
                "options": [],
                "other": ""
            }
            if (obj.status) {
                insObj.question = obj.name;
                obj.childReport.forEach(reportObj => {
                    if (reportObj.status) {
                        insObj.options.push(reportObj.name);
                    }
                });
                insObj.other = obj.others.value;
                if (insObj.options.length == 0 && !insObj.other && insObj.other == "" && validateSub) {
                    this.errorMap.put(obj.id, "Please choose at least one under this category")
                }
                else {
                    if ((id && obj.id == id) || validateSub) {
                        this.errorMap.remove(obj.id)
                    }
                }
                this.reqObj.injuiryReport.push(insObj);
            }
            else {
                this.errorMap.remove(obj.id)
            }
        });

        if (this.reqObj.injuiryReport.length == 0 && validateSub) {
            this.errorMap.put("noInjuryReportError", "Please choose at least one of the following")
        }
        else {
            this.errorMap.remove("noInjuryReportError")
        }
    }

    saveInjury() {

        this.reqObj.date = moment(this.injuryDate).format('YYYY-MM-DD')
        this.validateChildReport()
        if (this.validateReport()) {
            this.listLoader = true
            this.SettingService.createInjuryReport(this.reqObj).subscribe(
                data => {
                    this.ErrorshowService.showRespMesg(data);
                    setTimeout(() => {
                        this.backFun()
                    }, 2000);
                    this.listLoader = false
                },
                err => {
                    this.listLoader = false
                    this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                }
            )
            //console.log('request object', this.reqObj);
            //console.log('reportObj.reportList', this.reportObj.reportList);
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

    autoCompleteChanged(obj, event) {
        if (event.source._selected) {
            this.reqObj.athleteId = obj._id;;
        }
        // this.reqObj.athleteId = event._id;
        // this.reqObj.locationId = event.prefLocationId[0]._id;
    }
    onlocationChange(event) {
        this.reqObj.athleteId = ""
        this.getAthletList()
    }
    locationList() {
        return new Promise<void>(resolve=>{
            this.SettingService.getLocationList().subscribe(
                data => {
                    data.result = data.result.filter((location => location.isActive))
                    this.locations = data.result;
                    if (this.locations.length == 0) {
                        this.errorMap.put("location", MESSAGES.msg["UpdateLocation"]);
                    }
                    if (this.isSelectedLocation) {
                        this.reqObj.locationId = this.selectedLocation
                    }
                    else {
                        this.reqObj.locationId =  this.locations[0].id
                    }
                    resolve()
                },
                err => {
                    resolve()
                    this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                }
            )
        
        })
    }
}