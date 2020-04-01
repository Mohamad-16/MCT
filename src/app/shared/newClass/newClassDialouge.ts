import { NgModule, Component, EventEmitter, Output, Input } from '@angular/core';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import * as _ from 'underscore';
import { CalenderService } from '../../services/calenderService';
import { SettingService } from '../../services/settingService';
import * as moment from 'moment';

@Component({
    selector: "newClass",
    templateUrl: "newClassDialouge.html"
})

export class NewClassModel {

    dialogRef: MdDialogRef<NewClassModelDialoueComponet>;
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

    @Input() alreadySelectedClass: any;
    @Input() filter: any;
    @Input() teamSeason: any;
    @Output() emitfun = new EventEmitter()

    ngOnInit() {

    }

    constructor(public dialog: MdDialog) { }

    openExportModel() {
        this.config.data = {
            alreadySelectedClass: this.alreadySelectedClass,
            filter: this.filter,
            teamSeason: this.teamSeason
        }
        this.dialogRef = this.dialog.open(NewClassModelDialoueComponet, this.config);
        this.dialogRef.afterClosed().subscribe(result => {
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
    templateUrl: 'dialougecontent.html',
})

export class NewClassModelDialoueComponet {
    classLoader = false;
    eventListArray: any = []
    eventTypes: any = []
    selectedClass: any;
    filter: any;
    eventsEmpty: boolean = false
    @Input() deafultClass: any;
    @Output() emitParent = new EventEmitter()
    teamSeason: any;

    addLocFilter: any = localStorage.getItem("locationName") !== "All Club" ? localStorage.getItem("locationName") : false;
    locFilter: any = {
        "key": "locations._id",
        "value": localStorage.getItem("locationName")
    };

    constructor(public dialogRef: MdDialogRef<NewClassModelDialoueComponet>, public CalenderService: CalenderService, private SettingService: SettingService) {
        let parentData = this.dialogRef._containerInstance.dialogConfig.data;
        this.teamSeason = parentData.teamSeason;
        this.selectedClass = parentData.alreadySelectedClass ? parentData.alreadySelectedClass : []
        this.filter = parentData.filter ? parentData.filter : {
            filters: {
                type: "BOTH",
                valueFilters: [
                    {
                        key: "isActive",
                        value: true
                    }
                ],
                rangeFilter: []
            }
        }
        // if(this.teamSeason){
        //     obj.filters.valueFilters.push( {
        //         "key": "currentSeason",

        //         "value":this.teamSeason
        //     })
        // }
    }

    closeModel() {
        this.dialogRef.close();
    }

    ngOnInit() {
        this.classLoader = true;
        var oneMonthAfter = new Date();
        oneMonthAfter.setMonth(oneMonthAfter.getMonth() + 1);
        if (this.filter.filter) {
            this.filter.filters.rangeFilter = [
                {
                    key: 'activeDates',
                    value: {
                        from: moment(new Date()).format('YYYY-MM-DD'),
                        to: moment(oneMonthAfter).format('YYYY-MM-DD')
                    }
                }
            ];
        }

        if (this.addLocFilter && this.filter.filter) {
            this.filter.filters.valueFilters.push(this.locFilter)
        }
        this.SettingService.getCalenderSetting().subscribe(
            data => {
                this.eventTypes = data.result
            },
        )
        this.CalenderService.getCalenderList(this.filter).subscribe(
            data => {
                this.eventListArray = data.result;
                this.formUiData()
                this.classLoader = false;
                if (this.eventListArray.length == 0) {
                    this.eventsEmpty = true
                }
            }, err => {
                this.classLoader = false;
                this.eventsEmpty = true
            }
        )

    }

    formUiData() {
        //console.log(this.selectedClass)
        if (this.selectedClass && this.selectedClass.length > 0) {
            for (let i = 0; i < this.eventListArray.length; i++) {
                if (this.selectedClass.findIndex(t => t._id == this.eventListArray[i]._id) > -1) {
                    this.eventListArray[i].status = true;
                    //console.log("True")
                }
            }
        }
    };
    // Harinetha
    // getEventsOfType(type) {
    //     var events = this.eventListArray.filter(list => {
    //         return list.type[0]._id === type.id
    //     });
    //     return events
    // }
    getEventsOfType(type) {
        console.log("type", type.name);

        var events = this.eventListArray.filter(list => {
            return list.type[0]._id === type.id
        });
        console.log("events", events);
        const sorted = events.sort((t1, t2) => {
            const name1 = t1.tittle.toLowerCase();
            const name2 = t2.tittle.toLowerCase();
            if (name1 > name2) { return 1; }
            if (name1 < name2) { return -1; }
            return 0;
        });
        return sorted
    }
    saveFun() {
        this.selectedClass = [];
        var finalClass = {
            selectedClasses: [],
            removedClasses: []
        };
        this.eventListArray.filter(list => {
            if (list.status == true) {
                finalClass.selectedClasses.push(list);
            } else if (list.status == false) {
                finalClass.removedClasses.push(list)
            }

        });
        this.emitParent.emit(finalClass);
        this.dialogRef.close();
    }
}
