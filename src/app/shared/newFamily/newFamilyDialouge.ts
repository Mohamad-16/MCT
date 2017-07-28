import { NgModule , Component , ViewChild , Output , ElementRef } from '@angular/core';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';


@Component({
    selector : "newfamily",
    templateUrl : "newFamilyDialouge.html"
})

export class NewFamilyModel  {

    dialogRef: MdDialogRef<NewFamilyModelDialoueComponet>;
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
        /*this.dialogRef = this.dialog.open(NewFamilyModelDialoueComponet, this.config);
        this.dialogRef.afterClosed().subscribe(result => {
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
        console.log('triggerd model...')*/
    }
}

@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialougecontent.html',
})

export class NewFamilyModelDialoueComponet {

    constructor(public dialogRef: MdDialogRef <NewFamilyModelDialoueComponet> ) {}

    cancel(){
        this.dialogRef.close();
    }

    save(){
        this.dialogRef.close();
    }

}
