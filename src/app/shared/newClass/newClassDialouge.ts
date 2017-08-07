import { NgModule , Component , EventEmitter , Output , Input } from '@angular/core';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import * as _ from 'underscore';

@Component({
    selector : "newClass",
    templateUrl : "newClassDialouge.html"
})

export class NewClassModel  {

    dialogRef: MdDialogRef<NewClassModelDialoueComponet>;
    lastCloseResult: string;
    config: MdDialogConfig = {
        disableClose: false,
        height: '400px',
        width: '500px',
        position: {
            top: '',
            bottom: '',
            left: '',
            right: ''
        }
    };

    @Input() alreadySelectedClass: any;
    @Output() emitfun = new EventEmitter()

    ngOnInit(){

    }

    constructor(public dialog: MdDialog){}

    openExportModel(){
        this.dialogRef = this.dialog.open(NewClassModelDialoueComponet, this.config);
        this.dialogRef.componentInstance.deafultClass = this.alreadySelectedClass;
        this.dialogRef.afterClosed().subscribe(result => {
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
        this.dialogRef.componentInstance.emitParent.subscribe(res =>{
            console.log('res' , res);
            this.emitfun.emit(res);
        });
        console.log('triggerd model...')
    }
}

@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialougecontent.html',
})

export class NewClassModelDialoueComponet {

    classListArr : any;
    selectedClass : any;
    @Input() deafultClass : any;
    @Output() emitParent = new EventEmitter()

    constructor(public dialogRef: MdDialogRef <NewClassModelDialoueComponet> ) {}

    closeModel(){
        this.dialogRef.close();
    }

    ngOnInit(){
        this.fetch((data) =>{
            console.log('data' , data);
            this.classListArr = data;
            this.setUpData();
        });

    }
    setUpData(){
        var dfltIds = _.pluck(this.deafultClass, 'id');
        console.log('dfltIds' , dfltIds);
        this.classListArr.filter(list =>{
            if(dfltIds.indexOf(list.id) == -1){
                list['status'] = false;
            }
            else {
                list['status'] = true;
            }
        });

        console.log(this.classListArr);
    }

    fetch(cb) {
        const req = new XMLHttpRequest();
        req.open('GET', 'assets/data/classLists/classLists.json');

        req.onload = () => {
            cb(JSON.parse(req.response));
        };

        req.send();

    };

    saveFun(){
        this.selectedClass = [];
        var reslt = [];
        this.classListArr.filter(list =>{
            if(list.status == true){
                reslt.push(list);
            }

        });
        console.log('selectedTeams',this.selectedClass);
        this.emitParent.emit(reslt);
        this.dialogRef.close();
    }
}
