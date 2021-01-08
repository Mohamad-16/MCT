import { NgModule, Component, ChangeDetectionStrategy, ViewChild, Output, ElementRef, Input, EventEmitter } from '@angular/core';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import { MapService } from '../../services/errMapServices/errMapService';
import { MESSAGES } from "../../services/messages/messages.services";
import { REGEX } from "../../services/regx.service";
import { DomSanitizer, SafeHtml } from "@angular/platform-browser";
import { MdSnackBar } from '@angular/material';
import { FormControl } from '@angular/forms';
import { SettingService } from '../../services/settingService';
import * as _ from 'underscore';
import { TeamService } from '../../services/team.service';
import { ErrorshowService } from '../../services/error_show.service';
@Component({
    selector: "addCoach",
    templateUrl: "addCoachDialouge.html"
})

export class AddCoachModel {

    dialogRef: MdDialogRef<AddCoachModelDialoueComponet>;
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

    @Input() myindex: any;
    @Input() selectedCoaches: any;
    @Input() selectedLocation: any;
    @Input() teamSeason: any;
    @Input() eventSeason: any;
    @Input() teamId: any;
    @Input() selectedAthletes: any;
    ngOnInit() {

    }

    constructor(public dialog: MdDialog) { }

    openExportModel(data?: any, index?: any) {
        this.config.data = {
            selectedCoaches: this.selectedCoaches,
            selectedLocation: this.selectedLocation,
            teamSeason: this.teamSeason,
            eventSeason: this.eventSeason,
            selectedAthletes: this.selectedAthletes,
            teamId: this.teamId,
        }
        this.dialogRef = this.dialog.open(AddCoachModelDialoueComponet, this.config);
        if (this.myindex == 'new') {
            // this.data = {
            //     contactType : '',
            //     fname : '',
            //     lname : '',
            //     mNumber : {number : ''},
            //     emailId : ''
            // };
        }
        this.dialogRef.componentInstance.data = this.selectedCoaches;
        this.dialogRef.afterClosed().subscribe(result => {
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
        this.dialogRef.componentInstance.emitParent.subscribe(res => {
            //console.log('res', res);
            res['uIndx'] = this.myindex;
            this.emitfun.emit(res);
        });
        //console.log('triggerd model...')
    }
}

@Component({
    //changeDetection: ChangeDetectionStrategy.OnPush,
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialougecontent.html',
})

export class AddCoachModelDialoueComponet {
    showLoader = false;
    data: any;
    filterQuery: any;
    @Output() emitParent = new EventEmitter()
    errorMap: any;
    columnList: any;
    totalCount: number = 0;
    coachLists: any = [];
    currentPage: number = 0;
    records: any;
    tempData: any;
    test: string;
    autoCompSelectedval: any;
    teamSeason: any;
    eventSeason: any;
    selectedAthletes: any;
    athleteInTeam: any = [];
    //******************************************
    myControl = new FormControl();
    filteredOptions: any;
    addLocFilter: any = localStorage.getItem("locationName") !== "All Club" ? localStorage.getItem("locationName") : false;
    locFilter: any = {
        "key": "prefLocationId._id",
        "value": localStorage.getItem("locationName")
    };
    selectedLocation: any;
    selectedCoaches: any = [];
    oldSelectedCoaches: any = [];
    locationsFilter: any = false;
    teamId: any;
    editLoader: boolean;

    //******************************************

    constructor(public dialogRef: MdDialogRef<AddCoachModelDialoueComponet>, private _sanitizer: DomSanitizer,
        public snackBar: MdSnackBar, public SettingService: SettingService, public TeamService: TeamService, public ErrorshowService: ErrorshowService) {
        let parentData = this.dialogRef._containerInstance.dialogConfig.data;
        this.teamSeason = parentData.teamSeason;
        this.eventSeason = parentData.eventSeason;
        this.selectedAthletes = parentData.selectedAthletes;
        this.teamId = parentData.teamId;
        if (this.teamId) {
            this.getTeamDetail(this.teamId)
        }
        if (parentData.selectedLocation && Array.isArray(parentData.selectedLocation) && parentData.selectedLocation.length > 0) {
            this.locationsFilter = [];
            this.addLocFilter = false;
            parentData.selectedLocation.forEach(locId => {
                if (locId) {
                    this.locationsFilter.push(
                        {
                            "key": "prefLocationId._id",
                            "value": locId
                        }
                    );
                }
            });
        } else if (parentData.selectedLocation && parentData.selectedLocation.length > 2) {
            this.locationsFilter = [];
            this.addLocFilter = false;
            this.locationsFilter.push(
                {
                    "key": "prefLocationId._id",
                    "value": parentData.selectedLocation
                })
        }
        if (parentData.selectedLocation) {
            this.addLocFilter = false;
        }
        this.selectedCoaches = _.isArray(parentData.selectedCoaches) ? parentData.selectedCoaches : [];
        //this.data = this.selectedCoaches;
        this.filteredOptions = this.myControl.valueChanges
            .startWith(null)
            .map(user => user && typeof user === 'object' ? user.firstName : user)
            .map(firstName => firstName ? this.filter(firstName) : this.coachLists.slice());
    }

    filter(name: string) {
        return this.coachLists.filter((user: any) => (user.firstName + user.lastName).toLowerCase().indexOf(name.toLowerCase()) > -1);
    }

    displayFn(user): string {
        if (user && !user.firstName && !user.lastName) {
            return '';
        }
        return user ? user.firstName + user.lastName : user;
    }

    onSelectAutocomplete(obj, event) {
        if (event.source._selected) {
            this.tempData = obj;
        }
    }

    ngOnInit() {
        this.data = [];
        this.columnList = [
            {
                label: '#',
                key: 'setindex',
                width: 10
            },
            // {
            //     label: 'ID',
            //     key:'_id',
            //     width : 40
            // },
            {
                label: 'Name',
                key: 'firstName'
            },
            {
                label: 'Action',
                key: 'deleteAction',
                width: 30
            }];
        this.filterQuery = {
            "index": 0,
            "limit": 5,
            "filters": []
        };
        if (this.data.length == 0) {
            this.data = this.data.concat(this.selectedCoaches);
        }
        this.oldSelectedCoaches = _.clone(this.selectedCoaches);
        this.getMoreRecords({ offset: this.currentPage });
        this.getCoachList();
        this.errorMap = new MapService();
    }

    getName(obj) {

        if (obj.athlete) {
            let tempobj = obj.athlete[0];
            if (tempobj) {
                return tempobj.firstName + ' ' + tempobj.lastName;
            } else {
                return '';
            }
        }
        else if (obj.athleteId) {
            let tempobj = obj.athleteId[0];
            if (tempobj) {
                return tempobj.firstName + ' ' + tempobj.lastName;
            } else {
                return '';
            }
        }
        else if (obj.firstName && obj.lastName) {
            return obj.firstName + ' ' + obj.lastName;
        }
        else {
            return '';
        }
    }

    cancel() {
        this.dialogRef.close();
    }

    addCoach() {
        var alreadyInTeam = false
        if (this.tempData) {
            if (this.tempData.scopes.includes("ATHLET") && this.tempData.scopes.includes("COACH")) {
                if (this.teamId && this.athleteInTeam.findIndex(e => e._id == this.tempData._id) >= 0) {
                    alreadyInTeam = true;
                } else if (this.selectedAthletes.findIndex(e => e._id == this.tempData._id) >= 0) {
                    alreadyInTeam = true;
                }
            }
            if (!alreadyInTeam) {
                this.data.push(this.tempData);
                this.removeAutoCompleteSource(this.tempData['_id'].toString());
                this.tempData = '';
                this.test = ''
                this.autoCompSelectedval = '';
                this.getMoreRecords({ offset: this.currentPage });
            }
            else {
                this.tempData = '';
                this.autoCompSelectedval = '';
                this.test = ''
                this.ErrorshowService.showRespMesg({ statusMessage: "This user is already added as an Athlete" })
            }

        }
        else {
            this.snackBar.open(MESSAGES.msg["sele_athlete"], '', {
                duration: 3000,
                extraClasses: ['blue-snackbar']
            });
        }
    }

    saveFun() {
        this.emitParent.emit({ selectedData: this.data, alreadySelectedData: this.oldSelectedCoaches });
        this.dialogRef.close();
    }

    doValidation(vcode) {
        if (vcode == 0) {


        }
        //console.log(this.data);
        if (this.errorMap.isEmpty()) {
            return true;
        } else {
            return false;
        }
    }

    valueChanged(newVal) {
        this.tempData = newVal;
    }

    closeModel() {
        this.dialogRef.close();
    }

    getMoreRecords(event) {
        //console.log('this.data', this.data);

        if (this.data.length > 0) {
            event.offset = event.offset + 1;
            this.filterQuery.index = (event.offset - 1) * this.filterQuery.limit;
            const start = this.filterQuery.index
            const end = start + this.filterQuery.limit;
            for (let i = start; i < end; i++) {
                if (this.data[i]) {
                    this.data[i]['setindex'] = i + 1;
                }
            }
            this.records = [];
            this.totalCount = this.data.length;
            var rec = JSON.parse(JSON.stringify(this.data));
            this.records = rec.splice(start, end);
            //console.log('this.records', this.records);

        }
        else {
            this.records = [];
            this.totalCount = 0;
        }

    }

    autocompleListFormatter = (data: any) => {
        let html = `<span>${data.name} ( ${data.id} ) </span>`;
        return this._sanitizer.bypassSecurityTrustHtml(html);
    }

    getCoachList() {
        this.showLoader = true;
        let obj = {
            "sort": [
                "+firstName"
            ],
            "pagination": {
                "page": 0,
                "limit": 0,
                "index": 0
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": [
                    {
                        "key": "scopes",
                        "value": "COACH"
                    },
                    {
                        "key": "isRegisterd",
                        "value": true
                    },
                    {
                        "key": "isDeleted",
                        "value": false
                    }
                ]
            }
        }
        if (this.teamSeason) {
            obj.filters.valueFilters.push({
                "key": "currentSeason",
                "value": this.teamSeason
            })
        }
        if (this.eventSeason) {
            obj.filters.valueFilters.push({
                "key": "currentSeason",
                "value": this.eventSeason
            })
        }
        if (this.addLocFilter) {
            obj.filters.valueFilters.push(this.locFilter)
        }
        if (this.locationsFilter && this.locationsFilter.length > 0) {
            obj.filters.valueFilters = obj.filters.valueFilters.concat(this.locationsFilter);
        }
        this.SettingService.getAtheletList(obj).subscribe(
            data => {
                this.coachLists = data.result.data
                // console.log("1", this.coachLists);
                this.showLoader = false;
                // if (!this.teamId) {
                //     console.log(this.selectedAthletes);
                //     this.selectedAthletes.forEach(selAth => {
                //         this.removeAutoCompleteSource(selAth._id)
                //     });
                // } else {
                //     console.log("this.athleteInTeam", this.athleteInTeam);
                //     this.athleteInTeam.forEach(selAth => {
                //         this.removeAutoCompleteSource(selAth._id)
                //     });
                // }
                // console.log("2", this.coachLists);

                if (this.selectedCoaches.length > 0) {
                    this.selectedCoaches.forEach(selAth => {
                        this.removeAutoCompleteSource(selAth._id)
                    });
                }
            }, err => {
                this.showLoader = false;
            }
        )

        // this.fetchCoachList((data) => {
        //     console.log('data.....' , data)
        //     this.coachLists = data;
        // });
    }

    removeAutoCompleteSource(cId) {
        let idx = this.coachLists.findIndex(ath => cId == ath._id);
        this.coachLists.splice(idx, 1);
    }

    addAutoCompleteSourcr(obj) {
        this.coachLists.push(obj);
    }

    deleteAction_list(myindx, obj) {
        this.data.splice(myindx - 1, 1);
        this.getMoreRecords({ offset: this.currentPage });
        this.addAutoCompleteSourcr(obj)
    }
    getTeamDetail(id) {
        this.editLoader = true
        this.TeamService.getTeamDetail(id).subscribe(
            data => {
                this.editLoader = false;
                data.result.athlets.forEach(element => {
                    this.athleteInTeam.push(element)
                });
                console.log("team data", this.athleteInTeam);
            },
            err => {
                this.editLoader = false
                // let showerror = JSON.parse(err._body);
                // this.ErrorshowService.Showerror(showerror); 
            }
        )
    }
}
