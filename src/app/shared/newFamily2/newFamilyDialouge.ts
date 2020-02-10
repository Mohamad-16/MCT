import { NgModule, Component, ViewChild, Output, ElementRef, Input, EventEmitter } from '@angular/core';
import { MatDialog, MatDialogRef, MatDialogConfig } from '@angular/material';
import { MapService } from '../../services/errMapServices/errMapService';
import { MESSAGES } from "../../services/messages/messages.services";
import { REGEX } from "../../services/regx.service";
import { DomSanitizer, SafeHtml } from "@angular/platform-browser";
import { FormControl } from '@angular/forms';

@Component({
    selector: "newfamily2",
    templateUrl: "newFamilyDialouge.html"
})

export class NewFamily2Model {

    dialogRef: MatDialogRef<NewFamily2ModelDialoueComponet>;
    lastCloseResult: string;
    config: MatDialogConfig = {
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

    ngOnInit() {

    }

    constructor(public dialog: MatDialog) { }

    openExportModel(data, index?: any) {
        this.dialogRef = this.dialog.open(NewFamily2ModelDialoueComponet, this.config);
        if (this.myindex == 'new') {
            this.data = {
                contactType: '',
                fname: '',
                lname: '',
                mNumber: { number: '' },
                emailId: ''
            };
        }
        this.dialogRef.componentInstance.data = this.data;
        this.dialogRef.afterClosed().subscribe(result => {
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
        this.dialogRef.componentInstance.emitParent.subscribe(res => {
            //console.log('res' , res);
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

export class NewFamily2ModelDialoueComponet {

    data: any;
    @Output() emitParent = new EventEmitter()
    errorMap: any;
    arrayOfStrings = [{
        "id": 'A9714',
        "value": "Olivia Hughes",
        "email": "Dorsey@hm.com",
        "number": "+61 0278 5603",
        "contactNumb": "++61 2579 984"
    },
    {
        "id": 'A8035',
        "value": "Sara Hernandez",
        "email": "GonzaleJaden@hm.com",
        "contactNumb": "++61 2279 8301"
    },
    {
        "id": 'A9347',
        "value": "Shay Shaw",
        "email": "WillaKnox@gm.com",
        "contactNumb": "+61 3180 6772"
    },
    {
        "id": 'A5485',
        "value": "Ella Fleming",
        "email": "Deirdrerichmond@gm.com",
        "contactNumb": "+61 5281 3542"
    },
    {
        "id": 'A6166',
        "value": "Morgan Richard",
        "email": "Yardley@gm.com",
        "contactNumb": "+61 3180 6772"
    }
    ];

    //******************************************
    myControl = new FormControl();
    filteredOptions: any;
    //******************************************

    constructor(public dialogRef: MatDialogRef<NewFamily2ModelDialoueComponet>, private _sanitizer: DomSanitizer) {

        this.filteredOptions = this.myControl.valueChanges
            .startWith(null)
            .map(user => user && typeof user === 'object' ? user.value : user)
            .map(name => name ? this.filter(name) : this.arrayOfStrings.slice());

    }

    filter(name: string) {
        return this.arrayOfStrings.filter(option => new RegExp(`^${name}`, 'gi').test(option.value));
    }

    displayFn(user): string {
        return user ? user.value : user;
    }

    ngOnInit() {
        this.data = {
            contactNumb: '',
            email: '',
            relationType: '',
            athlete: '',
            value: '',
            name: ''
        }
        this.errorMap = new MapService();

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
            var number = new RegExp(REGEX.number);
            this.errorMap = new MapService();
            if (this.data.relationType == '' || typeof this.data.relationType == 'undefined' || this.data.relationType == null) {
                this.errorMap.put("contactType", MESSAGES.msg["ERR4"]);
            }

            if (this.data.value == '' || typeof this.data.value == 'undefined' || this.data.value == null) {
                this.errorMap.put("athlete", MESSAGES.msg["ERR5"]);
            }
            /*
                        if(this.data.mNumber.number== '' || typeof  this.data.mNumber.number == 'undefined'  || this.data.mNumber.number == null){
                            this.errorMap.put("number",MESSAGES.msg["ERR6"]);
                        }
                        else {
                            if(!number.test(this.data.mNumber.number)){
                                this.errorMap.put("number",MESSAGES.msg["ERR7"]);
                            }
                        }
                        if (this.data.emailId == undefined
                            || this.data.emailId == null
                            || this.data.emailId == "") {
                            this.errorMap.put("emailId",MESSAGES.msg["ERR1"]);
                        }
                        else {
                            if(!regexp.test(this.data.emailId)){
                                this.errorMap.put("emailId",MESSAGES.msg["ERR2"]);
                            }
                        }*/

        }
        //console.log(this.data);
        if (this.errorMap.isEmpty()) {
            return true;
        } else {
            return false;
        }
    }

    /*  valueChanged(newVal) {
          this.data = newVal;
          this.data.name = newVal.value;
          //console.log("Case 2: value is changed to ", newVal);
      }*/
    onSelectAutocomplete(obj) {
        this.data = obj;
        this.data.name = obj.value;
        //console.log("Case 2: value is changed to ", obj);
    }

    closeModel() {
        this.dialogRef.close();
    }

    autocompleListFormatter = (data: any) => {
        let html = `<span>${data.value} ( ${data.id} ) </span>`;
        return this._sanitizer.bypassSecurityTrustHtml(html);
    }

}
