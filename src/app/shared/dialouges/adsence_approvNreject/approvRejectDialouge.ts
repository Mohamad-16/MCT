import { NgModule , Component , ViewChild , Output , ElementRef , Input , EventEmitter} from '@angular/core';
import {CoreModule} from "../../../core.module";
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import {debug} from "util";

//import { Accordion, AccordionGroup} from ''


@Component({
    selector : "approveReject_absenceReq_c",
    templateUrl : "approvRejectDialouge.html"
})

export class AbsenceReqModel  {

    dialogRef: MdDialogRef<ApprovRejComponent>;
    lastCloseResult: string;
    config: MdDialogConfig = {
        disableClose: false,
        height: '500px',
        width: '700px',
        position: {
            top: '',
            bottom: '',
            left: '',
            right: ''
        }
    };
   // @Input() data: any;



    constructor(public dialog: MdDialog){

    }

    openExportModel(obj){
        console.log(obj);
        this.dialogRef = this.dialog.open(ApprovRejComponent, this.config);
        console.log('this.data', obj);
        this.dialogRef.componentInstance.datas = obj;
        this.dialogRef.afterClosed().subscribe(result => {
            console.log(result);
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

export class ApprovRejComponent {

    datas : any;
    fDte : any;
    toDte : any;
    name: string;
    classes: number;
    silderOpt : string;
    @Output() dataObjChange = new EventEmitter()



    ToggleSlide(id): void {
        console.log(id);
    }




    get dataObj() {
        return this.datas;
    }
    set dataObj(val){
        this.silderOpt=val;
        this.dataObjChange.emit(val)
    }
    constructor(public dialogRef: MdDialogRef <ApprovRejComponent>) {

    }

    ngOnInit(){

        console.log('ngOnInit',this.datas );
        this.fDte = new Date(this.datas.fDte);
        this.toDte = new Date(this.datas.toDte);
        if(this.datas.name) {
            this.name = this.datas.name;
            this.classes = this.datas.classes;
        }
    }

    approveFun(){
        console.log('updateStatus' , this.dataObj);

        this.dataObj.status = 'approved';
        this.dialogRef.close();
    }

    RejectFun(){
        console.log('updateStatus' , this.dataObj);

        this.dataObj.status = 'rejected';
        this.dialogRef.close();
    }
    undoFun(){

        this.dataObj.coachRemark = "";
        this.dataObj.status = 'pending';
        this.dialogRef.close();
    }
    cancel(){
        this.dialogRef.close();
    }
}
