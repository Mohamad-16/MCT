import { NgModule , Component , ViewChild , Output , ElementRef , Input , EventEmitter} from '@angular/core';
import {CoreModule} from "../../../core.module";
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import {debug} from "util";

//import { Accordion, AccordionGroup} from ''
import { AccordionIm, AccordionGroupIm} from "../../expansion/expansion";

@Component({
    selector : "approveReject_absenceReq_c",
    templateUrl : "approvRejectDialouge.html",
    styleUrls: ['approvRejectDialogue.scss']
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
    isGroupOpen = false;
    oneAtATime: boolean = true;
   // @Input() data: any;


    @ViewChild(AccordionIm) AccordionIm : AccordionIm;
    @ViewChild(AccordionGroupIm) AccordionGroupIm: AccordionGroupIm;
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
    styleUrls: ['approvRejectDialogue.scss']
})

export class ApprovRejComponent {

    datas : any;
    fDte : any;
    toDte : any;
    name: string;
    classes: number;
    silderOpt : string;
    isGroupOpen = false;
    oneAtATime: boolean = true;
    @ViewChild(AccordionIm) AccordionIm : AccordionIm;
    @ViewChild(AccordionGroupIm) AccordionGroupIm: AccordionGroupIm;

    @Output() dataObjChange = new EventEmitter()


    groups: Array<any> = [
        {
            eventName : 'Stretch Class',
            time : "10:00AM to 12:00PM",
            date : "03 Aug 2017",
            team : "Bullets",
            approvedBy :"",
            status : "pending"
        },
        {
            eventName: 'National Cheer leaders Event',
            time : "02:00AM to 04:00PM",
            date : "03 Aug 2017",
            team : "Sparks",
            approvedBy :"",
            status : "approved"
        },
        {
            eventName: 'GLCC Event @Kl,Malaysia',
            time : "10:00AM to 12:00PM",
            date: "04 Aug 2017",
            team : "Jewells",
            approvedBy: "",
            status: "rejected"
        },
        {
            eventName: 'Natinal Dance Alliance event',
            time : "10:00AM to 12:00PM",
            date: "04 Aug 2017",
            approvedBy: "Bullets",
            status: "pending"
        },
        {
            eventName : 'One Up Championship',
            time : "10:00AM to 12:00PM",
            date : "03 Aug 2017",
            team : "Sparks",
            approvedBy :"",
            status : "pending"
        },
        {
            eventName: 'Cheer class',
            time : "02:00AM to 04:00PM",
            date : "03 Aug 2017",
            team : "Jewells",
            approvedBy :"",
            status : "pending"
        }
    ];

    // removeAngular2AccordionGroup() {
    //     this.groups.splice(1,1);
    // }


    // addAngular2AccordionGroup() {
    //     let accordionGroupContent = {heading:'Hi New Content !', content:'Content angular 2 accordion '};
    //     this.groups.splice(1,0,accordionGroupContent);
    // }
    approveFun1(index : any) : void {
        console.log(index);
        this.groups[index].status = 'approved';
        this.groups[index].statusDate = new Date();
    }
    RejectFun1(index :any) : void {
        console.log(index);
        this.groups[index].status = 'rejected';
        this.groups[index].statusDate = new Date();
        //this.groups[index].approvedBy = '';
    }
    undoFun1(index :any ): void {
        console.log(index);
        this.groups[index].status = 'pending';
        this.groups[index].statusDate = new Date();
        this.groups[index].approvedBy = '';
    }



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
        this.isGroupOpen = false;
    }

    approveFun(){
        console.log('updateStatus' , this.dataObj);
        this.statusFun('approved')
        this.dataObj.status = 'approved';
        //this.dialogRef.close();
    }

    RejectFun(){
        console.log('updateStatus' , this.dataObj);
        this.statusFun('rejected')
        this.dataObj.status = 'rejected';
        //this.dialogRef.close();
    }
    undoFun(){

        this.dataObj.coachRemark = "";
        this.statusFun('pending');
        this.dataObj.status = 'pending';
        //this.dialogRef.close();
    }
    confirm(){
        console.log(this.groups);
        this.dialogRef.close();
    }
    cancel(){
        this.dialogRef.close();
    }
    statusFun(value){
        for(var i =0; i < this.groups.length; i++){
            this.groups[i].status = value;
        }
    }
}
