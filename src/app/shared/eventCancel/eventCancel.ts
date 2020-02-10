import { NgModule, Component, ViewChild, Output, ElementRef, EventEmitter, Input, Inject } from '@angular/core';
import { MatDialog, MatDialogRef, MatDialogConfig, MAT_DIALOG_DATA } from '@angular/material';
import * as _ from 'underscore';
import * as moment from "moment";

@Component({
    selector: "eventCancel",
    templateUrl: "eventCancel.html"
})

export class EventCancelModel {

    dialogRef: MatDialogRef<EventCancelModelDialoueComponet>;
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
        }
    };

    @Input() eventDate: any;
    @Input() activeDates: any = [];
    @Input() cancelledActiveDates: any = [];
    @Output() emitfun = new EventEmitter()

    ngOnInit() {

    }

    constructor(public dialog: MatDialog) { }

    openExportModel() {

        this.config.data = {
            activeDates: this.activeDates,
            cancelledActiveDates: this.cancelledActiveDates,
            eventDate: this.eventDate
        }
        this.dialogRef = this.dialog.open(EventCancelModelDialoueComponet, this.config);

        this.dialogRef.afterClosed().subscribe(result => {
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
        //console.log('this.dialogRef', this.dialogRef);

        this.dialogRef.componentInstance.emitParent.subscribe(res => {
            //console.log('res', res);
            this.emitfun.emit(res);
        });
        //console.log('triggerd model...')
    }
}

@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialougecontent.html',
})

export class EventCancelModelDialoueComponet {
    teamLoader = false;
    @Input() eventDate: any
    @Input() activeDates: any
    @Input() cancelledActiveDates: any
    @Output() emitParent = new EventEmitter()
    cancelSelection = false
    isSelectedDateCancelable = true
    activeDatesArray = []
    selectedActiveDates = []
    selectedAll = false

    constructor(public dialogRef: MatDialogRef<EventCancelModelDialoueComponet>, @Inject(MAT_DIALOG_DATA) public incomingData?: any) {
        let parentData = incomingData
        //console.log('parentData', parentData);
        this.activeDates = parentData.activeDates
        this.cancelledActiveDates = parentData.cancelledActiveDates ? parentData.cancelledActiveDates : []
        this.eventDate = moment(+parentData.eventDate)

        if (this.eventDate.isSameOrBefore(moment()) || this.cancelledActiveDates.includes(this.eventDate.format("YYYY-MM-DDT00:00:00.000") + "Z")) {
            this.isSelectedDateCancelable = false
            this.cancelSelection = true
        }
        this.formUiData()
    }

    closeModel() {
        this.dialogRef.close();
    }

    ngOnInit() {

    }

    //form  data for checkbox
    formUiData() {
        this.activeDatesArray = []
        if (this.activeDates && this.activeDates.length > 0) {
            this.activeDates.forEach(activeDate => {
                this.activeDatesArray.push({
                    activeDate: activeDate,
                    status: this.cancelledActiveDates ? this.cancelledActiveDates.includes(activeDate) : false,
                    alreadyCancelled: this.cancelledActiveDates ? this.cancelledActiveDates.includes(activeDate) : false
                })
            });
        }
    };

    getFormattedDate(date) {
        return moment(date).format("DD MMM YYYY")
    }

    selectAll() {
        this.activeDatesArray.forEach(activeDate => {
            if (!activeDate.alreadyCancelled) {
                activeDate.status = this.selectedAll
            }
        });
    }

    validateSelectAll() {
        this.selectedAll = this.activeDatesArray.filter(activeDate => { return activeDate.status }).length == this.activeDatesArray.length
    }

    saveFun() {


        if (this.cancelSelection) {
            this.selectedActiveDates = this.activeDatesArray.filter(
                activeDate => {
                    return activeDate.status == true && !activeDate.alreadyCancelled
                }
            ).map(activeDate => { return activeDate.activeDate })
        }
        else {
            this.selectedActiveDates = [this.eventDate.format("YYYY-MM-DDT00:00:00.000") + "Z"]
        }
        var response = {
            selectedActiveDates: this.selectedActiveDates,
            isAllCancelled: this.activeDates.length == this.activeDatesArray.filter(
                activeDate => {
                    return activeDate.status == true
                }
            ).length
        }
        this.emitParent.emit(response);
        this.dialogRef.close();
    }
}
