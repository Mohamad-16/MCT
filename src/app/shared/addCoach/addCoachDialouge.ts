import { NgModule , Component , ViewChild , Output , ElementRef , Input , EventEmitter } from '@angular/core';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import {MapService} from '../../services/errMapServices/errMapService';
import {MESSAGES} from "../../services/messages/messages.services";
import {REGEX} from "../../services/regx.service";
import { DomSanitizer, SafeHtml } from "@angular/platform-browser";


@Component({
    selector : "addCoach",
    templateUrl : "addCoachDialouge.html"
})

export class AddCoachModel  {

    dialogRef: MdDialogRef<AddCoachModelDialoueComponet>;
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
    @Output() emitfun = new EventEmitter()

    @Input() myindex : any;
    @Input() data : any;

    ngOnInit(){

    }

    constructor(public dialog: MdDialog){}

    openExportModel(data,index ?: any){
        this.dialogRef = this.dialog.open(AddCoachModelDialoueComponet, this.config);
        if(this.myindex == 'new'){
            this.data = {
                contactType : '',
                fname : '',
                lname : '',
                mNumber : {number : ''},
                emailId : ''
            };
        }
        this.dialogRef.componentInstance.data = this.data;
        this.dialogRef.afterClosed().subscribe(result => {
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
        this.dialogRef.componentInstance.emitParent.subscribe(res =>{
            console.log('res' , res);
            res['uIndx'] = this.myindex;
            this.emitfun.emit(res);
        });
        console.log('triggerd model...')
    }
}

@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialougecontent.html',
})

export class AddCoachModelDialoueComponet {

    data : any;
    filterQuery : any;
    @Output() emitParent = new EventEmitter()
    errorMap : any;
    columnList :  any;
    totalCount : number;
    arrayOfStrings : any =  [
        {
            "id": 'A9714',
            "value": "Olivia Hughes",
            "email" : "Dorsey@hm.com",
            "number" : "+61 0278 5603"
        },
        {
            "id": 'A8035',
            "value": "Sara Hernandez",
            "email" : "GonzaleJaden@hm.com",
            "contactNumb" : "++61 2279 8301"
        },
        {
            "id": 'A9347',
            "value": "Shay Shaw",
            "email" : "WillaKnox@gm.com",
            "contactNumb" : "+61 3180 6772"
        },
        {
            "id": 'A5485',
            "value": "Ella Fleming",
            "email" : "Deirdrerichmond@gm.com",
            "contactNumb" : "+61 5281 3542"
        },
        {
            "id": 'A6166',
            "value": "Morgan Richard",
            "email" : "Yardley@gm.com",
            "contactNumb" : "+61 3180 6772"
        }
    ];
    currentPage : number = 0;
    records : any;
    constructor(public dialogRef: MdDialogRef <AddCoachModelDialoueComponet> , private _sanitizer: DomSanitizer ) {

    }

    ngOnInit(){
        this.columnList = [{
            label: '#',
            key:'setindex',
            width : 10
        },
            {
                label: 'ID',
                key:'id',
                width : 40
            },
            {
                label: 'Name',
                key:'name'
            },
            {
                label: 'Action',
                key:'deleteAction',
                width : 30
            }];
        this.filterQuery= {
            "index": 0,
            "limit": 5,
            "filters":[]
        };
        this.totalCount = this.data.length;
        this.getMoreRecords({offset : 0});
        this.errorMap = new MapService();

    }

    cancel(){
        this.dialogRef.close();
    }

    addMore(){
        console.log('data.value' , this.data.value);
    }

    saveFun(){
        if(this.doValidation(0)){
            this.emitParent.emit(this.data);
            this.dialogRef.close();
        }
        // this.dialogRef.close();
    }

    doValidation(vcode){
        if(vcode == 0) {


        }
        console.log(this.data);
        if(this.errorMap.isEmpty()){
            return true;
        }else{
            return false;
        }
    }

    valueChanged(newVal) {
        this.data = newVal;
        this.data.name = newVal.value;
        console.log("Case 2: value is changed to ", newVal);
    }

    closeModel(){
        this.dialogRef.close();
    }

    getMoreRecords(event){
        event.offset = event.offset+1;
        this.filterQuery.index =(event.offset-1)*this.filterQuery.limit;
        const start = this.filterQuery.index
        const end = start + this.filterQuery.limit;
        for (let i = start; i < end; i++) {
            if(this.data[i]){
                this.data[i]['setindex'] = i+1;
            }
        }
        this.records = [];
        var rec = JSON.parse(JSON.stringify(this.data));
        this.records = rec.splice(start, end);
    }

    autocompleListFormatter = (data: any) => {
        let html = `<span>${data.value} ( ${data.id} ) </span>`;
        return this._sanitizer.bypassSecurityTrustHtml(html);
    }

}
