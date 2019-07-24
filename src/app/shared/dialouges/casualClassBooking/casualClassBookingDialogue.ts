import { NgModule, Component, ViewChild, Output, ElementRef, Input, EventEmitter } from '@angular/core';
import { CoreModule } from "../../../core.module";
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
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

    dialogRef: MdDialogRef<CasualClassBookingComponent>;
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

    constructor(public dialog: MdDialog) {

    }

    openExportModel(row) {
        console.log('row', row);
        this.dialogRef = this.dialog.open(CasualClassBookingComponent, this.config);
        this.dialogRef.componentInstance.rowData = row;

        this.dialogRef.afterClosed().subscribe(result => {
            console.log(result);
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
        console.log('triggerd model...')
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
    name: string = ""
    rejectNotes: string = ""


    constructor(public dialogRef: MdDialogRef<CasualClassBookingComponent>, private SettingService: SettingService, private athleteService: AthleteService, private ErrorshowService: ErrorshowService) {

    }

    getFormattedDate(date) {
        return (moment(date.slice(0, -1)).format("DD MMM YYYY"))
    }

    ngOnInit() {
        console.log('ngOnInit', this.rowData);
        this.name = this.rowData.firstName + " " + this.rowData.lastName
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
        // this.listLoader = true;
        // this.listLoader = false;
        this.dialogRef.close();

    }
    cancel() {
        this.dialogRef.close();
    }
}
