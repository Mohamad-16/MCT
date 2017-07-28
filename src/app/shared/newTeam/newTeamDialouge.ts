import { NgModule , Component , ViewChild , Output , ElementRef } from '@angular/core';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';


@Component({
    selector : "newTeam",
    templateUrl : "newteamDialouge.html"
})

export class NewTeamModel  {

    dialogRef: MdDialogRef<NewTeamModelDialoueComponet>;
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
       /* this.dialogRef = this.dialog.open(NewTeamModelDialoueComponet, this.config);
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

export class NewTeamModelDialoueComponet {

    constructor(public dialogRef: MdDialogRef <NewTeamModelDialoueComponet> ) {}

    cancel(){
        this.dialogRef.close();
    }

    save(){
        this.dialogRef.close();
    }
}
