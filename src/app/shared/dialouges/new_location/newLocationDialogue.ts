import { NgModule , Component , ViewChild , Output , ElementRef , Input , EventEmitter } from '@angular/core';
import {CoreModule} from "../../../core.module";
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import * as _ from 'underscore';



@Component({
    selector : "new_location_c",
    templateUrl : "newLocationDialouge.html"
})

export class NewlocationModel  {

    dialogRef: MdDialogRef<NewlocationComponent>;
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

    @Input() selectedLocation: any;
    @Output() emitfun = new EventEmitter()


    ngOnInit(){

    }

    constructor(public dialog: MdDialog){}

    openExportModel(){
        this.dialogRef = this.dialog.open(NewlocationComponent, this.config);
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

export class NewlocationComponent {

    @Input() deafultLocation : any;
    @Output() finalLocationChange = new EventEmitter()
    @Output() emitParent = new EventEmitter()
    silderOpt : any;
    get finalLocation() {
        console.log()
        return this.deafultLocation;
    }
    set finalLocation(val){
        this.silderOpt=val;
        this.finalLocationChange.emit(val)
    }

    locationListArr = [
        {"id" : 1, "name" : "sydney" , "status" : false} , {"id" : 2, "name" : "Melbourne", "status" : false}, {"id" : 3, "name" : "Brisbane", "status" : false},
        {
            name : 'Queensland',
            id : 4,
            status : false
        },
        {
            name : 'Victoria',
            id : 5,
            status : false
        },
        {
            name : 'NSW',
            id : 6,
            status : false
        }, {
            name : 'New South Wales',
            id : 7,
            status : false
        }, {
            name : 'QLD',
            id : 8,
            status : false
        }

    ]
    constructor(public dialogRef: MdDialogRef <NewlocationComponent> ) {}

    ngOnInit(){
       var dfltIds = _.pluck(this.finalLocation, 'id');
       console.log('dfltIds' , dfltIds);

        this.locationListArr.filter(list =>{
            if(dfltIds.indexOf(list.id) != -1){
                list['status'] = true;
            }
        });

        console.log(this.locationListArr);
    }
    saveFun(){
        this.finalLocation = [];
        var reslt = [];
        this.locationListArr.filter(list =>{
            if(list.status == true){
                //this.finalLocation.push(list);
                reslt.push(list);
            }

        });
        console.log('finalLocation',this.finalLocation);
        this.emitParent.emit(reslt);
        this.dialogRef.close();
    }

    downloadFun(){
        this.dialogRef.close();
    }
}
