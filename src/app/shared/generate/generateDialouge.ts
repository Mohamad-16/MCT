import { NgModule , Component , ViewChild , Output , ElementRef } from '@angular/core';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';


@Component({
    selector : "generateBtn",
    templateUrl : "generateDialouge.html",
    styleUrls : ["generateDialouge.scss"]
})

export class GenerateModel  {

    dialogRef: MdDialogRef<GenerateDialoueComponet>;
    lastCloseResult: string;
    config: MdDialogConfig = {
        disableClose: false,
        width: '',
        height: '',
        position: {
            top: '',
            bottom: '',
            left: '',
            right: ''
        }
    };
    // selectedTabIndx : number = 0;

    ngOnInit(){

    }

    constructor(public dialog: MdDialog){}

    openExportModel(){
        this.dialogRef = this.dialog.open(GenerateDialoueComponet, this.config);
        this.dialogRef.afterClosed().subscribe(result => {
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
        console.log('triggerd model...')
    }
}

@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialougeContent.html',
})

export class GenerateDialoueComponet {
    selectedForm : number;

    constructor(public dialogRef: MdDialogRef <GenerateDialoueComponet> ) {}

    downloadFun(){
        this.dialogRef.close();
    }

}
