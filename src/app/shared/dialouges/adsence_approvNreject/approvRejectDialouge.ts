import { NgModule , Component , ViewChild , Output , ElementRef , Input , EventEmitter} from '@angular/core';
import {CoreModule} from "../../../core.module";
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import {debug} from "util";

//import { Accordion, AccordionGroup} from ''
import { AccordionIm, AccordionGroupIm} from "../../expansion/expansion";

@Component({
    selector : "approveReject_absenceReq_c",
    templateUrl : "approvRejectDialouge.html",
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
            heading: 'Angular2Accordion Dynamic Content A',
            content: ' I’m a dynamic content to show in angular 2 accordion : )'
        },
        {
            heading: 'Angular2Accordion Dynamic Content B',
            content: 'I’m a dynamic content to show in angular 2 accordion : )'
        },
        {
            heading: 'Angular2Accordion HTML Content C',
            content: 'I’m a dynamic content to show in angular 2 accordion : ) '
        }
    ];

    removeAngular2AccordionGroup() {
        this.groups.splice(1,1);
    }


    addAngular2AccordionGroup() {
        let accordionGroupContent = {heading:'Hi New Content !', content:'Content angular 2 accordion '};
        this.groups.splice(1,0,accordionGroupContent);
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
