import { NgModule, Component, ViewChild, Output, ElementRef, Input, EventEmitter } from '@angular/core';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import * as _ from 'underscore';
import { FileReaderEvent } from "../interface/fileReader.interface";
import { MapService } from '../services/errMapServices/errMapService';
import { MESSAGES } from "../services/messages/messages.services";
import { REGEX } from "../services/regx.service";
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import * as moment from "moment";
import { SettingService } from '../services/settingService';
import { TeamService } from '../services/team.service';
import { AmazingTimePickerService } from 'amazing-time-picker';
import { MomentModule } from 'angular2-moment';

@Component({
    selector: "new_poll",
    templateUrl: "newPollDialouge.html"
})

export class NewPollModel {

    dialogRef: MdDialogRef<NewPollComponent>;
    lastCloseResult: string;
    config: MdDialogConfig = {
        disableClose: false,
        height: '600px',
        width: '700px',
        position: {
            top: '',
            bottom: '',
            left: '',
            right: ''
        }
    };

    @Input() editObj?: any;
    @Input() isEdit?: boolean;
    @Input() editIndex?: number;
    @Output() emitfun = new EventEmitter()


    ngOnInit() {

    }

    constructor(public dialog: MdDialog) { }

    openExportModel() {
        this.dialogRef = this.dialog.open(NewPollComponent, this.config);
        this.dialogRef.componentInstance.editObj = this.editObj;
        this.dialogRef.componentInstance.isEdit = this.isEdit;
        this.dialogRef.componentInstance.editIndex = this.editIndex;

        this.dialogRef.afterClosed().subscribe(result => {
            console.log('result', result);
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
        this.dialogRef.componentInstance.emitParent.subscribe(res => {
            console.log('res', res);
            this.emitfun.emit(res);
        });
        console.log('triggerd model...')
    }
}

@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialougeContent.html',
    styleUrls: ["newstyle.scss"]

})

export class NewPollComponent {

    @Input() isEdit: any;
    @Input() editObj: any;
    @Input() editIndex: any;
    @Output() emitParent = new EventEmitter();
    emptyCheck = false;
    apiLoader = false;
    errorMap: any;
    optionsArr: any;
    polldata: any;
    pollOn: string = '';
    listArr: any = [];
    alreadySelectedItems: any;
    urlArr: any;
    activeStepper: number = 1;
    //for pick time.
    pollStartDate: any = new Date();
    pollEndDate: any = new Date();
    pollStartHour: any = '12:00';
    pollStartMin: any = 0;
    pollEndHour: any = '12:00';
    pollEndMin: any = 0;
    // pollStartHour = '';
    // pollEndHour = '';

    constructor(private atp: AmazingTimePickerService, private SettingService: SettingService, public TeamService: TeamService, public dialogRef: MdDialogRef<NewPollComponent>, private _formBuilder: FormBuilder) {

    }

    ngOnInit() {
        this.errorMap = new MapService();
        this.polldata = {
            question: '',
            options: [],
            pollOn: '',
            responseType: 1,
            pollStarts: new Date(),
            pollEnds: new Date(),
            pollTo: [],
            creater: localStorage.getItem('mct_userName'),
            cDate: moment(),
            responceAudience: 0,
            totalAudience: 100
        };

        console.log('this.polldata', this.polldata)
        this.optionsArr = [
            {
                name: '',
                count: 0,
                choice: '---'
            },
            {
                name: '',
                count: 0,
                choice: '---'
            }
            // ,
            // {
            //     name : '',
            //     count : 0
            // }

        ];
        this.urlArr = {
            team: "getTeamList",
            coach: "",
            club: "getLocationList"
        }
        if (this.isEdit) {
            console.log('isEdit ')
            this.polldata = this.editObj;
            this.pollStartDate = new Date(this.polldata['pollStarts']);
            this.pollEndDate = new Date(this.polldata['pollEnds']);
            this.optionsArr = this.editObj['options'];
            this.alreadySelectedItems = JSON.parse(JSON.stringify(this.polldata.pollTo));
            this.polldata.pollTo = [];
            this.seperateTime();
        }
    }
    open(start) {
        const amazingTimePicker = this.atp.open({
            time: start,
            changeToMinutes: true,
            arrowStyle: {
                background: '#9999ff',
            }
        });
        amazingTimePicker.afterClose().subscribe(time => {
            // this.selectedTime = time;
            this.pollStartHour = time;
            console.log(time)
        });
    }
    openend(end) {
        const amazingTimePicker = this.atp.open({
            time: end,
            changeToMinutes: true,
            arrowStyle: {
                background: '#9999ff',
            }
        });
        amazingTimePicker.afterClose().subscribe(time => {
            // this.selectedTime = time;
            this.pollEndHour = time;
            console.log(time)
        });
    }
    addMoreOption() {
        var obj = {
            name: '',
            removable: true,
            count: 0,
            choice: '---'
        };
        this.optionsArr.push(obj)
    };

    removeOption(i) {
        this.optionsArr.splice(i, 1);
        this.errorMap = new MapService();
    }


    closeModel() {
        this.dialogRef.close();
    }

    savePoll() {
        if (this.validations(1)) {
            this.listArr.filter(list => {
                if (list.status == true) {
                    this.polldata.pollTo.push(list);
                }
            });
            this.polldata.options = this.optionsArr;
            if (this.isEdit) {
                this.polldata['updateIndex'] = this.editIndex;
            }
            if (this.polldata.pollOn != 'staff') {
                if (this.polldata.pollTo.length > 0) {
                    this.emptyCheck = false;
                    this.emitParent.emit(this.polldata);
                    this.closeModel();
                } else {
                    this.emptyCheck = true;
                }
            }
            else {
                this.emitParent.emit(this.polldata);
                this.closeModel();
            }

        }

    }

    backUpdatas() {
        this.alreadySelectedItems = [];
        this.listArr.filter(list => {
            if (list.status == true) {
                this.alreadySelectedItems.push(list);
            }
        });
        console.log('backUpdatas - alreadySelectedItems', this.alreadySelectedItems);

    }

    poll_next() {
        if (this.validations(0)) {
            console.log('poll_next success', this.optionsArr, this.polldata);
        }
    }

    validations(vCode) {
        console.log('inside validation...');
        this.errorMap = new MapService();
        var regexp_empty = new RegExp(REGEX.replaceEmpty);
        if (vCode == 0) {
            this.polldata.question = this.polldata.question.replace(regexp_empty, '');
            if (!this.polldata.question || this.polldata.question == '') {
                this.errorMap.put("question", MESSAGES.msg["ERR20"]);
            }
            let i = 0;
            for (let ops of this.optionsArr) {
                ops.name = ops.name.replace(regexp_empty, '');
                if (!ops.name || ops.name == '') {
                    /*this.errorMap.put("er_optons"+i,MESSAGES.msg["ERR21"]);*/
                    this.errorMap.put("optionsMandatory", MESSAGES.msg["ERR22"]);
                }
                i++;
            }
        }
        else if (vCode == 1) {
            // console.log(this.pollStartDate);
            // console.log(this.pollEndDate);
            // console.log(this.pollStartHour);
            // console.log(this.pollEndHour);
            // var startDate = moment(this.pollStartDate).format('YYYY-MM-DD') + 'T' + this.pollStartHour + ':00.000';
            // console.log(startDate);
            // var endDate = moment(this.pollEndDate).format('YYYY-MM-DD') + 'T' + this.pollEndHour + ':00.000';
            // console.log(endDate);
            // if (moment(startDate).isSameOrAfter(moment(), 'minutes') && moment(startDate).isBefore(moment(endDate))) {
            //     console.log("Valid Start and End Date and Times")
            //     this.polldata.pollStarts = new Date(startDate);
            //     this.polldata.pollEnds = new Date(endDate);
            // }
            // else {
            //     console.log("Invalid Start and End Date and Times")
            // }


            // if(this.pollStartHour >= 24 || this.pollStartHour < 0 ){
            //     this.errorMap.put("pollStartDate",MESSAGES.msg["ERR20"]);
            // }

            // if(this.pollEndHour >= 24 || this.pollEndHour < 0 || this.pollEndMin < 0 || this.pollEndMin >= 60){
            //     this.errorMap.put("pollEndDate",MESSAGES.msg["ERR20"]);
            // }\
            let startTime = 'T' + this.pollStartHour + ':00.000';
            let endTime = 'T' + this.pollEndHour + ':00.000';
            let sDateF = moment(this.pollStartDate).format('YYYY-MM-DD');
            let eDateF = moment(this.pollEndDate).format('YYYY-MM-DD');
            let sDate = sDateF + startTime;
            let eDate = eDateF + endTime;
            var currentDate = new Date();
            var currentHour = currentDate.getHours();
            var currentMinute = currentDate.getMinutes();
            if (this.errorMap.isEmpty() && this.mergeDateTime()) {
                if (moment(sDateF).isSameOrAfter(moment(new Date()).format('YYYY-MM-DD'))) {
                    this.errorMap.remove("startDate");
                    let startHr = this.pollStartHour.substring(0, 2);
                    if (startHr < currentHour) {
                        this.errorMap.put("startTime", MESSAGES.msg["STARTTIME"]);
                    } else if (startHr == currentHour) {
                        this.errorMap.remove("startTime");
                        if (currentMinute < this.pollStartHour.substring(-2)) {
                            this.errorMap.put("startmts", MESSAGES.msg["STARTMTS"]);
                        }
                    } else {
                        this.errorMap.remove("startmts");
                    }
                } else {
                    this.errorMap.put("startDate", MESSAGES.msg["ERR23"]);
                }
                if (moment(sDateF).isSameOrAfter(moment(eDateF))) {
                    this.errorMap.remove("endDate");
                    if (moment(sDateF).isSame(moment(eDateF))) {
                        let startHr = this.pollStartHour.substring(0, 2);
                        if (startHr > this.pollEndHour.substring(0, 2)) {
                            this.errorMap.put("endDate", MESSAGES.msg["ENTTIME"]);
                        } else if (this.pollStartHour == this.pollEndHour.substring(0, 2)) {
                            if (this.pollEndDate.substring(-2) < this.pollStartHour.substring(-2)) {
                                this.errorMap.put("enddatatime", MESSAGES.msg["ENDTMS"]);
                            }
                        }
                    } else {
                        this.errorMap.put("endDate", MESSAGES.msg["ERR24"]);
                    }
                }
                // else {
                //     if(moment(new Date()).isSame(new Date(sDate)))
                //     this.errorMap.remove("startDate");

                //     let currentHour =currentDate.getHours();
                //     console.log('check diff current house',currentHour,this.pollStartHour.substring(0,2));
                //     // if(this.pollStartHour.substring(0,2)>currentHour)
                //     if(this.pollStartHour.substring(0,2)>currentHour){
                //         this.errorMap.put("endDate", MESSAGES.msg["ERR24"]);  //End date and time must be greater than start date and time
                //     }
                //     else if(moment(sDate).isSame(eDate)){
                //         this.errorMap.put("sameTime", MESSAGES.msg["ERR25"]);  //Start time and end time must not be same.
                //     }
                //     else {
                //         this.errorMap.remove("endDate");
                //     }
                // }


                //  return false;

            }
        }
        console.log('this.errorMap', this.errorMap);
        if (this.errorMap.isEmpty()) {
            return true;
        } else {
            return false;
        }
    }

    mergeDateTime() {
        // var startDate = moment(this.pollStartDate).format('YYYY-MM-DD')+'T' + this.singleToDouble(this.pollStartHour) + ':'+this.singleToDouble(this.pollStartMin)+':00:000Z';
        // var endDate = moment(this.pollEndDate).format('YYYY-MM-DD')+'T' + this.singleToDouble(this.pollEndHour) + ':'+ this.singleToDouble(this.pollEndMin)+':00:000Z';

        var startDate = moment(this.pollStartDate).format('YYYY-MM-DD');
        var endDate = moment(this.pollEndDate).format('YYYY-MM-DD');
        this.polldata.pollStarts = new Date(startDate + 'T' + this.pollStartHour + ':00.000');
        this.polldata.pollEnds = new Date(endDate + 'T' + this.pollEndHour + ':00.000');
        return true;
    }

    seperateTime() {
        /* this.pollStartDate = new Date(this.polldata['pollStarts']);
         this.pollEndDate = new Date(this.polldata['pollEnds']);*/

        // this.pollStartHour = moment(this.polldata['pollStarts']).format('HH');
        // this.pollStartMin = moment(this.polldata['pollStarts']).format('MM');

        // this.pollEndHour = moment(this.polldata['pollEnds']).format('HH');
        // this.pollEndMin = moment(this.polldata['pollEnds']).format('MM');
    }

    singleToDouble(srt) {
        return ('0' + srt).slice(-2);
    }


    getListArr() {
        // alert(this.polldata.pollOn);
        this.apiLoader = true;
        this.listArr = [];
        if (this.polldata.pollOn == 'teams') {
            // this.fetchListArr((data) =>{
            //     console.log('getListArr' , data);
            //     this.listArr = data;
            //     this.setUpData();
            // });
            let filter = {
                "sort": [
                    "+name"
                ]
            };
            this.TeamService.getTeamList(filter).subscribe(
                data => {
                    this.listArr = data.result.data;
                    this.apiLoader = false;
                },
                err => {
                    this.apiLoader = false;
                    // let showerror = JSON.parse(err._body);
                    // this.ErrorshowService.Showerror(showerror);
                }
            )
        } else if (this.polldata.pollOn == 'clubs') {
            this.SettingService.getLocationList().subscribe(
                data => {
                    this.listArr = data.result;
                    this.apiLoader = false;
                },
                err => {
                    this.apiLoader = false;
                }
            )
        }
        else {
            this.apiLoader = false;
            console.log('error, cant find the URL to get list.');
        }
    }

    setUpData() {
        var dfltIds = _.pluck(this.alreadySelectedItems, 'id');
        console.log('dfltIds', dfltIds);
        this.listArr.filter(list => {
            if (dfltIds.indexOf(list.id) == -1) {
                list['status'] = false;
            }
            else {
                list['status'] = true;
            }
        });

        console.log(this.listArr);
    }

    onChnageFeedOn() {
        this.emptyCheck = false;

        // this.polldata.pollOn = this.pollOn;
        if (this.polldata.pollOn != 'staff') {
            this.getListArr();
        }

    }

    changeStepper(key) {
        if (key == 2) {
            if (this.validations(0)) {
                this.activeStepper = key;
                this.getListArr();
                console.log('poll_next success', this.optionsArr, this.polldata);
            }
        }
        else if (key == 1) {
            this.backUpdatas();
            setTimeout(() => {
                this.activeStepper = key;
            }, 10)
        }

    }

    fetchListArr(cb) {
        const req = new XMLHttpRequest();
        req.open('GET', this.urlArr[this.polldata.pollOn]);

        req.onload = () => {
            cb(JSON.parse(req.response));
        };

        req.send();

    };


}
