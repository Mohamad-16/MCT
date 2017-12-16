import { NgModule, Component , Input} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MdTabsModule , MdIconModule , MdTooltipModule, MdDialogModule} from '@angular/material';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import {MdSnackBar} from '@angular/material';


@Component({
    selector : "exportBtn",
    templateUrl : "exportDialouge.html",
    styleUrls : ["exportDialouge.scss"]
})

export class ExportFile  {
    @Input() selectedRecords: any;
    @Input() menu : any;
    dialogRef: MdDialogRef<JazzDialogComponent>;
    lastCloseResult: string;
    config: MdDialogConfig = {
        disableClose: false,
        height: '400px',
        width: '700px',
        position: {
            top: '',
            bottom: '',
            left: '',
            right: ''
        }
    };
    selectedTabIndx : number = 0;

    ngOnInit(){

    }

    constructor(public dialog: MdDialog){}

    openExportModel(){
        console.log(this.selectedRecords);
        this.dialogRef = this.dialog.open(JazzDialogComponent, this.config);
        this.dialogRef.componentInstance.selectedTabIndx = this.selectedTabIndx;
        this.dialogRef.componentInstance.menu = this.menu;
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

export class JazzDialogComponent {
    jazzMessage = 'Jazzy jazz jazz';
    @Input() selectedTabIndx : number;
    @Input() menu: any;
    selectedForm : string;
    selectedForm1 : string;
    downloadOption : any;

    formOption : any = [
        {
            label : 'PDF',
            value : 'pdf'
        },
        {
            label : 'Ms Excel',
            value : 'msExcel'
        },
        {
            label : 'Numbers',
            value : 'numbers'
        }
    ];
    selectedOption : number;
    buttonText : string = 'Export';
    constructor(public dialogRef: MdDialogRef <JazzDialogComponent> ,  public snackBar: MdSnackBar ) {}

    onExprtTabChange(){
        console.log(this.selectedTabIndx)
        if(this.selectedTabIndx == 1){
            this.buttonText = 'Download';
        }
        else {
            this.buttonText = 'Export';
        }
    }

    ngOnInit(){
        console.log(this.menu);
        if(this.menu == 'staff'){
            this.downloadOption  = [
                //     {
                //     label : 'AASCF Waiver / Medical Release & Appearance Form',
                //     value : 'appearanceForm'
                // },
                //     {
                //         label : 'AASCF Membership Registration Form',
                //         value : 'registrationForm'
                //     }
                {
                    label : 'Contracts',
                    value : 'appearanceForm'
                },
            ];
        }else if(this.menu == 'athlet'){
            this.downloadOption  = [
                {
                label : 'AASCF Waiver / Medical Release & Appearance Form',
                value : 'appearanceForm'
            },
                {
                    label : 'AASCF Membership Registration Form',
                    value : 'registrationForm'
                }
            // {
            //     label : 'Contracts',
            //     value : 'appearanceForm'
            // },
        ];
        }

    }

    downloadFun(){
        this.snackBar.open('File will download soon','', {
            duration: 3000
        });
        this.dialogRef.close();
    }

    closeModel(){
        this.dialogRef.close();
    }
}
