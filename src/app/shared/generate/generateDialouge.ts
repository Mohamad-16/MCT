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
        height: '200px',
        width: '472px',
        position: {
            top: '',
            bottom: '',
            left: '',
            right: ''
        }
    };
    downloadOption : any = [
        {
            label : 'AASCF Waiver / Medical Release & Appearance Form',
            value : 'appearanceForm'
        },
        {
            label : 'AASCF Membership Registration Form',
            value : 'registrationForm'
        }
    ];

    ngOnInit(){

    }

    constructor(public dialog: MdDialog){}

    openExportModel(){
        this.dialogRef = this.dialog.open(GenerateDialoueComponet, {
            width: '600px',
        });
        this.dialogRef.afterClosed().subscribe(result => {
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
        //console.log('triggerd model...')
    }
}

@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialougeContent.html',
})

export class GenerateDialoueComponet {
    selectedForm : number;
    downloadOption : any = [
        {
            label : 'AASCF waiver / medical release & appearance form',
            value : 'appearanceForm'
        },
        {
            label : 'AASCF membership registration form',
            value : 'registrationForm'
        }
    ];

    constructor(public dialogRef: MdDialogRef <GenerateDialoueComponet> ) {}

    downloadFun(){
        this.dialogRef.close();
    }

}
