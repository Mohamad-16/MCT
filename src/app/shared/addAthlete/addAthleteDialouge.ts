import { NgModule , Component , ViewChild , Output , ElementRef , Input , EventEmitter } from '@angular/core';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import {MapService} from '../../services/errMapServices/errMapService';
import {MESSAGES} from "../../services/messages/messages.services";
import {REGEX} from "../../services/regx.service";

@Component({
    selector : "addAthlete",
    templateUrl : "addAthleteDialouge.html"
})

export class AddAthleteModel  {

    dialogRef: MdDialogRef<AddAthleteModelDialoueComponet>;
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
        this.dialogRef = this.dialog.open(AddAthleteModelDialoueComponet, this.config);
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

export class AddAthleteModelDialoueComponet {

    data : any;
    filterQuery : any;
    @Output() emitParent = new EventEmitter()
    errorMap : any;
    columnList :  any;
    totalCount : number = 10;
    constructor(public dialogRef: MdDialogRef <AddAthleteModelDialoueComponet> ) {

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
            "limit": 10,
            "filters":[]
        };

        console.log('data..' , this.data);
      /*  this.data = {
            contactNumb : '',
            email : '',
            relationType : '',
            athlete : '',
            value : '',
            name : ''
        }*/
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

}
