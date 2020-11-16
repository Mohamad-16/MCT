import { NgModule, Component, ViewChild, Output, ElementRef, Input, EventEmitter } from '@angular/core';
import { CoreModule } from "../../../core.module";
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import * as _ from 'underscore';
import { SettingService } from '../../../services/settingService';



@Component({
    selector: "new_location_c",
    templateUrl: "newLocationDialouge.html"
})

export class NewlocationModel {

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
    @Input() locationList: any;
    @Output() emitfun = new EventEmitter()


    ngOnInit() {

    }

    constructor(public dialog: MdDialog) { }

    openExportModel() {
        this.dialogRef = this.dialog.open(NewlocationComponent, this.config);
        this.dialogRef.componentInstance.deafultLocation = this.selectedLocation;
        this.dialogRef.componentInstance.locationListArr = this.locationList ? this.locationList : false;
        //console.log('this.selectedLocation', this.selectedLocation);

        this.dialogRef.afterClosed().subscribe(result => {
            //console.log('result', result);
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
        this.dialogRef.componentInstance.emitParent.subscribe(res => {
            //console.log('res', res);
            this.emitfun.emit(res);
        });
        //console.log('triggerd model...')
    }
}

@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialougeContent.html',
})

export class NewlocationComponent {

    @Input() deafultLocation: any;
    @Input() locationListArr: any;
    @Output() finalLocationChange = new EventEmitter()
    @Output() emitParent = new EventEmitter()
    silderOpt: any;
    get finalLocation() {
        //console.log('this.deafultLocatio', this.deafultLocation)
        return this.deafultLocation;
    }
    set finalLocation(val) {
        this.silderOpt = val;
        this.finalLocationChange.emit(val)
    }

    constructor(public dialogRef: MdDialogRef<NewlocationComponent>, private SettingService: SettingService) { }

    ngOnInit() {
        var dfltIds = this.locationListArr ? _.pluck(this.finalLocation, 'id') : _.pluck(this.deafultLocation, '_id');
        //console.log('dfltIds', dfltIds);
        if (!this.locationListArr) {
            this.SettingService.getLocationList().subscribe(
                data => {
                    this.locationListArr = data.result;
                    this.locationListArr.filter(list => {
                        if (dfltIds.indexOf(list.id) != -1) {
                            list['status'] = true;
                        }
                    });
                },
                error => {
                    let showerror = JSON.parse(error._body);
                    //this.ErrorshowService.Showerror(showerror);
                }

            )
        }
        else {
            this.locationListArr.filter(list => {                
                if (dfltIds.indexOf(list.id) != -1) {
                    list['status'] = true;
                } else {
                    delete list['status'];
                }
            });
        }
    }
    saveFun() {
        this.finalLocation = [];
        var reslt = [];
        this.locationListArr.filter(list => {
            if (list.status == true) {
                //this.finalLocation.push(list);
                reslt.push(list);
            }

        });
        //console.log('finalLocation', this.finalLocation);
        this.emitParent.emit(reslt);
        this.dialogRef.close();
    }

    downloadFun() {
        this.dialogRef.close();
    }
}
