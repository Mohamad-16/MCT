import { NgModule, Component, EventEmitter, Output, Input } from '@angular/core';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import * as _ from 'underscore';
import { CalenderService } from '../../services/calenderService';
import { SettingService } from '../../services/settingService';
import * as moment from 'moment';

@Component({
    selector: "termsAndConditions",
    templateUrl: "termsAndConditions.html"
})

export class TermsAndConditionsModel {

    dialogRef: MdDialogRef<TermsAndConditionsDialoueComponet>;
    lastCloseResult: string;
    config: MdDialogConfig = {
        disableClose: false,
        height: '600px',
        width: '900px',
        position: {
            top: '',
            bottom: '',
            left: '',
            right: ''
        }
    };

    @Input() content: any;

    ngOnInit() {

    }

    constructor(public dialog: MdDialog) { }

    openExportModel() {
        this.config.data = {
            content: this.content,
        }
        this.dialogRef = this.dialog.open(TermsAndConditionsDialoueComponet, this.config);
        this.dialogRef.afterClosed().subscribe(result => {
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
    }
}

@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialougecontent.html',
})

export class TermsAndConditionsDialoueComponet {

    content: String
    classLoader: boolean;
    contentText: any;
    mctInfo: any
    constructor(public dialogRef: MdDialogRef<TermsAndConditionsDialoueComponet>, public CalenderService: CalenderService, private SettingService: SettingService) {
        let parentData = this.dialogRef._containerInstance.dialogConfig.data;
        this.content = parentData.content
    }

    closeModel() {
        this.dialogRef.close();
    }

    ngOnInit() {
        this.classLoader = true;

        this.SettingService.getMCTInfo().subscribe(
            data => {
                this.mctInfo = data.result
                console.log("Content :", this.content)
                if (this.content == "Terms And Conditions") {
                    this.contentText = data.result.tAc
                }
                else {
                    this.contentText = data.result.privacyPolicy
                }

                this.classLoader = false;
            },
        )
    }

}
