import { NgModule, Component, ViewChild, Output, ElementRef, Input, EventEmitter } from '@angular/core';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import { MapService } from '../../services/errMapServices/errMapService';
import { MESSAGES } from "../../services/messages/messages.services";
import { REGEX } from "../../services/regx.service";
import * as _ from 'underscore';

@Component({
    selector: "newfamily",
    templateUrl: "newFamilyDialouge.html"
})

export class NewFamilyModel {

    dialogRef: MdDialogRef<NewFamilyModelDialoueComponet>;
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
    @Output() emitfun = new EventEmitter()

    @Input() myindex: any;
    @Input() data: any;
    @Input() type: any;
    @Input() age: any;

    ngOnInit() {

    }

    constructor(public dialog: MdDialog) { }

    openExportModel(data, index?: any) {
        this.dialogRef = this.dialog.open(NewFamilyModelDialoueComponet, this.config);
        if (this.myindex == 'new') {
            this.data = {};
        }

        if (!this.data.isPrimary) {
            this.data.isPrimary = false
        }
        this.dialogRef.componentInstance.data = Object.create(this.data);
        this.dialogRef.componentInstance.type = this.type;
        this.dialogRef.componentInstance.myindex = this.myindex;
        this.dialogRef.componentInstance.age = this.age
        this.dialogRef.afterClosed().subscribe(result => {
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
        this.dialogRef.componentInstance.emitParent.subscribe(res => {
            //console.log('res', res);
            res['uIndx'] = this.myindex;
            this.emitfun.emit(res);
        });
        //console.log('triggerd model...')
    }
}

@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialougecontent.html',
})

export class NewFamilyModelDialoueComponet {

    @Input() data: any;
    @Input() type: any;
    @Input() myindex: any;
    @Input() age: any;
    @Output() emitParent = new EventEmitter()
    errorMap: any;
    constructor(public dialogRef: MdDialogRef<NewFamilyModelDialoueComponet>) {

    }

    ngOnInit() {
        //console.log('datata type', this.data);
        this.errorMap = new MapService();
        if (this.type == 'coach') {
            this.data.typeOfContact = 'EMERGENCY';
        }

        if (this.age < 18) {
            this.data.isAddAsParent = true
        }
    }

    cancel() {
        this.dialogRef.close();
    }

    saveFun() {
        if (this.doValidation(0)) {
            this.emitParent.emit(this.data);
            this.dialogRef.close();
        }
        // this.dialogRef.close();
    }

    doValidation(vcode) {
        if (vcode == 0) {
            var regexp = new RegExp(REGEX.email);
            var number = new RegExp(REGEX.australianPhoneNumber);
            this.errorMap = new MapService();
            if (this.data.typeOfContact == '' || typeof this.data.typeOfContact == 'undefined' || this.data.typeOfContact == null) {
                this.errorMap.put("contactType", MESSAGES.msg["ERR4"]);
            }

            if (_.isEmpty(this.data.name) || typeof this.data.name == 'undefined' || this.data.name == null) {
                this.errorMap.put("fname", MESSAGES.msg["ERR5"]);
            }
            else {
                if (_.isEmpty(this.data.name.trim())) {
                    this.errorMap.put("fname", MESSAGES.msg["invalidName"]);
                }
                else if (this.data.name.trim().length < 3 || this.data.name.trim().length > 30) {
                    this.errorMap.put("fname", "Contact First name must contain atleast 3 characters and atmost 30 characters");
                }
            }
            if (_.isEmpty(this.data.lastName) || typeof this.data.lastName == 'undefined' || this.data.lastName == null) {
                this.errorMap.put("lname", MESSAGES.msg["ERR5"]);
            }
            else {
                if (_.isEmpty(this.data.lastName.trim())) {
                    this.errorMap.put("lname", MESSAGES.msg["invalidName"]);
                }
                else if (this.data.lastName.trim().length > 30) {
                    this.errorMap.put("lname", "Contact Last name must contain atmost 30 characters");
                }
            }

            if (this.data.phone == '' || typeof this.data.phone == 'undefined' || this.data.phone == null) {
                this.errorMap.put("number", MESSAGES.msg["ERR6"]);
            }
            else {
                if (!number.test(this.data.phone)) {
                    this.errorMap.put("number", MESSAGES.msg["ERR7"]);
                }
            }
            if (this.data.email == undefined
                || this.data.email == null
                || this.data.email == "") {
                this.errorMap.put("emailId", MESSAGES.msg["ERR1"]);
            }
            else {
                if (!regexp.test(this.data.email)) {
                    this.errorMap.put("emailId", MESSAGES.msg["ERR2"]);
                }
            }

        }
        if (this.errorMap.isEmpty()) {
            return true;
        } else {
            return false;
        }
    }

}
