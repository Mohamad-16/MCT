import { NgModule , Component , ViewChild , Output , ElementRef } from '@angular/core';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';


@Component({
    selector : "newClass",
    templateUrl : "newClassDialouge.html"
})

export class NewClassModel  {

    dialogRef: MdDialogRef<NewClassModelDialoueComponet>;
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
       /* this.dialogRef = this.dialog.open(NewClassModelDialoueComponet, this.config);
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

export class NewClassModelDialoueComponet {

    constructor(public dialogRef: MdDialogRef <NewClassModelDialoueComponet> ) {}

    cancel(){
        this.dialogRef.close();
    }

    save(){
        this.dialogRef.close();
    }
}
