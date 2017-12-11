import { NgModule , Component , ViewChild , Output , ElementRef , Input , EventEmitter} from '@angular/core';
import {CoreModule} from "../../../core.module";
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';

@Component({
    selector: "confirmBack",
    templateUrl : "backConfirmDialogue.html"
})
export class ConfirmBackModel {
    dialogRef: MdDialogRef<ConfirmBackComponent>;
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
    @Input() arrIndex : any;
    @Input() valueShowData : any;
    constructor(public dialog: MdDialog){}
    openExportModel(){
        this.dialogRef = this.dialog.open(ConfirmBackComponent, this.config);
        this.dialogRef.componentInstance.valueShowData = this.valueShowData;
        //this.dialogRef.componentInstance.emitParent = this.emitFun;
        this.dialogRef.afterClosed().subscribe(result => {
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
        this.dialogRef.componentInstance.emitParent.subscribe(res =>{
            console.log('res' , res);
            this.emitFun.emit(this.arrIndex);
        });

    }
}
@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialogueContent.html'
})
export class ConfirmBackComponent {
    @Output() emitParent = new EventEmitter();
    @Input() valueShowData :any;
    get finalLocation() {
        return this.valueShowData;
    }
    constructor(public dialogRef: MdDialogRef <ConfirmBackComponent> ) {
        // console.log(this.finalLocation);
        //console.log(this.emitParent);

        //this.valueShowData = this.dialogRef.componentInstance.valueShowData;
        //console.log(this.valueShowData);
    }
    ngOnInit(){
        //console.log(this.dialogRef.componentInstance.valueShowData);
        this.valueShowData = this.dialogRef.componentInstance.valueShowData;
    }
    confirmdelete(){
        this.emitParent.emit();
        this.dialogRef.close();
    }

    cancelFunc(){
        this.dialogRef.close();
    }

}