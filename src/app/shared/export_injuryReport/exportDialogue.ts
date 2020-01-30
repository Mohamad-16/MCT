import { NgModule, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MdTabsModule, MdIconModule, MdTooltipModule, MdDialogModule } from '@angular/material';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import { MdSnackBar } from '@angular/material';


@Component({
    selector: "exportBtn_injury",
    templateUrl: "exportDialouge.html",
    styleUrls: ["exportDialouge.scss"]
})

export class ExportFileInjury {

    dialogRef: MdDialogRef<ExportinjuryComp>;
    @Input() selectedRecords: any;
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
    selectedTabIndx: number = 0;

    ngOnInit() {

    }

    constructor(public dialog: MdDialog) { }

    openExportModel() {
        //console.log(this.selectedRecords);
        this.dialogRef = this.dialog.open(ExportinjuryComp, this.config);
        this.dialogRef.componentInstance.selectedTabIndx = this.selectedTabIndx;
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

export class ExportinjuryComp {
    jazzMessage = 'Jazzy jazz jazz';
    @Input() selectedTabIndx: number;

    selectedForm: string;
    selectedForm1: string;
    downloadOption: any = [
        {
            label: 'AASCF Waiver / Medical Release & Appearance Form',
            value: 'appearanceForm'
        },
        {
            label: 'AASCF Membership Registration Form',
            value: 'registrationForm'
        }
    ];
    formOption: any = [
        {
            label: 'PDF',
            value: 'pdf'
        },
        {
            label: 'Ms Excel',
            value: 'msExcel'
        },
        {
            label: 'Numbers',
            value: 'numbers'
        }
    ];
    selectedOption: number;
    constructor(public dialogRef: MdDialogRef<ExportinjuryComp>, public snackBar: MdSnackBar) { }

    onExprtTabChange() {
        //console.log(this.selectedTabIndx);
        //console.log()
    }

    ngOnInit() { }

    downloadFun() {
        this.snackBar.open('File will download soon', '', {
            duration: 3000,
            extraClasses: ['blue-snackbar']
        });
        this.dialogRef.close();
    }

    closeModel() {
        this.dialogRef.close();
    }
}
