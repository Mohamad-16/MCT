import { NgModule, Component, ViewChild, Output, ElementRef, EventEmitter, Input } from '@angular/core';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import * as _ from 'underscore';
import { TeamService } from '../../services/team.service';
import { ErrorshowService } from '../../services/error_show.service';
import * as moment from 'moment'

@Component({
    selector: "newTeam",
    templateUrl: "newteamDialouge.html"
})

export class NewTeamModel {

    dialogRef: MdDialogRef<NewTeamModelDialoueComponet>;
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

    @Input() alreadySelectedTeam: any = [];
    @Input() dob: any;
    @Input() selectedLocation: any;
    @Input() forAthletes: boolean;
    @Input() filterByType: boolean;
    @Input() typeId: string;
    @Output() emitfun = new EventEmitter()
    @Input() atheleteSeason: any;
    @Input() atheleteLocation: any;
    @Input() staffSeason: any;
    @Input() eventSeason: any;
    ngOnInit() {

    }

    constructor(public dialog: MdDialog, private TeamService: TeamService) { }

    openExportModel() {
        // this.config.data = {
        //     alreadySelectedTeam: 
        // };
        //console.log('alreadySelectedTeam', this.alreadySelectedTeam);
        this.config.data = {
            deafultTeams: this.alreadySelectedTeam,
            selectedLocation: this.selectedLocation,
            forAthletes: this.forAthletes ? this.forAthletes : false,
            dob: this.dob,
            filterByType: this.filterByType,
            typeId: this.typeId,
            atheleteSeason: this.atheleteSeason,
            atheleteLocation: this.atheleteLocation,
            staffSeason: this.staffSeason,
            eventSeason: this.eventSeason
        }
        this.dialogRef = this.dialog.open(NewTeamModelDialoueComponet, this.config);

        // this.dialogRef.componentInstance.deafultTeams = this.alreadySelectedTeam;
        this.dialogRef.afterClosed().subscribe(result => {
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
        //console.log('this.dialogRef', this.dialogRef);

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

export class NewTeamModelDialoueComponet {
    teamLoader = false;
    teamListArr: any;
    selectedTeams: any;
    dob: any;
    forAthletes: boolean = false
    @Input() deafultTeams: any;
    @Output() emitParent = new EventEmitter();
    @Input() filterByType: boolean = false;
    @Input() typeId: string;
    selectedLocation: any;
    atheleteSeason: any;
    staffSeason: any;
    filter: any;
    eventSeason: any;
    addLocFilter: any = localStorage.getItem("locationName") !== "All Club" ? localStorage.getItem("locationName") : false;
    locFilter: any = {
        "key": "location._id",
        "value": localStorage.getItem("locationName")
    };
    atheleteLocation: any = [];



    constructor(public dialogRef: MdDialogRef<NewTeamModelDialoueComponet>,
        private TeamService: TeamService, public ErrorshowService: ErrorshowService) {
        let parentData = this.dialogRef._containerInstance.
            dialogConfig.data;
        //console.log('parentData', parentData);
        //console.log('location', parentData.selectedLocation);
        this.selectedTeams = parentData.deafultTeams
        this.selectedLocation = parentData.selectedLocation
        this.filterByType = parentData.filterByType;
        this.typeId = parentData.typeId;
        this.dob = parentData.dob;
        this.forAthletes = parentData.forAthletes;
        this.atheleteSeason = parentData.atheleteSeason;
        this.atheleteLocation = parentData.atheleteLocation;
        this.staffSeason = parentData.staffSeason;
        this.eventSeason = parentData.eventSeason;
        if (this.selectedLocation) {
            this.addLocFilter = false
        }
    }

    closeModel() {
        this.dialogRef.close();
    }

    ngOnInit() {
        this.teamLoader = true;
        this.filter = {
            "searchKey": "",
            // "sort": [
            //     ""
            // ],
            "pagination": {
                "page": 0,
                "limit": 0
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": []
            }
        };
        if (this.atheleteSeason) {
            this.filter.filters.valueFilters.push({
                "key": "season",
                "value": this.atheleteSeason
            })
        }
        if (this.staffSeason) {
            this.filter.filters.valueFilters.push({
                "key": "season",
                "value": this.staffSeason
            })
        }
        if (this.eventSeason) {
            this.filter.filters.valueFilters.push({
                "key": "season",
                "value": this.eventSeason
            })
        }
        if (this.filterByType) {
            this.filter.filters.valueFilters.push({
                key: "typeId._id",
                value: this.typeId
            })
        }
        if (this.forAthletes) {
            this.filter.filters.valueFilters.push({
                key: "isStaffOnly",
                value: false
            })
        }
        // if (this.addLocFilter) {
        //     this.filter.filters.valueFilters.push(this.locFilter)
        // }
        console.log("LOcationn", this.atheleteLocation);

        if (this.atheleteLocation) {
            this.atheleteLocation.forEach(location => {
                this.filter.filters.valueFilters.push({ "key": "location._id", "value": location })
            });
        }
        this.TeamService.getTeamList(this.filter).subscribe(
            data => {
                this.teamListArr = data.result.data;

                if (this.dob) {
                    var dob = moment(this.dob)
                    var lastDayOfCurrent = moment().endOf('year')
                    var ageAtTheEndOfCurrentYear = lastDayOfCurrent.diff(dob, 'year', false)
                }

                this.teamListArr.forEach(team => {
                    var minAge = team.minAthleteAge
                    var maxAge = team.maxAthleteAge

                    if (this.dob) {
                        if (minAge != 0 && maxAge != 0) {
                            if (!(ageAtTheEndOfCurrentYear <= maxAge && ageAtTheEndOfCurrentYear >= minAge)) {
                                team['ageLimitError'] = true
                            }
                        }
                    }

                });
                this.formUiData()
                this.teamLoader = false;
            }, err => {
                this.teamLoader = false;
            }
        )

    }

    selectInvalidTeam() {
        this.ErrorshowService.showRespMesg({ statusMessage: "This athlete is not the correct age for this team. To add this athlete, please adjust the age limit of the team, or select a different team. " });
    }

    //form  data for checkbox
    formUiData() {
        if (this.selectedTeams && this.selectedTeams.length > 0) {
            for (let i = 0; i < this.teamListArr.length; i++) {
                if (this.selectedTeams.findIndex(t => t._id == this.teamListArr[i]._id) > -1) {
                    this.teamListArr[i].status = true;
                }
            }
        }
    };

    saveFun() {
        this.selectedTeams = [];
        var finalTeam = {
            selectedTeams: [],
            removedTeams: []
        };
        this.teamListArr.filter(list => {
            if (list.status == true) {
                finalTeam.selectedTeams.push(list);
            } else if (list.status == false) {
                finalTeam.removedTeams.push(list)
            }

        });
        this.emitParent.emit(finalTeam);
        this.dialogRef.close();
    }
}
