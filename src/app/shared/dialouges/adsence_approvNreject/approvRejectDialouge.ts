import { NgModule, Component, ViewChild, Output, ElementRef, Input, EventEmitter } from '@angular/core';
import { CoreModule } from "../../../core.module";
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import { debug } from "util";
import { AthleteService } from '../../../services/athleteService';
import { SettingService } from '../../../services/settingService';
import * as _ from 'underscore';

//import { Accordion, AccordionGroup} from ''
import { AccordionIm, AccordionGroupIm } from "../../expansion/expansion";
import * as moment from 'moment';
import { from } from 'rxjs/observable/from';
import { ErrorshowService } from '../../../services/error_show.service';
import { isEmpty } from 'rxjs/operator/isEmpty';

@Component({
    selector: "approveReject_absenceReq_c",
    templateUrl: "approvRejectDialouge.html",
    styleUrls: ['approvRejectDialogue.scss']
})

export class AbsenceReqModel {

    dialogRef: MdDialogRef<ApprovRejComponent>;
    @Output() emitfun = new EventEmitter()
    lastCloseResult: string;
    config: MdDialogConfig = {
        disableClose: false,
        height: '500px',
        width: '700px',
        position: {
            top: '',
            bottom: '',
            left: '',
            right: ''
        },
    };
    isGroupOpen = false;
    oneAtATime: boolean = true;
    // @Input() data: any;


    @ViewChild(AccordionIm) AccordionIm: AccordionIm;
    @ViewChild(AccordionGroupIm) AccordionGroupIm: AccordionGroupIm;
    constructor(public dialog: MdDialog) {

    }

    openExportModel(obj, row) {
        //console.log('obj,  row', obj, row);
        this.dialogRef = this.dialog.open(ApprovRejComponent, this.config);
        //console.log('this.data', obj);
        this.dialogRef.componentInstance.type = obj;
        this.dialogRef.componentInstance.rowData = row;

        this.dialogRef.afterClosed().subscribe(result => {
            //console.log(result);
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
        this.dialogRef.componentInstance.emitParent.subscribe(() => {
            this.emitfun.emit();
        });
        //console.log('triggerd model...')
    }
}

@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialougeContent.html',
    styleUrls: ['approvRejectDialogue.scss']
})

export class ApprovRejComponent {

    type: any;
    fDte: any;
    toDte: any;
    name: string;
    description: string;
    classes: number;
    silderOpt: string;
    isGroupOpen = false;
    oneAtATime: boolean = true;
    rejectedData: Array<any> = [];
    approvedData: Array<any> = [];
    listLoader: Boolean = false;
    @ViewChild(AccordionIm) AccordionIm: AccordionIm;
    @ViewChild(AccordionGroupIm) AccordionGroupIm: AccordionGroupIm;

    @Output() dataObjChange = new EventEmitter();
    @Input() rowData: any;
    @Output() emitParent = new EventEmitter()


    groups: Array<any> = [];
    referringTo: any;

    approveFun1(index: any): void {
        //console.log(index);
        this.groups[index].status = 'approved';
        this.groups[index].statusDate = new Date();
        this.approvedData.push(this.groups[index]);
        //console.log('this.groups[index]', this.groups[index]);
        //console.log('this.approvedData', this.approvedData);
    }
    RejectFun1(index: any): void {
        //console.log(index);
        this.groups[index].status = 'rejected';
        this.groups[index].statusDate = new Date();
        this.rejectedData.push(this.groups[index]);
        //console.log('this.groups[index]', this.groups[index]);
        //console.log('this.rejectedData', this.rejectedData);
    }
    undoFun1(index: any): void {
        //console.log(index);
        var deleteIndex: number = this.approvedData.indexOf(this.groups[index])
        if (deleteIndex !== -1) {
            this.approvedData.splice(deleteIndex, 1);
        }
        else {
            deleteIndex = this.rejectedData.indexOf(this.groups[index]);
            if (deleteIndex !== -1) {
                this.rejectedData.splice(deleteIndex, 1);
            }
        }
        this.groups[index].status = 'pending';
        this.groups[index].statusDate = new Date();
        this.groups[index].approvedBy = '';
        //console.log('this.groups[index]', this.groups[index]);
        //console.log('this.approvedData', this.approvedData);
        //console.log('this.rejectedData', this.rejectedData);
    }



    ToggleSlide(id): void {
        //console.log(id);
    }




    get dataObj() {
        return this.type;
    }
    set dataObj(val) {
        this.silderOpt = val;
        this.dataObjChange.emit(val)
    }
    constructor(public dialogRef: MdDialogRef<ApprovRejComponent>, private SettingService: SettingService, private athleteService: AthleteService, private ErrorshowService: ErrorshowService) {

    }

    getFormattedDate(date) {
        return (moment(date.slice(0, -1)).format("DD MMM YYYY"))
    }
    async ngOnInit() {
        //console.log('ngOnInit', this.type, this.rowData);

        if (this.rowData.getAbsenceRequest) {
            this.listLoader = true;
            let coachAbsenceRequest = {

                "sort": ["+firstName"],
                "pagination": {
                    "page": 0,
                    "limit": 5
                },
                "filters": {
                    "type": "VALUE",
                    "valueFilters": [
                        {
                            "key": "_id",
                            "value": this.rowData.getAbsenceRequest
                        }
                    ]
                }
            }

            this.rowData = await this.getDetail(coachAbsenceRequest)
        }
        this.fDte = new Date(this.getFormattedDate(this.rowData.from))
        this.toDte = new Date(this.getFormattedDate(this.rowData.to))
        this.referringTo = this.rowData.refering
        if (this.rowData.coach) {
            var coach = this.rowData.coach[0]
            this.name = coach.firstName + " " + coach.lastName
            this.type = "coah"
        }
        else if (this.rowData.athlete) {
            var athlete = this.rowData.athlete[0]
            this.name = athlete.firstName + " " + athlete.lastName
            this.type = "athlet"
        }
        this.description = this.rowData.desc

        this.classes = 0
        this.isGroupOpen = false;
        let testData = [];
        this.rowData.details.forEach((det, index) => {
            det.approvalDetails.forEach((approveDet, i) => {
                approveDet.event.forEach((eventDet, evetIdx) => {
                    this.classes++
                    this.groups.push({
                        time: eventDet.timeFrom + ' to ' + eventDet.timeTo,
                        eventName: eventDet.tittle,
                        approvedBy: (approveDet.approvedOrRejectedBy && approveDet.approvedOrRejectedBy.length > 0) ? approveDet.approvedOrRejectedBy[0].firstName : '',
                        date: moment(eventDet.dates[0].from).format('DD MMM YYYY') + ' to ' + moment(eventDet.dates[0].to).format('DD MMM YYYY'),
                        team: !_.isEmpty(det.team[0]) ? det.team[0].name : "",
                        status: approveDet.isPending ? "pending" : (approveDet.isApproved ? "approved" : "rejected"),
                        requestId: det.requestId,
                        teamId: !_.isEmpty(det.team[0]) ? det.team[0]._id : "",
                        eventId: eventDet._id,
                        absenceDate: moment(approveDet.date).format('DD MMM YYYY'),
                        notes: approveDet.note,
                        published: approveDet.isPending ? false : true,
                    })
                });
            });
        });
        //console.log('testData', this.groups);
    }

    getDetail(coachAbsenceRequest) {
        return new Promise((resolve, reject) => {
            try {
                this.SettingService.getCoachList(coachAbsenceRequest).subscribe(
                    data => {
                        resolve(data.result.data[0]);
                        this.listLoader = false;
                    },
                    err => {
                        let showerror = JSON.parse(err._body);
                        this.ErrorshowService.Showerror(showerror);
                        this.listLoader = false;
                    }
                )
            }
            catch (e) {
                //console.log("Absence Request Error : " + e);
            }
        });

    }

    approveFun() {
        //console.log('updateStatus', this.dataObj);
        this.statusFun('approved')
        this.dataObj.status = 'approved';
        this.approvedData.push(this.dataObj);
        //console.log('this.approvedData', this.approvedData);

        //this.dialogRef.close();
    }

    RejectFun() {
        //console.log('updateStatus', this.dataObj);
        this.statusFun('rejected')
        this.dataObj.status = 'rejected';
        this.rejectedData.push(this.dataObj);
        //console.log('this.rejectedData', this.rejectedData);

        //this.dialogRef.close();
    }
    undoFun() {

        this.dataObj.coachRemark = "";
        this.statusFun('pending');
        this.dataObj.status = 'pending';
        //this.dialogRef.close();
    }

    confirm() {
        this.listLoader = true;

        let counter = 0;
        let length = this.approvedData.concat(this.rejectedData).length;
        let approveOrReject = (reqData, type) => {
            this.athleteService.approveOrRejectAbsentRequest(reqData, type)
                .subscribe(res => {
                    counter++
                    if (counter == length) {
                        this.listLoader = false;
                        this.ErrorshowService.showRespMesg(res);
                        this.cancel();
                        this.emitParent.emit()
                    }
                }, err => {
                    counter++
                    if (counter == length) {
                        this.listLoader = false;
                        this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                        this.cancel();
                    }
                })
        }
        if (this.approvedData && this.approvedData.length > 0) {
            this.approvedData.forEach((absentReq, index) => {
                let reqData = {
                    "requstId": absentReq.requestId,

                    "eventId": absentReq.eventId,
                    "approve": true,
                    "date": moment(absentReq.absenceDate, "DD MMM YYYY").format("YYYY-MM-DD"),
                    "note": absentReq.notes ? absentReq.notes : 'Approved'
                };

                if (!_.isEmpty(absentReq.teamId)) {
                    reqData["teamId"] = absentReq.teamId
                }
                approveOrReject(reqData, this.type)
            })
        }
        if (this.rejectedData && this.rejectedData.length > 0) {
            this.rejectedData.forEach((absentReq, index) => {
                let reqData = {
                    "requstId": absentReq.requestId,

                    "eventId": absentReq.eventId,
                    "approve": false,
                    "date": moment(absentReq.absenceDate, "DD MMM YYYY").format("YYYY-MM-DD"),
                    "note": absentReq.notes ? absentReq.notes : 'Rejected'
                };
                if (!_.isEmpty(absentReq.teamId)) {
                    reqData["teamId"] = absentReq.teamId
                }
                approveOrReject(reqData, this.type);
            })
        }
        if (length == 0) {
            this.dialogRef.close();
        }
    }
    cancel() {
        this.dialogRef.close();
    }
    statusFun(value) {
        for (var i = 0; i < this.groups.length; i++) {
            this.groups[i].status = value;
        }
    }
}
