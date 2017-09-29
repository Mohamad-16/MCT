import { NgModule , Component , ViewChild , Output , ElementRef , Input , EventEmitter } from '@angular/core';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import * as _ from 'underscore';
import {FileReaderEvent} from "../interface/fileReader.interface";
import {MapService} from '../services/errMapServices/errMapService';
import {MESSAGES} from "../services/messages/messages.services";
import {REGEX} from "../services/regx.service";


@Component({
    selector : "new_feed",
    templateUrl : "newFeedDialouge.html"
})

export class NewFeedModel  {

    dialogRef: MdDialogRef<NewFeedComponent>;
    lastCloseResult: string;
    config: MdDialogConfig = {
        disableClose: false,
        height: '600px',
        width: '700px',
        position: {
            top: '',
            bottom: '',
            left: '',
            right: ''
        }
    };

    @Input() selectedLocation?: any;
    @Output() emitfun = new EventEmitter()


    ngOnInit(){

    }

    constructor(public dialog: MdDialog){}

    openExportModel(){
        this.dialogRef = this.dialog.open(NewFeedComponent, this.config);
        this.dialogRef.componentInstance.deafultLocation = this.selectedLocation;
        this.dialogRef.afterClosed().subscribe(result => {
            console.log('result', result);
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
    templateUrl: 'dialougeContent.html',
})

export class NewFeedComponent {

    @Input() deafultLocation : any;
    @Output() finalLocationChange = new EventEmitter()
    @Output() emitParent = new EventEmitter()

    feedOn : string = 'team';
    listArr : any = [];
    alreadySelectedItems : any;
    urlArr : any;
    uploadFileType : ["jpg","gif","bmp","png","jpeg"];
    newFeedData :any = {
        createrName : localStorage.getItem('mct_userName'),
        feedOn : this.feedOn,
        cDate  : new Date(),
        content : '',
        comments : [],
        links : [],
        images : [],
        sharedTo : []
    };
    errorMap : any;
    feedDesc :string = '';
    feedLink : string = '';

    constructor(public dialogRef: MdDialogRef <NewFeedComponent> ) {

    }

    ngOnInit(){
        this.errorMap = new MapService();

        this.urlArr = {
            team : "assets/data/teamLists/teamLists.json",
            coach : "assets/data/staff/active.json",
            club : ""
        }
        this.getListArr();
    }

    onChnageFeedOn(){
        console.log('onChnageFeedOn' ,this.feedOn);
        this.newFeedData.feedOn = this.feedOn;
        if(this.feedOn == 'team'){
            this.getListArr();
        }
    }

    closeModel(){
        this.dialogRef.close();
    }

    getListArr(){
        this.listArr = [];
        if(this.urlArr[this.feedOn]){
            this.fetch((data) =>{
                console.log('getListArr' , data);
                this.listArr = data;
                this.setUpData();
            });
        }
        else {
            console.log('error, cant find the URL to get list.');
        }
    }

    setUpData(){
        var dfltIds = _.pluck(this.alreadySelectedItems, 'id');
        console.log('dfltIds' , dfltIds);
        this.listArr.filter(list =>{
            if(dfltIds.indexOf(list.id) == -1){
                list['status'] = false;
            }
            else {
                list['status'] = true;
            }
        });

        console.log(this.listArr);
    }

    saveFeed(){
        if(this.validations(0)){
          /* this.newFeedData ={
               createrName : localStorage.getItem('mct_userName'),
               feedOn : this.feedOn,
               cDate  : new Date(),
               content : '',
               comments : [],
               links : '',
               images : []
           };*/
            var selectedChxbox = [];
            this.listArr.filter(list =>{
                if(list.status == true){
                    selectedChxbox.push(list);
                }

            });
            setTimeout(()=>{
                this.newFeedData.sharedTo = selectedChxbox;
                this.newFeedData.content = this.feedDesc;
                this.newFeedData.cDate = new Date();
                this.emitParent.emit(this.newFeedData);
                this.closeModel();
            },10)
        }

    }

    validations(vCode){
        this.errorMap = new MapService();
        var regexp_empty = new RegExp(REGEX.replaceEmpty);
        var regexp_url = new RegExp(REGEX.url);
        if(vCode == 0) {
            this.feedDesc = this.feedDesc.replace(regexp_empty , '');
            if(!this.feedDesc || this.feedDesc == ''){
                this.errorMap.put("feeddesc",MESSAGES.msg["ERR18"]);
            }
            if(this.feedLink){
                console.log('this.feedLink', this.feedLink);
                if(!regexp_url.test(this.feedLink)){
                    this.errorMap.put("validUrl",MESSAGES.msg["ERR19"]);
                }
                else {
                    this.newFeedData.links.push(this.feedLink);
                }
            }
        }

        console.log('this.errorMap', this.errorMap);
        if(this.errorMap.isEmpty()){
            return true;
        }else{
            return false;
        }
    }

    fetch(cb) {
        const req = new XMLHttpRequest();
        req.open('GET', this.urlArr[this.feedOn]);

        req.onload = () => {
            cb(JSON.parse(req.response));
        };

        req.send();

    };

    fileUpload1(event: any,res){
        console.log('res',res);
        var reader = new FileReader();
        reader.onload = (e: FileReaderEvent)=> {
            this.newFeedData.images.push(e.target.result);
        };
        reader.readAsDataURL(event.target.files[0]);
    }

}
