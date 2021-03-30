import { NgModule, Component, ViewChild, Output, ElementRef, Input, EventEmitter } from '@angular/core';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import { MapService } from '../../services/errMapServices/errMapService';
import { ErrorshowService } from '../../services/error_show.service';
import { MESSAGES } from "../../services/messages/messages.services";
import { REGEX } from "../../services/regx.service";
import { DomSanitizer, SafeHtml } from "@angular/platform-browser";
import { MdSnackBar } from '@angular/material';
import { FormControl } from '@angular/forms';
import * as _ from 'underscore';
import { Observable } from 'rxjs/Observable'
import { SettingService } from '../../services/settingService';
import * as moment from 'moment';
import { validateBasis } from '@angular/flex-layout';
import { TeamService } from '../../services/team.service';
@Component({
    selector: "addAthlete",
    templateUrl: "addAthleteDialouge.html"
})

export class AddAthleteModel {

    dialogRef: MdDialogRef<AddAthleteModelDialoueComponet>;
    lastCloseResult: string;
    @Output() emitfun = new EventEmitter()

    @Input() myindex: any;
    @Input() selectedAthletes: any;
    @Input() minAge: any;
    @Input() maxAge: any;
    @Input() selectedLocation: any;
    @Input() teamSeason: any;
    @Input() eventSeason: any;
    @Input() teamId: any;
    @Input() selectedCoaches: any;
    @Input() season: any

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
    capacity: any;
    athleteCapacity: any;
    ngOnInit() {
        //console.log('data', this.selectedAthletes);

    }

    constructor(public dialog: MdDialog) {
        //console.log('dtaa3', this.selectedAthletes, this.selectedLocation);

    }

    openExportModel(selectedAthletes?: any, index?: any, selectedLocation?: any) {
        //console.log('dtaa1', this.selectedAthletes, this.selectedLocation);
        let selectedSeason = _.find(this.season, (s: any) => s._id === this.teamSeason)
        this.config.data = {
            selectedAthletes: this.selectedAthletes,
            selectedLocation: this.selectedLocation,
            minAge: this.minAge,
            maxAge: this.maxAge,
            teamSeason: this.teamSeason,
            eventSeason: this.eventSeason,
            athleteCapacity: this.athleteCapacity,
            teamId: this.teamId,
            selectedCoaches: this.selectedCoaches,
            selectedSeason
        }

        this.dialogRef = this.dialog.open(AddAthleteModelDialoueComponet, this.config);
        if (this.myindex == 'new') {
            // this.data = {
            //     contactType: '',
            //     fname: '',
            //     lname: '',
            //     mNumber: { number: '' },
            //     emailId: ''
            // };
        }
        this.dialogRef.componentInstance.data = this.selectedAthletes;
        this.dialogRef.afterClosed().subscribe(result => {
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
        this.dialogRef.componentInstance.emitParent.subscribe(res => {
            //console.log('-------+----------',res);

            this.emitfun.emit(res);
        });
        //console.log('dtaa2', this.selectedAthletes, this.selectedLocation);
    }
}

@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialougecontent.html',
})

export class AddAthleteModelDialoueComponet {

    data: any = [];
    filterQuery: any;
    showLoader = false;
    @Output() emitParent = new EventEmitter()
    errorMap: any;
    columnList: any;
    totalCount: number = 0;
    athleteLists: any = [];
    currentPage: number = 0;
    records: any = [];
    tempData: any;
    autoCompSelectedval: any;

    //******************************************
    myControl = new FormControl();
    filteredOptions: any;
    test: '';
    addLocFilter: any = localStorage.getItem("locationName") !== "All Club" ? localStorage.getItem("locationName") : false;

    locFilter: any = {
        "key": "prefLocationId._id",
        "value": localStorage.getItem("locationName")
    };
    locationsFilter: any = false;
    selectedLocation: any;
    selectedAthletes: any = [];
    oldSelectedAthletes: any = [];
    removedAtheletes: any = []
    teamSeason: any;
    eventSeason: any;
    minAge: any
    maxAge: any
    athleteCapacity: any;
    editLoader: boolean;
    teamId: any;
    selectedCoaches: any = [];
    athleteInTeam: any = [];
    coachInTeam: any = [];
    selecetedSeason: any
    //******************************************

    constructor(public ErrorshowService: ErrorshowService, public dialogRef: MdDialogRef<AddAthleteModelDialoueComponet>, private _sanitizer: DomSanitizer,
        public snackBar: MdSnackBar, public SettingService: SettingService, public TeamService: TeamService) {

        let parentData = this.dialogRef._containerInstance.dialogConfig.data;
        this.minAge = parentData.minAge
        this.maxAge = parentData.maxAge
        this.teamSeason = parentData.teamSeason
        this.eventSeason = parentData.eventSeason
        this.athleteCapacity = parentData.capacity
        this.teamId = parentData.teamId
        this.selecetedSeason = parentData.selectedSeason
        parentData.selectedCoaches.forEach(element => {
            this.selectedCoaches.push(element)
        });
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
        this.selectedAthletes = _.isArray(parentData.selectedAthletes) ? parentData.selectedAthletes : [];
        this.filteredOptions = this.myControl.valueChanges
            .startWith(null)
            .map(user => user && typeof user === 'object' ? user.firstName : user)
            .map(firstName => firstName ? this.filter(firstName) : this.athleteLists.slice());
        //console.log('this.filteredOptions', this.filteredOptions);

    }
    filter(name: string) {
        return this.athleteLists.filter((user: any) => (user.firstName + user.lastName).toLowerCase().indexOf(name.toLowerCase()) > -1);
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
        console.log("1", this.tempData, event);
    }


    ngOnInit() {
        this.data = [];
        this.showLoader = true;
        //this.data = [];
        this.columnList = [
            {
                label: '#',
                key: 'setindex',
                width: 10
            },
            // {
            //     label: 'ID',
            //     key: '_id',
            //     width: 40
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
        this.athleteLists = [];
        if (this.data.length == 0) {
            this.data = this.data.concat(this.selectedAthletes);
        }
        this.oldSelectedAthletes = _.clone(this.selectedAthletes);
        this.getMoreRecords({ offset: this.currentPage });
        this.getAthleteList();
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

    addAthlete() {
        if (this.tempData) {
            console.log(this.tempData);
            var validAthlete = true
            var alreadyInTeam = false
            if(!_.isEmpty(this.selecetedSeason)){
                this.tempData.age = moment(this.selecetedSeason.endDate).endOf('year').diff(moment(this.tempData.dob), 'years', false)
                if (this.minAge && this.maxAge && this.minAge != '' && this.minAge != 0 && this.maxAge != '' && this.maxAge != 0) {
                    if (!(this.tempData.age <= this.maxAge && this.tempData.age >= this.minAge)) {
                        validAthlete = false
                    }
                }
            }
            if (validAthlete && this.tempData.scopes.includes("ATHLET") && this.tempData.scopes.includes("COACH")) {
                if ((this.teamId) && this.coachInTeam.length != 0 && this.coachInTeam.findIndex(e => e._id == this.tempData._id) >= 0) {
                    validAthlete = false;
                    alreadyInTeam = true;
                } else if (this.selectedCoaches.length != 0 && this.selectedCoaches.findIndex(e => e._id == this.tempData._id) >= 0) {
                    validAthlete = false;
                    alreadyInTeam = true;
                }
            }
            if (validAthlete && !alreadyInTeam) {
                this.data.push(this.tempData);
                this.removeAutoCompleteSource(this.tempData['_id'].toString());
                this.tempData = null;
                this.autoCompSelectedval = '';
                this.test = '';
                this.getMoreRecords({ offset: this.currentPage });
            }
            else if (alreadyInTeam) {
                this.ErrorshowService.showRespMesg({ statusMessage: "This user is already added as an coach" });
                this.tempData = null;
                this.autoCompSelectedval = '';
                this.test = '';
            }
            else {
                this.ErrorshowService.showRespMesg({ statusMessage: "This athlete is not the correct age for this team. To add this athlete, please adjust the age limit of the team" })
                this.tempData = null;
                this.autoCompSelectedval = '';
                this.test = '';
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
        //console.log("this.oldSelectedAthletes",this.oldSelectedAthletes);

        this.emitParent.emit({ selectedData: this.data, alreadySelectedData: this.oldSelectedAthletes });
        this.dialogRef.close();


    }
    // validate(){alreadySelectedData
    //     if (this.athleteCapacity) {
    //         this.errorMap.put("athleteError", "Please choose an athlete.")
    //     }
    //     else {
    //         this.errorMap.remove("athleteError")
    //     }
    //     if (this.errorMap.isEmpty()) {
    //         return true;
    //     } else {
    //         return false;
    //     } 
    // }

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

    getAthleteList() {
        this.showLoader = true;
        let obj = {
            "sort": [
                "+firstName"
            ],
            "pagination": {
                "page": 0,
                "limit": 200,
                "index": 0
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": [
                    {
                        "key": "scopes",
                        "value": "ATHLET"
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
                this.athleteLists = data.result.data

                this.showLoader = false;
                this.selectedAthletes.forEach(selAth => {
                    this.removeAutoCompleteSource(selAth._id)
                });
            }, err => {
                this.showLoader = false;
            }
        )
        // this.fetchAthleteList((data) => {
        //    this.athleteLists = data;
        // });

    }



    removeAutoCompleteSource(cId) {
        let idx = this.athleteLists.findIndex(ath => cId == ath._id);
        this.removedAtheletes.push( this.athleteLists.splice(idx, 1)[0]);
    }

    deleteAction_list(myindx, obj) {
        this.data.splice(myindx - 1, 1);
        this.getMoreRecords({ offset: this.currentPage });
        let i = this.removedAtheletes.findIndex(ath => obj._id == ath._id)
        this.addAutoCompleteSourcr( this.removedAtheletes[i])
        this.removedAtheletes.splice(i,1)
    }

    addAutoCompleteSourcr(obj) {
        this.athleteLists.push(obj);
    }
    getTeamDetail(id) {
        this.editLoader = true
        this.TeamService.getTeamDetail(id).subscribe(
            data => {
                this.editLoader = false;
                data.result.coaches.forEach(element => {
                    this.coachInTeam.push(element)
                });
                console.log("team data", this.athleteInTeam, this.coachInTeam);
            },
            err => {
                this.editLoader = false
                // let showerror = JSON.parse(err._body);
                // this.ErrorshowService.Showerror(showerror); 
            }
        )

    }
}
