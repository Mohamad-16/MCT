import { NgModule, Component, ViewChild, Output, ElementRef, Input, EventEmitter } from '@angular/core';
import { CoreModule } from "../../../core.module";
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';


@Component({
    selector: "confirmDelete",
    templateUrl: "deleteConfirmDialogue.html"
})

export class ConfirmDeleteModel {

    dialogRef: MdDialogRef<ConfirmDeleteComponent>;
    lastCloseResult: string;
    config: MdDialogConfig = {
        disableClose: false,
        height: '200px',
        width: '600px',
        position: {
            top: '',
            bottom: '',
            left: '',
            right: ''
        }
    };
    @Output() emitFun = new EventEmitter();
    @Input() arrIndex: any;
    @Input() message: any;


    constructor(public dialog: MdDialog) { }

    openExportModel() {
        this.dialogRef = this.dialog.open(ConfirmDeleteComponent, this.config);
        this.dialogRef.componentInstance.message = this.message;
        //this.dialogRef.componentInstance.emitParent = this.emitFun;
        this.dialogRef.afterClosed().subscribe(result => {
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
        this.dialogRef.componentInstance.emitParent.subscribe(res => {
            //console.log('res', res);
            this.emitFun.emit(this.arrIndex);
        });

    }
}

@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialogueContent.html',
})

export class ConfirmDeleteComponent {

    @Output() emitParent = new EventEmitter()
    @Input() message: any


    constructor(public dialogRef: MdDialogRef<ConfirmDeleteComponent>) {

    }

    confirmdelete() {
        this.emitParent.emit();
        this.dialogRef.close();
    }

    cancelFunc() {
        this.dialogRef.close();
    }

}
