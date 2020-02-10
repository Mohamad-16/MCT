import { NgModule, Component, ViewChild, Output, ElementRef, Input, EventEmitter } from '@angular/core';
import { CoreModule } from "../../../core.module";
import { MatDialog, MatDialogRef, MatDialogConfig } from '@angular/material';
import { debug } from "util";
import { AthleteService } from '../../../services/athleteService';
import { SettingService } from '../../../services/settingService';

//import { Accordion, AccordionGroup} from ''
import { AccordionIm, AccordionGroupIm } from "../../expansion/expansion";
import * as moment from 'moment';
import { from } from 'rxjs/observable/from';
import { ErrorshowService } from '../../../services/error_show.service';

@Component({
    selector: "casualClassBooking",
    templateUrl: "casualClassBookingDialogue.html",
    styleUrls: ['casualClassBookingDialogue.scss']
})

export class CasualClassBookingModel {

    dialogRef: MatDialogRef<CasualClassBookingComponent>;
    @Output() emitfun = new EventEmitter()
    lastCloseResult: string;
    config: MatDialogConfig = {
        disableClose: false,
        height: '600px',
        width: '900px',
        position: {
            top: '',
            bottom: '',
            left: '',
            right: ''
        },
    };

    constructor(public dialog: MatDialog) {

    }

    openExportModel(row) {
        //console.log('row', row);
        this.dialogRef = this.dialog.open(CasualClassBookingComponent, this.config);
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
    styleUrls: ['casualClassBookingDialogue.scss']
})

export class CasualClassBookingComponent {

    listLoader: Boolean = false;
    isApproved: Boolean = false;
    isRejected: Boolean = false;
    @Input() rowData: any;
    @Output() emitParent = new EventEmitter()
    name: string = ""
    rejectNotes: string = ""
    request: any
    alreadyApproved: any;
    alreadyRejected: any;


    constructor(public dialogRef: MatDialogRef<CasualClassBookingComponent>, private SettingService: SettingService, private athleteService: AthleteService, private ErrorshowService: ErrorshowService) {

    }

    getFormattedDate(date) {
        return (moment(date.slice(0, -1)).format("DD MMM YYYY"))
    }

    async ngOnInit() {
        //console.log('ngOnInit', this.rowData);

        if (this.rowData.getBookingRequest) {
            this.listLoader = true;
            let bookingListRequest = {
                "filters": {
                    "type": "VALUE",
                    "valueFilters": [
                        {
                            "key": "_id",
                            "value": this.rowData.getBookingRequest
                        }
                    ],
                    "rangeFilter": []
                },
                "sort": [],
                "pagination": {
                    "page": 0,
                    "limit": 0
                }
            }

            this.rowData = await this.getDetail(bookingListRequest)

        }

        this.name = this.rowData.name
        this.isApproved = this.rowData.isApproved
        this.alreadyApproved = this.rowData.isApproved
        this.isRejected = this.rowData.isRejected
        this.alreadyRejected = this.rowData.isRejected
        this.rejectNotes = this.rowData.rejectedReason ? this.rowData.rejectedReason : ""

    }

    getDetail(coachAbsenceRequest) {
        return new Promise((resolve, reject) => {
            try {
                this.SettingService.getCasualClassBookingList(coachAbsenceRequest).subscribe(
                    data => {
                        var bookingData = data['result'].data[0]
                        let user = bookingData.userId[0]
                        let event = bookingData.event[0]
                        bookingData['name'] = user.firstName + " " + user.lastName
                        bookingData['contact'] = user.contact
                        bookingData['emgContact'] = user.emergencyContact.length > 0 ?
                            user.emergencyContact.map((contact) => { return contact.phone }).join(", ") :
                            (user.parentsContact.length > 0 ? user.parentsContact.map((contact) => { return contact.phone }).join(", ") : "No Contacts")
                        bookingData['className'] = event.tittle
                        bookingData['classType'] = event.subType.length > 0 ? event.subType[0].name : ""
                        bookingData['classDate'] = moment(bookingData.bookingDate).format("DD MMM YYYY")
                        bookingData['classTime'] = event.timeFrom
                        resolve(bookingData);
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

    approve() {
        this.isApproved = true
        this.isRejected = false
    }

    reject() {
        this.isApproved = false
        this.isRejected = true
        this.rejectNotes = ""
    }

    confirm() {
        this.listLoader = true;

        this.request = {
            "bookingId": this.rowData._id,
            "approve": this.isApproved ? true : false,
            "reason": this.rejectNotes
        }

        this.SettingService.approveOrRejectCasualClassBooking(this.request)
            .subscribe(res => {
                this.listLoader = false;
                this.dialogRef.close();
                this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: "Booking " + (this.isApproved ? "approved" : "rejected") + " successfully" });
                this.emitParent.emit()
            }, err => {
                this.listLoader = false;
                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            })



    }
    cancel() {
        this.dialogRef.close();
    }
}
