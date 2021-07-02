import { Component, ChangeDetectorRef, ViewChild, ElementRef, Input } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { MdSnackBar } from '@angular/material';
import { MapService } from '../services/errMapServices/errMapService';
import { MESSAGES } from "../services/messages/messages.services";
import { REGEX } from "../services/regx.service";
import { ErrorshowService } from '../services/error_show.service';
import { ToastsManager } from 'ng2-toastr/ng2-toastr';
import { TeamService } from '../services/team.service';
import { SettingService } from '../services/settingService';
import * as $ from 'jquery';
import * as _ from 'underscore';
import { Location } from '@angular/common';
import { CalenderService } from '../services/calenderService';
import * as ClipboardJS from 'clipboard'
import { ExportFile } from "../shared/export/exportDialogue"
import { from } from 'rxjs/observable/from';
import * as moment from 'moment'
import { ConfirmBackModel } from 'app/shared/dialouges/newEventConfirmBack/confirmBackDialogue';
import { log } from 'core-js/fn/log';
import { getName } from 'app/shared/utilities/utils';

@Component({
    //changeDetection: ChangeDetectionStrategy.OnPush,
    selector: 'newTeam',
    templateUrl: './newTeam.html',
    styleUrls: ['./newTeam.scss']
})

export class NewTeamComponent {
    getName = getName
    reportObj: any = {};
    createDOM: boolean = false;
    param: any;
    totalCount: number = 0;
    filterQuery: any;
    metaJsonfile: any;
    metaColumnList: any;
    count = 0;
    currentRowLimit = 100
    rows = [];
    drawAgain: boolean = true;
    editLoader: boolean = false;
    tabListArr: any = ['Athletes', 'Coaches', 'Events', 'Allergies / Conditions / Past Injuries'];
    toEnableEditLink: any = [0, 1, 2];
    selectedTabIndx: number = 0;
    columnList: any;
    locationListArr: any;
    selectedEventFilter: any = "false";
    teamdata: any;
    originalTeamData: any
    editOrNew: string = 'new';
    errorMap: any;
    athleteListArr: Array<any> = [];
    coachListArr: any = [];
    allArrList: any;
    selected = [];
    locations: any = [];
    addLocFilter: any = localStorage.getItem("locationName") !== "All Club" ? localStorage.getItem("locationName") : false;
    locFilter: any = {
        "key": "prefLocationId._id",
        "value": localStorage.getItem("locationName")
    };
    selectedLocation: any = this.addLocFilter;
    eventTypes: any;
    types: any;
    @ViewChild('allergyExport') exportAllergyModel: ExportFile
    @ViewChild("typeChangeConfirm") typeChangeConfirmModel: ConfirmBackModel;

    teamTypeIdBackup: any;
    confirmedTeamTypeChange: boolean = false;
    seasonData: Array<any> = []
    minValue: number
    maxValue: number;
    filterForAddingEvents: any;
    @Input() atheleteSeason: any;
    // @Input() staffSeason:any;
    teamdataCopy: any;
    isDataChanged: boolean;
    valueChange: boolean;
    endedSeason: boolean = false;
    flag: boolean = false;
    flag1: boolean;
    selectedSeasonId: string;
    selectedSeason
    emittedSelectedCoach: any = [];
    emittedSelectedAthlete: any = [];
    constructor(private CalenderService: CalenderService, public ErrorshowService: ErrorshowService, private SettingService: SettingService, private TeamService: TeamService, public toastr: ToastsManager, private router: Router, private route: ActivatedRoute, public snackBar: MdSnackBar, private location: Location) {

    }
    ngOnInit() {
        this.selectedSeasonId = localStorage.getItem('selectedSeasonId')
        //console.log("this.selectedSeasonId", this.selectedSeasonId);

        this.errorMap = new MapService();
        $('.mat-list-item').removeClass('open');  // remoce active class
        $('.Teams_state').addClass('open');

        this.route.params.subscribe(params =>
            this.param = params);
        //console.log('test console', this.param);


        if (localStorage.getItem("teamDetails") !== null) {
            this.teamdata = JSON.parse(localStorage.getItem('teamDetails'))
            this.athleteListArr = this.teamdata.athleteListArr
            this.coachListArr = this.teamdata.coachListArr
            localStorage.removeItem('teamDetails')
        }
        else {
            this.teamdata = {
                name: '',
                location: '',
                maxAthelte: '',
                maxCoach: '',
                minAthleteAge: 0,
                maxAthleteAge: 0,
                isStaffOnly: false,
                typeId: '',
                season: ''
            };
        }
        this.minValue = this.teamdata.minAthleteAge;
        this.maxValue = this.teamdata.maxAthleteAge;
        //console.log("Team id ", this.param.teamlId);

        if (this.param.teamlId) {
            this.getTeamDetail(this.param.teamlId);
        }
        else {
            this.tabListArr = ['Athletes', 'Coaches', 'Events'];
        }

        this.filterQuery = {
            "index": 0,
            "limit": 5,
            "filters": []
        };

        this.metaJsonfile = [
            'assets/data/newTeam/athlete.json',
            'assets/data/newTeam/coach.json',
            'assets/data/event/eventList.json'
        ];

        this.allArrList = ['athleteListArr', 'coachListArr'];

        this.metaColumnList = [
            {
                mycolumn: [
                    {
                        label: '#',
                        key: 'setindex',
                        dynamicClass: 'width120px'
                    },
                    // {
                    //     label: 'ID',
                    //     key: '_id',
                    //     width: 40
                    // },
                    {
                        label: 'Name',
                        key: 'firstName',
                        prop: 'firstName',
                        sortable: true

                    },
                    {
                        label: 'Age',
                        key: 'age'
                    },
                    {
                        label: 'Action',
                        key: 'deleteAction',
                        width: 30
                    },
                ]
            },
            {
                mycolumn: [
                    {
                        label: '#',
                        key: 'setindex',
                        dynamicClass: 'width120px'
                    },
                    // {
                    //     label: 'ID',
                    //     key: '_id',
                    //     width: 30
                    // },
                    {
                        label: 'Name',
                        key: 'firstName',
                        sortable: true
                    },
                    {
                        label: 'Age',
                        key: 'age'
                    },
                    {
                        label: 'Action',
                        key: 'deleteAction',
                        width: 30
                    },
                ]
            },
            {
                mycolumn: [
                    {
                        label: '#',
                        key: 'setindex',
                        width: 5,
                        dynamicClass: 'width60px'
                    },
                    // {
                    //     label: 'ID',
                    //     key:'_id',
                    //     width : 30
                    // },
                    // {
                    //     label: 'Date',
                    //     key: 'date'
                    // },
                    {
                        label: 'Event Name',
                        key: 'tittle',
                        width: 200
                    },
                    {
                        label: 'From',
                        key: 'from'
                    },
                    {
                        label: 'To',
                        key: 'to'
                    },
                    {
                        label: 'Time',
                        key: 'time'
                    },
                    {
                        label: 'Type',
                        key: 'type'
                    }
                ]
            },
            {
                mycolumn: [
                    {
                        key: "checkbox",
                        width: 30,
                        dynamicClass: 'width60px'
                    },
                    {
                        label: '#',
                        key: 'setindex',
                        width: 30,
                        dynamicClass: 'width60px'
                    },
                    // {
                    //     label: 'ID',
                    //     key: 'id',
                    //     width: 40
                    // },
                    {
                        label: 'Name',
                        key: 'firstName'
                    },
                    {
                        label: 'Emergency contact',
                        key: 'emgContact'
                    },
                    {
                        label: 'Allergy / Condition Summary ',
                        key: 'allergySummary'
                    },
                    {
                        label: 'Past Injuries Summary ',
                        key: 'injurySummary'
                    }
                ]
            }
        ];

        this.athleteDetailTabChange();
        this.locationList();
        this.getEventTypes();
        if (!this.param.teamlId) {
            this.getSeasonsList();
        }

        this.logAmplitudeEvent('ADMIN_NEW_TEAM');

    }

    //log amplitude event 
    logAmplitudeEvent(eventName): void {
        let amplitudeData = {
            eventName: eventName,
            eventProperties: {}
        }
        this.ErrorshowService.logAmplitudeEvent(amplitudeData);
    };

    getEventTypes() {
        this.SettingService.getCalenderSetting().subscribe(
            data => {
                //console.log('calender list category', data.result);
                this.eventTypes = data.result;
                this.types = this.eventTypes.filter((eventType) => eventType.name == 'Team')[0].subCategories
            },
            err => {
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
            }
        )
    }



    fetch(cb) {
        if (this.selectedTabIndx == 2) {
            var req = {
                filters: {
                    type: "VALUE",
                    valueFilters: [
                        {
                            key: "teams._id",
                            value: this.param.teamlId
                        },
                        {
                            key: "isActive",
                            value: true
                        }
                    ]
                }
            }
            if (this.selectedEventFilter != "false") {
                let filter = {
                    key: "type.name",
                    value: this.selectedEventFilter
                };
                req.filters.valueFilters.push(filter);
            }
            this.drawAgain = false
            this.CalenderService.getCalenderList(req).subscribe(res => {
                //console.log('err', res);
                var data = _.isArray(res.result) ? res.result : res.result.data;
                cb(data)
                this.drawAgain = true

            }, err => {
                //console.log('err', err);
                cb([])
            })
        }
        else if (this.selectedTabIndx == 3) {
            let reqObj = {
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
                    "valueFilters": []
                }
            };

            this.drawAgain = false
            this.SettingService.getAllergiesList(reqObj).subscribe(
                res => {
                    if (res && res.result && res.result.data) {
                        cb(res.result.data)
                        this.drawAgain = true

                    }
                    else {
                        cb([])
                        this.drawAgain = true

                    }
                },

                err => {
                    //console.log(err)
                    cb([])
                    this.drawAgain = true

                })


        }
        else {
            cb(this[this.allArrList[this.selectedTabIndx]])
        }
    };
   
    // checkForDataChange() {
    //     this.isDataChanged = !_.isEqual(this.teamdata, this.teamdataCopy)
    // }
    checkForDataChange() {
        // if (!_.isEqual(this.teamdata, this.teamdataCopy)) {
        //     this.valueChange = true;
        // }
        return _.isEqual(this.teamdata, this.teamdataCopy)
    }
    getTeamDetail(id) {
        this.editLoader = true
        this.TeamService.getTeamDetail(id).subscribe(
            async data => {
                this.editOrNew = 'edit';
                this.originalTeamData = data.result
                this.teamdata.name = data.result.name;
                this.teamdata.maxAthelte = data.result.maxAthlets;
                this.teamdata.minAthleteAge = data.result.minAthleteAge;
                this.teamdata.maxAthleteAge = data.result.maxAthleteAge
                this.teamdata.maxCoach = data.result.maxCoaches;
                this.teamdata.location = data.result.location[0]._id;
                this.teamdata.isStaffOnly = data.result.isStaffOnly;
                this.teamdata.season = data.result.season;

                this.filterForAddingEvents = {

                    "pagination": {
                        "page": 0,
                        "limit": 0
                    },
                    "filters": {
                        "type": "BOTH",
                        "valueFilters": [
                            {
                                "key": "isStaffOnly",
                                "value": this.teamdata.isStaffOnly
                            },
                            {
                                "key": "isActive",
                                "value": true
                            },
                            {
                                "key": "season",
                                "value": this.teamdata.season
                            },

                        ],
                        "rangeFilter": []
                    }
                };
                if (this.atheleteSeason) {
                    this.filterForAddingEvents.filters.valueFilters.push({
                        "key": "season",
                        "value": this.atheleteSeason
                    })
                }
                // if(this.staffSeason){
                //     this.filterForAddingEvents.filters.valueFilters.push({
                //         "key": "season",
                //         "value":  this.staffSeason
                //     })
                // }
                if (!_.isEmpty(data.result.typeId)) {
                    this.teamdata.typeId = data.result.typeId[0]._id
                    this.teamTypeIdBackup = this.teamdata.typeId
                }
                else {
                    this.teamdata.typeId = ''
                    this.teamTypeIdBackup = ''
                };
                await this.getSeasonsList();
                
                this.athleteListArr = data.result.athlets.map((athlete) => { athlete['age'] = moment(this.selectedSeason.endDate).endOf('year').diff(moment(athlete.dob), 'years', false); return athlete; });
                this.coachListArr = data.result.coaches.map((coach) => { coach['age'] = moment(this.selectedSeason.endDate).endOf('year').diff(moment(coach.dob), 'years', false); return coach; });
                //console.log('this.teamdata', this.teamdata);
                this.editLoader = false
                if (data.result.isStaffOnly) {
                    this.configureStaffOnly()
                }
                this.athleteDetailTabChange()

                if (localStorage.getItem('teamSeletedTab')) {
                    this.selectedTabIndx = +localStorage.getItem('teamSeletedTab')
                    this.athleteDetailTabChange()
                    localStorage.removeItem('teamSeletedTab')
                }


                this.teamdataCopy = JSON.parse(JSON.stringify(this.teamdata))
            },
            err => {
                this.editLoader = false
                // let showerror = JSON.parse(err._body);
                // this.ErrorshowService.Showerror(showerror); 
            }
        )

    }

    copyEmailId() {
        this.configureClipboard()
    }

    onRowLimitChange(value) {
        //console.log("Limit changed")
        this.currentRowLimit = +value
        this.athleteDetailTabChange()
    }

    configureClipboard() {
        var clipboard = new ClipboardJS('.btn-copy-email', {
            text: (trigger) => {
                var users = this.originalTeamData.athlets.concat(this.originalTeamData.coaches)

                return users.filter((user) => {
                    return user.email || user.parents.length > 0
                }).map((user) => {
                    var parentsEmail = user.parents.map((parent) => { return parent.email })
                    if (user.email) {
                        parentsEmail.push(user.email)
                        return parentsEmail.filter(onlyUnique).join(", ")
                    }
                    else {
                        return parentsEmail.filter(onlyUnique).join(", ")
                    }
                }).filter(onlyUnique).join(", ").split(", ").filter(onlyUnique).join(", ")
            }
        });

        function onlyUnique(value, index, self) {
            return self.indexOf(value) === index;
        }

        clipboard.on('success', (e) => {
            console.info('Action:', e.action);
            console.info('Text:', e.text);
            console.info('Trigger:', e.trigger);
            this.snackBar.open('Team Email IDs copied to clipboard', '', {
                duration: 3000,
                extraClasses: ['blue-snackbar']
            });
            e.clearSelection();
            clipboard.destroy()
        });

        clipboard.on('error', (e) => {
            console.error('Action:', e.action);
            console.error('Trigger:', e.trigger);
            clipboard.destroy()
        });
    }


    resetTeamType() {
        this.teamdata.typeId = this.teamTypeIdBackup;
    }

    confirmTeamTypeChange() {
        this.confirmedTeamTypeChange = true;
        this.updateTeam()
    }


    updateTeam() {

        if (this.teamdata.typeId != this.teamTypeIdBackup && !this.confirmedTeamTypeChange) {
            this.typeChangeConfirmModel.additionalInfo = ["If you change the type it may affect which team events this team is added to."]
            this.typeChangeConfirmModel.valueShowData = 7
            this.typeChangeConfirmModel.openExportModel()
            return
        }

        if (this.validation_saveTeam(0)) {
            this.editLoader = true;
            let dataObj = {
                "teamId": this.param.teamlId,
                "name": this.teamdata.name,
                "locationId": this.teamdata.location,
                "maxAthlet": this.teamdata.maxAthelte,
                "maxCoach": this.teamdata.maxCoach,
                "minAthleteAge": this.teamdata.minAthleteAge,
                "maxAthleteAge": this.teamdata.maxAthleteAge,
                "typeId": this.teamdata.typeId,
                "season": this.teamdata.season
            }
            this.TeamService.updateDetail(dataObj).subscribe(
                data => {
                    this.editLoader = false;
                    this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: "Successfully updated the Team Details" });
                    this.getTeamDetail(this.param.teamlId)
                    this.confirmedTeamTypeChange = false;
                    this.TeamService.refreshTeamList();

                },
                err => {
                    this.editLoader = false;
                    this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                }
            )
        }
    }
    athleteDetailTabChange() {
        //console.log(this.selectedTabIndx);
        //console.log(this.allArrList[this.selectedTabIndx]);
        //console.log(this[this.allArrList[this.selectedTabIndx]]);

        var init = {
            offset: 0
        };
        this.filterQuery = {
            "index": 0,
            "limit": 5,
            "filters": []
        };
        this.getColumnList();
        this.getMoreRecords(init)
    }

    getColumnList() {
        this.columnList = this.metaColumnList[this.selectedTabIndx]['mycolumn'];
        //console.log('this.columnList', this.columnList);
    }

    getMoreRecords(event) {
        this.fetch((data) => {


            if (this.selectedTabIndx == 2) {
                this.rows = []
                for (var eventData of data) {
                    if (eventData) {
                        eventData['setindex'] = this.rows.length + 1;
                        if (eventData.type) {
                            eventData.type = eventData.type[0] ? eventData.type[0].name : '';
                        }
                        if (eventData.dates) {
                            eventData.date = eventData.dates[0] ? eventData.dates[0].from + " - " + eventData.dates[0].to : '';
                        }
                        if (eventData.teams) {
                            eventData.team = eventData.teams[0] ? eventData.teams[0].name : '';
                        }
                        if (eventData.dates) {
                            eventData.from = eventData.dates[0] ? eventData.dates[0].from : '';
                        }
                        if (eventData.dates) {
                            eventData.to = eventData.dates[0] ? eventData.dates[0].to : '';
                        }
                        if (eventData.timeFrom && eventData.timeTo) {
                            eventData.time = eventData.timeFrom + " - " + eventData.timeTo;
                        }
                        this.rows.push(eventData);
                    }

                }
            }
            else if (this.selectedTabIndx == 3) {
                this.rows = []
                for (var allergyData of data) {
                    if (allergyData) {
                        let athlete = allergyData.athleteId[0]

                        if (this.athleteListArr.map(athlete => {
                            return athlete._id
                        }).includes(athlete._id)) {
                            allergyData['setindex'] = this.rows.length + 1;
                            allergyData['firstName'] = athlete.firstName
                            allergyData['lastName'] = athlete.lastName
                            allergyData['dob'] = athlete.dob
                            allergyData['prefLocationId'] = athlete.prefLocationId
                            if (Array.isArray(athlete.emergencyContact) && athlete.emergencyContact.length > 0) {
                                allergyData['emgContact'] = athlete.emergencyContact[0].phone
                                allergyData['emgContactName'] = athlete.emergencyContact[0].name
                                allergyData['emgMail'] = athlete.emergencyContact[0].email
                            }
                            if (allergyData.details) {
                                allergyData['allergySummary'] = allergyData.details.illness ? allergyData.details.illness.summery : ""
                                allergyData['injurySummary'] = allergyData.details.injury ? allergyData.details.injury.summery : ""
                                allergyData['allergyasc'] = allergyData.details.illness ? allergyData.details.illness.asc : ""
                                allergyData['injuryasc'] = allergyData.details.injury ? allergyData.details.injury.asc : ""
                            }
                            this.rows.push(allergyData);
                        }

                    }

                }
            }
            else {
                var i = 1;
                this.rows = [];
                for (let obj of data) {
                    obj['setindex'] = i;
                    this.rows.push(obj);
                    i++;
                }
            }
            //console.log('this.rows', this.rows);

            this[this.allArrList[this.selectedTabIndx]] = JSON.parse(JSON.stringify(this.rows));
        });
    }

    async exportAllergyList() {
        this.selected.forEach(async (allergyData) => {
            let user = allergyData.athleteId[0]
            allergyData['prefTeamIds'] = await this.getTeamsOfUser(user._id)
        });
        this.exportAllergyModel.selectedRecords = this.selected
        this.exportAllergyModel.openExportModel()
    }

    getTeamsOfUser(userID) {
        let filter = {
            sort: [
                "+name"
            ],
            filters: {
                type: "VALUE",
                valueFilters: [{
                    key: "athlets._id",
                    value: userID
                }]
            }
        };
        return new Promise((resolve, reject) => {
            try {
                this.TeamService.getTeamList(filter).subscribe(
                    data => {
                        if (data.result.data && data.result.data.length > 0) {
                            resolve(data.result.data)
                        }
                        else {
                            resolve([])
                        }
                    },
                    err => {
                        resolve([])
                    }
                )
            }
            catch (e) {
                resolve([])
            }
        });

    }

    viewDetail(obj) {

        this.teamdata['athleteListArr'] = this.athleteListArr
        this.teamdata['coachListArr'] = this.coachListArr
        localStorage.setItem('teamDetails', JSON.stringify(this.teamdata))
        var url = ""

        if (this.selectedTabIndx == 0) {
            url = '/atheleteDetail/' + obj._id + '/approved'
        }
        else if (this.selectedTabIndx == 1) {
            url = '/staffDetail/' + obj._id + '/approved'
        }
        else if (this.selectedTabIndx == 3) {
            url = '/allergyReport/athlete/' + obj._id
        }

        if (url != "") {
            localStorage.setItem('teamSeletedTab', this.selectedTabIndx.toString())
            this.router.navigate([url]);
        }
    }


    deleteAction_list(res, i) {
        console.log('test', res, i, this.rows[res - 1]);
        var obj = this.rows[res - 1]
        console.log(obj);
        if (this.selectedTabIndx == 1) {
            let idx = this.emittedSelectedCoach.findIndex(ath => obj._id == ath._id);
            this.emittedSelectedCoach.splice(idx, 1);
            console.log("delete coach", this.emittedSelectedCoach);
        }
        else if (this.selectedTabIndx == 0) {
            let idx = this.emittedSelectedAthlete.findIndex(ath => obj._id == ath._id);
            this.emittedSelectedAthlete.splice(idx, 1);
            console.log("delete ath", this.emittedSelectedAthlete);
        }

        if (this.selectedTabIndx == 0 && this.param.teamlId) {
            this.deleteAthleteFromTeam([this.rows[res - 1]], this.param.teamlId)
        } else if (this.selectedTabIndx == 1 && this.param.teamlId) {
            this.deleteStaffFromTeam([this.rows[res - 1]], this.param.teamlId)
        }
        var afterDelete = JSON.parse(JSON.stringify(this.rows));
        afterDelete.splice(res - 1, 1);
        this.rows = [];
        for (let i = 0; i < afterDelete.length; i++) {
            afterDelete[i]['setindex'] = i + 1;
            this.rows.push(afterDelete[i]);
        }
        this[this.allArrList[this.selectedTabIndx]] = JSON.parse(JSON.stringify(this.rows));
        //console.log('  this.rows', this.rows)
    }

    deleteTeam(res) {
        this.snackBar.open(MESSAGES.msg["delete_success"], '', {
            duration: 1500,
            extraClasses: ['blue-snackbar']
        });

        setTimeout(() => {
            this.router.navigate(['Teams']);
        }, 1500)
    }

    locationList() {
        this.SettingService.getLocationList().subscribe(
            data => {
                data.result = data.result.filter((location => location.isActive))
                this.locationListArr = data.result;
                //console.log("this.param.teamlId>>>>>>>>>>>>>>>>>", !this.param.teamlId)
                //console.log("this.locationListArr", this.locationListArr.length)
                if (this.locationListArr.length == 0) {
                    this.errorMap.put("teamLocation", MESSAGES.msg["UpdateLocation"]);
                }
                else if (!this.param.teamlId) {
                    this.teamdata.location = data.result[0].id;
                }
            },
            err => {
                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            }
        )
    }

    addNewAthlete(res) {
        //console.log('addNewAthlete emiteddd', res, this.athleteListArr, this[this.allArrList[this.selectedTabIndx]]);
        console.log('added athlete emiteddd', res);
        this.emittedSelectedAthlete = res.selectedData

        this.addAction(res);
    }

    addNewCoach(res) {
        this.emittedSelectedCoach = res.selectedData;
        console.log('addNewCoach emiteddd', res, this.emittedSelectedCoach);

        this.addAction(res);
    }

    addAction(res) {
        if (this.param.teamlId) {
            this.compareData(res);
        }
        res = res.selectedData;
        this.rows = []
        for (let list of res) {
            list['setindex'] = this.rows.length + 1;
            this.rows.push(list);
        }
        //console.log('this.rows', this.rows);
        //console.log();
        this[this.allArrList[this.selectedTabIndx]] = this.rows;
        //console.log('addAction..', this[this.allArrList[this.selectedTabIndx]], this.athleteListArr)
    }

    compareData(data) {
        //console.log('data', data);

        let newData = data.selectedData;
        let oldData = data.alreadySelectedData
        //console.log('newData, oldData', newData, oldData);

        let removedData = [];
        let addedData = [];

        _.each(oldData, (eachOldData, idx) => {
            if (_.findIndex(newData, { _id: eachOldData['_id'] }) == -1) {
                removedData.push(eachOldData)
            }
            if (idx == oldData.length - 1 && removedData.length > 0) {
                if (this.selectedTabIndx == 0) {
                    this.deleteAthleteFromTeam(removedData, this.param.teamlId);
                } else if (this.selectedTabIndx == 1) {
                    this.deleteStaffFromTeam(removedData, this.param.teamlId);
                } else {
                    this.editLoader = false;
                }
            } else {
                this.editLoader = false;
            }
        });

        _.each(newData, (eachNewData, idx) => {
            if (_.findIndex(oldData, { _id: eachNewData['_id'] }) == -1) {
                addedData.push(eachNewData)
            }

            if (idx == newData.length - 1 && addedData.length > 0) {
                if (this.selectedTabIndx == 0) {
                    this.addAthleteToTeam(addedData, this.param.teamlId)
                } else if (this.selectedTabIndx == 1) {
                    this.addStaffToTeam(addedData, this.param.teamlId)
                } else {
                    this.editLoader = false;
                }
            } else {
                this.editLoader = false;
            }
        })

    }

    saveTeam() {
        //console.log('this.athleteListArr', this.athleteListArr, this.coachListArr);

        if (this.validation_saveTeam(0)) {
            this.editLoader = true;
            let dataObj = {
                "name": this.teamdata.name,
                "locationId": this.teamdata.location,
                "maxAthlet": this.teamdata.isStaffOnly ? 0 : +this.teamdata.maxAthelte,
                "maxCoach": +this.teamdata.maxCoach,
                "minAthleteAge": +this.teamdata.minAthleteAge,
                "maxAthleteAge": +this.teamdata.maxAthleteAge,
                "athlets": _.pluck(this.athleteListArr, '_id'),
                "coaches": _.pluck(this.coachListArr, '_id'),
                "isStaffOnly": this.teamdata.isStaffOnly,
                "typeId": this.teamdata.typeId,
                "season": this.teamdata.season
            }
            this.drawAgain = false;
            this.TeamService.SaveTeam(dataObj).subscribe(
                data => {
                    this.drawAgain = true;
                    //console.log('data', data);
                    if (data.statusCode == 201) {
                        this.editLoader = false;
                        this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: "Team successfully created." });
                        this.location.back();
                        this.TeamService.refreshTeamList();
                        this.teamdata = {
                            name: '',
                            location: '',
                            maxAthelte: '',
                            maxCoach: ''
                        };
                        this.athleteListArr.length = 0
                        this.coachListArr.length = 0;
                    }
                    this.editLoader = false;
                },
                err => {
                    this.drawAgain = true;
                    this.editLoader = false;
                    this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                }
            )
        }
    }

    //add athlete to selected teams
    addAthleteToTeam(selectedAthletes, teamId) {
        this.drawAgain = false
        let reqObj = {
            "teamId": teamId,
            "athletsIds": _.pluck(selectedAthletes, '_id')
        }
        this.TeamService.addAthleteToTeam(reqObj).subscribe(res => {
            this.drawAgain = true
            this.ErrorshowService.showRespMesg(res);
            this.getTeamDetail(this.param.teamlId);
        }, err => {
            //console.log('add err', err);
            this.drawAgain = true
            this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            this.getTeamDetail(this.param.teamlId);
        })
    }

    //delete athlete from  selected teams
    deleteAthleteFromTeam(removedAthletes, teamId) {
        this.drawAgain = false;
        //console.log('removedTeams', removedAthletes);
        let reqObj = {
            "teamId": teamId,
            "athletsIds": _.pluck(removedAthletes, '_id')
        }
        this.TeamService.deleteAthleteFromTeam(reqObj).subscribe(res => {
            //console.log('remove res', res);
            this.drawAgain = true;
            this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: "Successfully removed the athlete/s" });
            this.getTeamDetail(this.param.teamlId);
        }, err => {
            this.drawAgain = true;
            this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            this.getTeamDetail(this.param.teamlId);
        })
    }

    //add staff to selected teams
    addStaffToTeam(selectedStaff, teamId) {
        this.drawAgain = false;
        let reqObj = {
            "teamId": teamId,
            "coachesIds": _.pluck(selectedStaff, '_id')
        }
        this.TeamService.addStaffToTeam(reqObj).subscribe(res => {
            this.drawAgain = true
            this.ErrorshowService.showRespMesg(res);
            this.getTeamDetail(this.param.teamlId);
        }, err => {
            //console.log('add err', err);
            this.drawAgain = true
            this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            this.getTeamDetail(this.param.teamlId);
        })
    }

    //delete staff from  selected teams
    deleteStaffFromTeam(removedStaff, teamId) {
        this.drawAgain = false
        //console.log('removedTeams', removedStaff);
        let reqObj = {
            "teamId": teamId,
            "coachesIds": _.pluck(removedStaff, '_id')
        }
        this.TeamService.deleteStaffFromTeam(reqObj).subscribe(res => {
            //console.log('remove res', res);
            this.drawAgain = true
            this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: "Successfully removed the coach/es" });
            this.getTeamDetail(this.param.teamlId);
        }, err => {
            //console.log('remove err', err);
            this.drawAgain = true
            this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            this.getTeamDetail(this.param.teamlId);
        })
    }

    async addToEvents(res) {
        let filteredClass = res.selectedClasses.filter(class_ => this.rows.findIndex(row => row._id == class_._id) == -1);
        this.totalCount = this.rows.length;
        this.drawAgain = false;
        let requestObject = {
            "eventId": "",
            "teamIdsToAdd": [
            ],
            "teamIdsToRemove": [
            ]
        }
        var promises = [];
        for (const _class of filteredClass) {
            requestObject.eventId = _class._id;
            requestObject.teamIdsToAdd = [this.param.teamlId];
            requestObject.teamIdsToRemove = [];
            promises.push(this.updateEvents(requestObject));
        }
        for (const _class of res.removedClasses) {
            requestObject.eventId = _class._id;
            requestObject.teamIdsToAdd = [];
            requestObject.teamIdsToRemove = [this.param.teamlId];
            promises.push(this.updateEvents(requestObject));
        }
        await Promise.all(promises);
        var init = {
            offset: 0
        };
        setTimeout(() => {
            this.getMoreRecords(init)
        }, 2000);
        //console.log("Added to class(es)");
    }

    updateEvents(teamObj) {
        return new Promise((resolve, reject) => {
            try {
                this.CalenderService.updateTeam(teamObj).subscribe(
                    data => {
                        resolve();
                        //console.log("Teams updated");
                    }, error => {
                        resolve(JSON.parse(error._body));
                        this.editLoader = false;
                        this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                    }
                )
            }
            catch (e) {
                //console.log("Team update error " + e);
            }
        });
    }

    createNewEvent() {
        localStorage.setItem('TeamToAdd', JSON.stringify(this.originalTeamData))
        this.router.navigate(["/newEvent"]);
    }

    validateAgeForAthletes(): boolean {
        var validAthletes = true
        this.athleteListArr.forEach(athlete => {
            if (this.teamdata.minAthleteAge != '' && this.teamdata.minAthleteAge != 0 && this.teamdata.maxAthleteAge != '' && this.teamdata.maxAthleteAge != 0) {
                if (!(athlete.age <= this.teamdata.maxAthleteAge && athlete.age >= this.teamdata.minAthleteAge)) {
                    validAthletes = false
                }
            }
        });

        if (!validAthletes) {
            this.ErrorshowService.showRespMesg({ statusMessage: "There are some athlete(s) not satisfying the age criteria, Remove them or adjust the age limit accordingly" })
            return false
        }
        return true
    }

    validateCapacityForAthletes() {
        if (this.teamdata.maxAthelte != '' && this.athleteListArr && +this.teamdata.maxAthelte < this.athleteListArr.length) {
            this.errorMap.put("maxAthelte", MESSAGES.msg["maxAthleteError"].replace("{numberOfAthletes}", <string><any>this.athleteListArr.length));
        }
        else {
            this.errorMap.remove("maxAthelte")
        }
    }

    validateCapacityForCoaches() {
        if (this.teamdata.maxCoach != '' && this.coachListArr && +this.teamdata.maxCoach < this.coachListArr.length) {
            this.errorMap.put("maxCoach", MESSAGES.msg["maxCoachError"].replace("{numberOfCoaches}", this.coachListArr.length));
        }
        else {
            this.errorMap.remove("maxCoach")
        }
    }

    validation_saveTeam(vCode) {
        this.errorMap = new MapService();
        var regexp_empty = new RegExp(REGEX.replaceEmpty);
        var regexp_number = new RegExp(REGEX.number);
        this.teamdata.name = this.teamdata.name.replace(regexp_empty, '');
        this.teamdata.location = this.teamdata.location.replace(regexp_empty, '');

        if (!this.teamdata.name || this.teamdata.name == '') {
            this.errorMap.put("teamName", MESSAGES.msg["ERR5"]);
        }
        //age validation
        if (this.teamdata.isStaffOnly) {
            //console.log("into if")
            this.teamdata.maxAthleteAge = 2;
            this.teamdata.minAthleteAge = 1
        }
        else {
            if (+this.teamdata.maxAthleteAge < +this.teamdata.minAthleteAge) {
                this.errorMap.put("maxAge", MESSAGES.msg["ERR30"]);
                this.errorMap.put("minAge", MESSAGES.msg["ERR31"]);
            }
            if (+this.teamdata.maxAthleteAge === 0 && +this.teamdata.minAthleteAge === 0) {
                this.errorMap.put("maxAge", MESSAGES.msg["ERR32"]);
                this.errorMap.put("minAge", MESSAGES.msg["ERR32"]);
            }
            if (+this.teamdata.maxAthleteAge === 0) {
                this.errorMap.put("maxAge", MESSAGES.msg["ERR32"]);

            }
            if (+this.teamdata.minAthleteAge === 0) {
                this.errorMap.put("minAge", MESSAGES.msg["ERR32"]);

            }
        }

        // if (this.teamdata.minAthleteAge > this.teamdata.maxAthleteAge ) {
        //     this.errorMap.put("minAge", MESSAGES.msg["ERR31"]);
        // }

        //--fh

        if (!this.teamdata.location || this.teamdata.location == '') {
            this.errorMap.put("teamLocation", MESSAGES.msg["ERR9"]);
        }
        if ((!this.teamdata.maxAthelte || this.teamdata.maxAthelte == '' || !regexp_number.test(this.teamdata.maxAthelte)) && !this.teamdata.isStaffOnly) {
            this.errorMap.put("maxAthelte", MESSAGES.msg["ERR11"]);
        }
        else {
            if (!this.teamdata.isStaffOnly) {
                this.validateCapacityForAthletes()
            }
        }

        if (!this.teamdata.maxCoach || this.teamdata.maxCoach == '' || !regexp_number.test(this.teamdata.maxCoach)) {
            this.errorMap.put("maxCoach", MESSAGES.msg["ERR11"]);
        }
        else {
            this.validateCapacityForCoaches()
        }

        if (this.teamdata.minAthleteAge != "" && this.teamdata.minAthleteAge && !regexp_number.test(this.teamdata.minAthleteAge)) {
            this.errorMap.put("minAge", MESSAGES.msg["teamMinAgeInvalid"]);
        }

        if (this.teamdata.maxAthleteAge != "" && this.teamdata.maxAthleteAge && !regexp_number.test(this.teamdata.maxAthleteAge)) {
            this.errorMap.put("maxAge", MESSAGES.msg["teamMaxAgeInvalid"]);
        }

        if (!this.teamdata.season || this.teamdata.season == "") {
            this.errorMap.put("teamSeasonReq", MESSAGES.msg["teamSeasonReq"]);
        }
        
        let isAgeViolatingExistingAthletes = this.athleteListArr.some(athlete => {
            return athlete.age < this.teamdata.minAthleteAge || athlete.age > this.teamdata.maxAthleteAge
        })
        if (isAgeViolatingExistingAthletes) {
            this.ErrorshowService.showRespMesg({ statusMessage: "Cannot edit age range, as athlete/s in this team are incompatible with the suggested change." })
            return false
        }

        if (this.errorMap.isEmpty() && this.validateAgeForAthletes()) {
            return true;
        } else {
            return false;
        }
    }

    cancelFun() {
        this.router.navigate(['Teams']);
    }


    setDynamicClass(prm) {
        return prm;
    }

    onSelect({ selected }) {
        //console.log('Select Event', selected, this.selected);

        this.selected.splice(0, this.selected.length);
        this.selected.push(...selected);
    }

    onActivate(event) {
        //console.log('Activate Event', event);
    }

    configureStaffOnly() {
        if (this.teamdata.isStaffOnly) {
            this[this.allArrList[0]] = []
            this.tabListArr = ['Athletes', 'Staff', 'Events'];
            if (this.selectedTabIndx == 0) {
                this.selectedTabIndx = 1
                this.rows = this[this.allArrList[this.selectedTabIndx]]
            }
        }
        else {
            this.tabListArr = ['Athletes', 'Coaches', 'Events'];
        }
    }

    onFilterSelect(e): void {
        this.selectedEventFilter = e;
        var init = {
            offset: 0
        };
        this.getMoreRecords(init);
    }

    getSeasonsList() {
        return new Promise<void>((resolve, reject) => {

            let filters = {
                "pagination": {
                    "page": 0,
                    "index": 0,
                    "limit": 0
                },
                "filters": {
                    "type": "VALUE",
                    "valueFilters": []
                },
                "sort": [
                    "+startDate"
                ]
            }

            if (!this.param.teamlId) {
                filters.filters.valueFilters.push({
                    "key": "isEnded",
                    "value": false
                })
            }
            //hari
            this.SettingService.getSeasonDatesList(filters).subscribe(res => {
                if (res && res['result'] && res['result']['data']) {
                    this.seasonData = res['result']['data'];
                    //console.log("-------", this.seasonData);
                    //console.log("-------", this.teamdata.season);
                    // let teamTypeID = this.seasonData.filter((type) => {
                    //     return type.name === "Team"
                    // }).map((team)=> team.id)[0]
                    this.selectedSeason = this.seasonData.find(season => season._id == this.selectedSeasonId)
                    this.endedSeason = this.seasonData.filter((val) => val._id === this.teamdata.season).map((val) => val.isEnded)[0]
                    //console.log("this.endedSeason", this.endedSeason);
                    if (!this.param.teamlId && this.seasonData.length > 0) {
                        // this.teamdata.season = this.seasonData[0]._id
                        if (this.selectedSeasonId != "All Season") {
                            this.teamdata.season = this.selectedSeasonId
                        }
                        else {
                            this.teamdata.season = this.seasonData[0]._id
                        }
                        //
                    }
                    resolve()
                }
            }, err => {

                reject()
            });
        })
    }
    numberOnly(event): boolean {
        const charCode = (event.which) ? event.which : event.keyCode;
        if (charCode > 31 && (charCode < 48 || charCode > 57)) {
            return false;
        }
        return true;

    }
    sortCallback(sortInfo: { sorts: { dir: string, prop: string }[], column: {}, prevValue: string, newValue: string }) {
        //console.log("sortCallback", this.selectedTabIndx);
        if (this.selectedTabIndx == 0) {
            if (this.flag) {
                this.athleteListArr.sort(this.desc)
                this.flag = false
            }
            else {
                this.athleteListArr.sort(this.asc)
                this.flag = true
            }
            var i = 1;
            this.rows = [];
            for (let obj of this.athleteListArr) {
                obj['setindex'] = i;
                this.rows.push(obj);
                i++;
            }
        }
        else {
            if (this.flag1) {
                this.coachListArr.sort(this.desc)
                this.flag1 = false
            }
            else {
                this.coachListArr.sort(this.asc)
                this.flag1 = true
            }
            var i = 1;
            this.rows = [];
            for (let obj of this.coachListArr) {
                obj['setindex'] = i;
                this.rows.push(obj);
                i++;
            }
        }


    }
    asc(a, b) {
        const bandA = a.firstName.toUpperCase();
        const bandB = b.firstName.toUpperCase();

        let comparison = 0;
        if (bandA > bandB) {
            comparison = 1;
        } else if (bandA < bandB) {
            comparison = -1;
        }
        return comparison;
    }
    desc(a, b) {
        const bandA = a.firstName.toUpperCase();
        const bandB = b.firstName.toUpperCase();

        let comparison = 0;
        if (bandA < bandB) {
            comparison = 1;
        } else if (bandA > bandB) {
            comparison = -1;
        }
        return comparison;
    }


}