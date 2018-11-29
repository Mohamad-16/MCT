import {Component , ViewChild} from '@angular/core';
import { Router , ActivatedRoute } from '@angular/router';
import {MapService} from '../services/errMapServices/errMapService';
import {MESSAGES} from "../services/messages/messages.services";
import {REGEX} from "../services/regx.service";
import { SettingService } from '../services/settingService';
import { ErrorshowService } from '../services/error_show.service';
import { ToastsManager } from 'ng2-toastr';
import { environment } from '../../environments/environment';
import {Location} from '@angular/common';
import { DomSanitizer, SafeHtml } from "@angular/platform-browser";
import * as $ from 'jquery';
import * as moment from 'moment';

@Component({
    selector : 'newInjuryReport',
    templateUrl : './newInjuryReport.html',
    styleUrls : ['./newInjuryReport.scss']
})

export class NewInjuryReportComponent {
    InjuryType:'';
    athletList:any = [];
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
    reqObj:any ={
        "athleteId": "",
        "date": "",
        "locationId": "",
        "injuiryReport": [],
        "desc": "",
        "treatmentDone": ""
      };
    dte_dob :any = new Date();
    list :any = {
        status : false
    };
    reportObj : any ={};
    createDOM : boolean = false;
    param : any;
    selectedUser : any;
    arrayOfStrings = [];

    constructor(private _sanitizer: DomSanitizer,public toastr: ToastsManager, public ErrorshowService: ErrorshowService, private SettingService: SettingService,private router: Router , private route: ActivatedRoute, private _location: Location,){
        this.getAthletList();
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
        this.arrayOfStrings =  [ {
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
    autocompleListFormatter = (data: any) => {
        let html = `${data.firstName}`;
        return this._sanitizer.bypassSecurityTrustHtml(html);
      }
    getAthletList() {
        let reqObj ={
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
            data=>{
                this.athletList = data.result.data;
            },
            err=>{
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
    saveInjury() {
        this.reqObj.date = moment(new Date(this.reqObj.date)).format('YYYY-MM-DD HH:MM:SS')
       this.reportObj.reportList.forEach(obj => {   
           let insObj = {
               "question":"",
                "options":[],
                "other":""
           }
           if(obj.status) {
               insObj.question=obj.name;
                 obj.childReport.forEach(reportObj => {
                     if(reportObj.status) {
                        insObj.options.push(reportObj.name);
                     }
                 });
                 insObj.other = obj.others.value;
                 this.reqObj.injuiryReport.push(insObj);
           }           
       });
       this.SettingService.createInjuryReport(this.reqObj).subscribe(
           data=>{
            this.toastr.success(data.statusMessage);
            setTimeout(()=>{
                location.reload();
            },2000)
           },
           err=>{
            let showerror = JSON.parse(err._body);
            this.ErrorshowService.Showerror(showerror);
           }
       )
       console.log('request object',this.reqObj);
       console.log('reportObj.reportList',this.reportObj.reportList);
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
        console.log('event',event);
        this.reqObj.athleteId = event._id;
        this.reqObj.locationId = event.prefLocationId[0]._id;

    }
}