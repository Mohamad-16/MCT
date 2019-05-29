import { NgModule, Component, EventEmitter, Output, Input } from '@angular/core';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import * as _ from 'underscore';
import { CalenderService } from '../../services/calenderService';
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
    @Output() emitfun = new EventEmitter()

    ngOnInit() {

    }

    constructor(public dialog: MdDialog) { }

    openExportModel() {
        this.config.data = {
            alreadySelectedClass: this.alreadySelectedClass,
            filter: this.filter
        }
        this.dialogRef = this.dialog.open(NewClassModelDialoueComponet, this.config);
        this.dialogRef.afterClosed().subscribe(result => {
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
        this.dialogRef.componentInstance.emitParent.subscribe(res => {
            console.log('res', res);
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
    classLoader = false;
    classListArr: any;
    selectedClass: any;
    filter: any;
    @Input() deafultClass: any;
    @Output() emitParent = new EventEmitter()
    addLocFilter: any = localStorage.getItem("locationName") !== "All Club" ? localStorage.getItem("locationName") : false;
    locFilter: any = {
        "key": "location._id",
        "value": localStorage.getItem("locationName")
    };

    constructor(public dialogRef: MdDialogRef<NewClassModelDialoueComponet>, public CalenderService: CalenderService) {
        let parentData = this.dialogRef._containerInstance.dialogConfig.data;
        this.selectedClass = parentData.alreadySelectedClass;
        this.filter = parentData.filter
    }

    closeModel() {
        this.dialogRef.close();
    }

    ngOnInit() {
        this.classLoader = true;
        var oneMonthAfter = new Date();
        oneMonthAfter.setMonth(oneMonthAfter.getMonth() + 1);

        // let filter = {
        //     "searchKey": "",
        //     "sort": [
        //         ""
        //     ],
        //     "pagination": {
        //         "page": 0,
        //         "limit": 0
        //     },
        //     "filters": {
        //         "type": "BOTH",
        //         "valueFilters": [
        //             {
        //                 "key": "type.name",
        //                 "value": "Class"
        //             }
        //         ],
        //         "rangeFilter": []
        //     }
        // };
        this.filter.filters.rangeFilter = [
            {
                key: 'activeDates',
                value: {
                    from: moment(new Date()).format('YYYY-MM-DD'),
                    to: moment(oneMonthAfter).format('YYYY-MM-DD')
                }
            }
        ];
        if (this.addLocFilter) {
            this.filter.filters.valueFilters.push(this.locFilter)
        }
        this.CalenderService.getCalenderList(this.filter).subscribe(
            data => {
                this.classListArr = data.result;
                this.formUiData()
                this.classLoader = false;
            }, err => {
                this.classLoader = false;
            }
        )

    }

    formUiData() {
        if (this.selectedClass && this.selectedClass.length > 0) {
            for (let i = 0; i < this.classListArr.length; i++) {
                if (this.selectedClass.findIndex(t => t._id == this.classListArr[i]._id) > -1) {
                    this.classListArr[i].status = true;
                }
            }
        }
    };

    // setUpData(){
    //     var dfltIds = _.pluck(this.deafultClass, 'id');
    //     console.log('dfltIds' , dfltIds);
    //     this.classListArr.filter(list =>{
    //         if(dfltIds.indexOf(list.id) == -1){
    //             list['status'] = false;
    //         }
    //         else {
    //             list['status'] = true;
    //         }
    //     });

    //     console.log(this.classListArr);
    // }

    saveFun() {
        this.selectedClass = [];
        var finalClass = {
            selectedClasses: [],
            removedClasses: []
        };
        this.classListArr.filter(list => {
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
