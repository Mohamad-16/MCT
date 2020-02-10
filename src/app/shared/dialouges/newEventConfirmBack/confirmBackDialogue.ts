import { NgModule, Component, ViewChild, Output, ElementRef, Input, EventEmitter } from '@angular/core';
import { CoreModule } from "../../../core.module";
import { MatDialog, MatDialogRef, MatDialogConfig } from '@angular/material';

@Component({
    selector: "confirmBack",
    templateUrl: "backConfirmDialogue.html"
})
export class ConfirmBackModel {
    dialogRef: MatDialogRef<ConfirmBackComponent>;
    lastCloseResult: string;
    config: any = {
        disableClose: false,
        width: '600px',
        height: '30%',
        "min-height": '200px',
        position: {
            top: '',
            bottom: '',
            left: '',
            right: ''
        }
    };
    @Output() emitFun = new EventEmitter();
    @Output() cancel = new EventEmitter();
    @Input() arrIndex: any;
    @Input() valueShowData: any;
    @Input() additionalInfo: any;
    @Input() cancelButtonText = "Cancel";
    constructor(public dialog: MatDialog) { }
    openExportModel() {
        this.dialogRef = this.dialog.open(ConfirmBackComponent, this.config);
        this.dialogRef.componentInstance.valueShowData = this.valueShowData;
        this.dialogRef.componentInstance.additionalInfo = this.additionalInfo;
        this.dialogRef.componentInstance.cancelButtonText = this.cancelButtonText;
        //this.dialogRef.componentInstance.emitParent = this.emitFun;
        this.dialogRef.afterClosed().subscribe(result => {
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
        this.dialogRef.componentInstance.emitParent.subscribe(res => {
            //console.log('Confirm res', res);
            this.emitFun.emit(this.arrIndex);
        });
        this.dialogRef.componentInstance.cancel.subscribe(res => {
            //console.log('Cancel res', res);
            this.cancel.emit(this.arrIndex);
        });

    }
}
@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialogueContent.html'
})
export class ConfirmBackComponent {
    @Output() emitParent = new EventEmitter();
    @Output() cancel = new EventEmitter();
    @Input() valueShowData: any;
    @Input() additionalInfo: any;
    @Input() cancelButtonText = "Cancel";
    get finalLocation() {
        return this.valueShowData;
    }
    constructor(public dialogRef: MatDialogRef<ConfirmBackComponent>) {
        // console.log(this.finalLocation);
        //console.log(this.emitParent);

        //this.valueShowData = this.dialogRef.componentInstance.valueShowData;
        //console.log(this.valueShowData);
    }
    ngOnInit() {
        //console.log(this.dialogRef.componentInstance.valueShowData);
        this.valueShowData = this.dialogRef.componentInstance.valueShowData;
        this.additionalInfo = this.dialogRef.componentInstance.additionalInfo;
    }
    confirmdelete() {
        this.emitParent.emit();
        this.dialogRef.close();
    }

    cancelFunc() {
        this.cancel.emit();
        this.dialogRef.close();
    }

}