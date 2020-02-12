import { NgModule, Component, EventEmitter, Output, Input, ViewChild, Inject } from '@angular/core';
import { MatDialog, MatDialogRef, MatDialogConfig, MAT_DIALOG_DATA } from '@angular/material';
import * as _ from 'underscore';
import { CalenderService } from '../../services/calenderService';
import { SettingService } from '../../services/settingService';
import { ErrorshowService } from '../../services/error_show.service';
import { ConfirmBackModel } from '../dialouges/newEventConfirmBack/confirmBackDialogue';
// import { INgxMyDpOptions } from 'ngx-mydatepicker';
import { REGEX } from "../../services/regx.service";
import { FileReaderEvent } from "../../interface/fileReader.interface";

import * as moment from 'moment';

@Component({
    selector: "viewPDFandImage",
    templateUrl: "viewPDFandImage.html",
})

export class ViewPDFandImageModel {

    dialogRef: MatDialogRef<ViewPDFandImageDialogueComponent>;
    lastCloseResult: string;
    config: MatDialogConfig = {
        disableClose: false,
        height: '90%',
        width: '80%',
        position: {
            top: '',
            bottom: '',
            left: '',
            right: ''
        }
    };

    @Input() url: any;

    ngOnInit() {

    }

    constructor(public dialog: MatDialog) { }

    openExportModel() {
        this.config.data = {
            url: this.url
        }
        this.dialogRef = this.dialog.open(ViewPDFandImageDialogueComponent, this.config);
        this.dialogRef.afterClosed().subscribe(result => {
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
    }
}

@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialougecontent.html',
    styleUrls: ["viewPDFandImage.scss"]
})

export class ViewPDFandImageDialogueComponent {

    url: any
    constructor(public dialogRef: MatDialogRef<ViewPDFandImageDialogueComponent>, public ErrorshowService: ErrorshowService, public CalenderService: CalenderService, private SettingService: SettingService, @Inject(MAT_DIALOG_DATA) public incomingData?: any) {
        let parentData = incomingData
        this.url = parentData.url


    }

    closeModel() {
        this.dialogRef.close();
    }

}
