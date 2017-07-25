import { NgModule , Component , ViewChild , Output , ElementRef } from '@angular/core';
import {CoreModule} from "../../core.module";
import { MdDialogModule , MdDialog, MdDialogRef} from '@angular/material';


@NgModule({
    imports : [
        MdDialogModule , CoreModule
    ]
})

@Component({
    selector : "exportBtn",
    templateUrl : "exportDialouge.html",
    styleUrls : ["exportDialouge.scss"]
})

export class ExportFile  {

    ngOnInit(){

    }

    constructor(public dialog: MdDialog){}

    openExportModel(){
        let dialogRef = this.dialog.open(DialogOverviewExampleDialog);
        /*dialogRef.afterClosed().subscribe(result => {

        });*/
       console.log('triggerd model...')
    }
}

@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialougeContent.html',
})

export class DialogOverviewExampleDialog {}
