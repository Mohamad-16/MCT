import { Component, ElementRef, OnInit, ViewChild, Input } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { MapService } from '../services/errMapServices/errMapService';
import { MESSAGES } from "../services/messages/messages.services";
import { SharedDataService } from "../services/sharedDataService";

import { MdSnackBar } from '@angular/material';
import { JazzDialogComponent } from "../shared/export/exportDialogue";
import { TeamService } from '../services/team.service';
import { SettingService } from '../services/settingService';
import { Observable } from 'rxjs';
import { Http } from '@angular/http';
import { ErrorshowService } from '../services/error_show.service';
import { ToastsManager } from 'ng2-toastr';
import * as ClipboardJS from 'clipboard'
import 'rxjs/Rx';
import * as _ from 'underscore';
@Component({
    selector: 'team',
    templateUrl: './teams.html',
    styleUrls: ['./teams.scss']
})
export class TeamComponent {

    seasonData: Array<any> = [];
    seasonId: any;
    seasonName: string = "All Season";
    currentSeason: any;
    rows = [];
    columnList: any;
    count = 0;
    drawAgain: boolean = false;
    param: any;
    totalCount: number = 0;
    filterQuery: any;
    currentPage: number = 0;
    timeout: any;
    selected = [];
    rowsNumber: number = 0;
    offsetValue: number = 1;
    locations: any = [];
    offset = 0;
    curPage: number = 1;
    loading: boolean = false;
    intialEvent: any = {
        page: 1
    }
    page: any = {
        size: 0,
        totalElements: 0,
        totalPages: 0,
        pageNumber: 0
    }
    currentRowLimit = 10 // Default number of rows per page as per client's requirement
    addLocFilter: any = localStorage.getItem("locationName") !== "All Club" ? localStorage.getItem("locationName") : false;
    locFilter: any = {
        "key": "location._id",
        "value": localStorage.getItem("locationName")
    };

    @ViewChild('searchText') searchText: ElementRef;
    @ViewChild('myTable') myTable;
    selectedTeams1: any;
    endedSeason: any;
    constructor(private SettingService: SettingService, public toastr: ToastsManager, public ErrorshowService: ErrorshowService, private TeamService: TeamService, private router: Router, private route: ActivatedRoute, private sharedDataService: SharedDataService, public snackBar: MdSnackBar) {
        //this.fetch((data) => { this.rows = data; });
        this.page.pageNumber = 0;
        this.page.size = 10;

        //console.log(this.myTable, "table")
        this.newTeam();
        let data = [{ "Vehicle": "BMW", "Date": "30, Jul 2013 09:24 AM", "Location": "Hauz Khas, Enclave, New Delhi, Delhi, India", "Speed": 42 }, { "Vehicle": "Honda CBR", "Date": "30, Jul 2013 12:00 AM", "Location": "Military Road,  West Bengal 734013,  India", "Speed": 0 }, { "Vehicle": "Supra", "Date": "30, Jul 2013 07:53 AM", "Location": "Sec-45, St. Angel's School, Gurgaon, Haryana, India", "Speed": 58 }, { "Vehicle": "Land Cruiser", "Date": "30, Jul 2013 09:35 AM", "Location": "DLF Phase I, Marble Market, Gurgaon, Haryana, India", "Speed": 83 }, { "Vehicle": "Suzuki Swift", "Date": "30, Jul 2013 12:02 AM", "Location": "Behind Central Bank RO, Ram Krishna Rd by-lane, Siliguri, West Bengal, India", "Speed": 0 }, { "Vehicle": "Honda Civic", "Date": "30, Jul 2013 12:00 AM", "Location": "Behind Central Bank RO, Ram Krishna Rd by-lane, Siliguri, West Bengal, India", "Speed": 0 }, { "Vehicle": "Honda Accord", "Date": "30, Jul 2013 11:05 AM", "Location": "DLF Phase IV, Super Mart 1, Gurgaon, Haryana, India", "Speed": 71 }]
        this.logAmplitudeEvent('ADMIN_TEAMS_VISIT');
    }

    //log amplitude event 
    logAmplitudeEvent(eventName): void {
        let amplitudeData = {
            eventName: eventName,
            eventProperties: {}
        }
        this.ErrorshowService.logAmplitudeEvent(amplitudeData);
    };
    ngOnInit() {

        Observable.fromEvent(this.searchText.nativeElement, 'keyup')
            // get value
            .map((evt: any) => evt.target.value)
            // text length must be > 2 chars
            //.filter(res => res.length > 2)
            // emit after 1s of silence
            .debounceTime(1000)
            // emit only if data changes since the last emit       
            .distinctUntilChanged()
            // subscription
            .subscribe((text: string) => this.callSearchFunc(text));

        $('.mat-list-item').removeClass('open');  // remoce active class
        $('.Teams_state').addClass('open'); // add active class
        this.filterQuery = {
            "sort": [
                "+name"
            ],
            "filters": {
                "type": "VALUE",
                "valueFilters": []
            },
            "seachKey": "",

        };

        if (this.addLocFilter) {
            if (this.addLocFilter) {
                if (this.locFilter.value != 'All Club') {
                    //('add clueb')
                    this.filterQuery.filters.valueFilters.push(this.locFilter)
                }
            }
        }
        this.columnList = [

            {
                label: '#',
                key: 'setindex',
                width: 10,
                dynamicClass: 'width60px'
            },
            // {
            //     label: 'ID',
            //     key: '_id',
            //     width: 30
            // },
            {
                label: 'Team name',
                key: 'name',
                prop: 'name',

            },
            {
                label: 'Location',
                key: 'location',
                width: 100,
            },
            {
                label: 'Number of Athletes',
                key: 'athleteCount',
                width: 100,
                dynamicClass: 'text-center'
            },
            {
                label: 'Season Date',
                key: 'dateRange',
                width: 180
            },
            {
                label: 'Participants',
                key: 'isStaffOnly',
                width: 150
            },
            {
                key: 'deleteAction',
                width: 30
            },
        ];
        this.route.params.subscribe(params =>
            this.param = params);
        let selectedSeasonId = localStorage.getItem('selectedSeasonId')
        if (selectedSeasonId && selectedSeasonId != 'All Season') {
            this.filterQuery.filters.valueFilters = [{
                'key': 'season',
                'value': selectedSeasonId
            }]
        }
        if (this.addLocFilter) {
            if (this.addLocFilter) {
                if (this.locFilter.value != 'All Club') {
                    //('add clueb')
                    this.filterQuery.filters.valueFilters.push(this.locFilter)
                }
            }
        }
        if (this.addLocFilter) {
            this.filterQuery.filters.valueFilters.push(this.locFilter)
        }
        this.getSeasonsList();
    }
    callSearchFunc(text) {
        localStorage.removeItem('teamSearchKey')

        this.filterQuery.searchKey = text;
        localStorage.setItem('teamSearchKey', text)
        this.getInitialData(this.filterQuery);
    }

    changeSeason(seasonIdVal) {
        this.endedSeason = this.seasonData.filter((val) => val._id === seasonIdVal).map((val) => val.isEnded)[0]
        // if (seasonIdVal == "All Season") {
        //     this.endedSeason = true;
        //     //console.log("wew", this.endedSeason);
        // }
        localStorage.setItem('selectedSeasonId', seasonIdVal)
        if (seasonIdVal != 'All Season') {
            this.seasonId = seasonIdVal
            this.filterQuery.filters.valueFilters = [{
                'key': 'season',
                'value': seasonIdVal
            }]
        } else {
            this.filterQuery.filters.valueFilters = [];
        }
        if (this.addLocFilter) {
            this.filterQuery.filters.valueFilters.push(this.locFilter)
        }
        this.getInitialData(this.filterQuery);
    }

    getSeasonsList(): void {
        this.loading = true;
        const filters = {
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
        this.SettingService.getSeasonDatesList(filters).subscribe(res => {
            this.loading = false;
            if (res && res['result'] && res['result']['data']) {
                this.seasonData = res['result']['data'];
                let selectedSeasonId = localStorage.getItem('selectedSeasonId')
                this.currentSeason = this.seasonData.filter(val => val.isActive == true)
                let lcoalSeasonValue = localStorage.getItem('selectedSeasonId')
                if (!lcoalSeasonValue && this.currentSeason[0].isActive) {
                    this.seasonId = this.currentSeason[0]._id
                    this.seasonName = this.currentSeason[0]._id
                    this.filterQuery.filters.valueFilters = [{
                        'key': 'season',
                        'value': this.currentSeason[0]._id
                    }]
                }
                else if (selectedSeasonId != 'All Season') {
                    this.seasonId = selectedSeasonId
                    this.seasonName = selectedSeasonId
                    this.filterQuery.filters.valueFilters = [{
                        'key': 'season',
                        'value': selectedSeasonId
                    }]
                } else {
                    this.seasonId = 'All Season';
                    this.seasonName = 'All Season';
                }
                localStorage.setItem('selectedSeasonId', this.seasonId)
            }
            this.endedSeason = this.seasonData.filter((val) => val._id === this.seasonId).map((val) => val.isEnded)[0]
            // if (this.seasonId == "All Season") {
            //     this.endedSeason = true;
            //     //console.log("wew", this.endedSeason);
            // }
            this.getInitialData(this.filterQuery);
        }, err => {
            this.loading = false;
            let showerror = JSON.parse(err._body);
            this.ErrorshowService.Showerror(showerror);
        });
    }

    getInitialData(filters) {
        if (localStorage.getItem('teamSearchKey')) {
            filters.searchKey = localStorage.getItem('teamSearchKey')
            this.searchText.nativeElement.value = localStorage.getItem('teamSearchKey');
            // this.searchText.nativeElement.form.value = localStorage.getItem('searchKey');
        }
        this.loading = true;
        this.TeamService.getTeamList(filters).subscribe(
            data => {
                this.loading = false;
                if (data.result.data && data.result.data.length > 0) {
                    this.totalCount = data.result.data.length;

                    if (this.totalCount >= this.currentRowLimit) {
                        this.rowsNumber = this.currentRowLimit;
                    }
                    else {
                        this.rowsNumber = this.totalCount;
                    }

                    if (data.result.pageInfo[0].page == 0) {
                        var i = 1;
                    } else {
                        var i = data.result.pageInfo[0].page * this.currentRowLimit;
                        i = i + 1;
                    }

                    this.rows = [];
                    for (let obj of data.result.data) {
                        let teamSeason = this.seasonData.filter((season) => {
                            return season._id === obj.season
                        })[0]
                        obj['startDate'] = teamSeason.startDate
                        obj['endDate'] = teamSeason.endDate
                        obj['athleteCount'] = obj.athlets.length
                        obj['setindex'] = i;
                        if (obj.isStaffOnly) {
                            obj['isStaffOnly'] = " Staff Only";
                        } else {
                            obj['isStaffOnly'] = " Athlete and Staff";

                        }

                        //console.log("obj.isStaffOnly;", obj.isStaffOnly);

                        this.rows.push(obj);
                        i++;
                    }
                    this.myTable.onFooterPage({ page: 1 })
                    setTimeout(() => {
                        this.drawAgain = true;
                        this.onActivate({ page: 1, limit: this.currentRowLimit });
                        this.myTable.onFooterPage({ page: 1 })
                    }, 2000);
                }
                else if (_.isEmpty(data.result.data)) {
                    this.rows = [];
                    //console.log("dfd");

                }
            },
            err => {
                this.loading = false;


                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);

            }
        )
    }
    viewDetail(data) {
        this.router.navigate(['editTeam/' + data._id]);
        //console.log(data);
    }


    copyEmailId() {
        this.configureClipboard(this.selected)
    }

    configureClipboard(selectedTeams) {
        this.selectedTeams1 = selectedTeams
        var clipboard = new ClipboardJS('.btn-copy-email', {
            text: (trigger) => {
                var users = []

                selectedTeams.forEach(team => {
                    users = users.concat(team.athlets.concat(team.coaches))
                });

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

    exportTeams() {
        this.snackBar.open(MESSAGES.msg["export_teams"], '', {
            duration: 3000,
            extraClasses: ['blue-snackbar']
        });
    }


    onSelect({ selected }) {
        //console.log('Select Event', selected, this.selected);

        this.selected.splice(0, this.selected.length);
        this.selected.push(...selected);
    }
    // onActivate(event) {
    //     this.rowsNumber = 0;
    //     //console.log('Activate Event', event);
    //     //console.log(event);
    //     event.page = event.page + 1;
    //     //console.log(1, this.totalCount);
    //     if (event.page == 1 && this.totalCount >= 10) {
    //         this.rowsNumber = 10;
    //         //console.log(2);
    //     } else if (event.page == 1 && this.totalCount < 10) {
    //         //console.log(3)
    //         this.rowsNumber = this.totalCount;
    //     } else {
    //         //console.log(4);
    //         //console.log((this.totalCount - ((event.page - 1) * 10)));
    //         if ((this.totalCount - ((event.page - 1) * 10)) >= 10 || (this.totalCount - (event.page * 10)) >= 0) {
    //             this.rowsNumber = 10 * (Number(event.page))
    //         } else {
    //             this.rowsNumber = (10 * (Number(event.page) - 1)) + this.totalCount % 10;
    //         }

    //         //console.log(this.rowsNumber);
    //     }

    // }

    onRowLimitChange(value) {
        this.currentRowLimit = +value
        this.myTable.limit = this.currentRowLimit
        this.myTable.recalculate();

        this.onActivate({ page: 1 });
        this.myTable.limit = this.currentRowLimit
        this.myTable.recalculate();
        this.myTable.offset = 0;
        // this.getInitialData(this.filterQuery);
    }

    onActivate(event) {

        if (typeof event.page == 'number') {

            //console.log('Activate Event', event);
            this.rowsNumber = 0;
            if (event.page == 1 && this.totalCount >= this.currentRowLimit) {
                this.rowsNumber = this.currentRowLimit;
            } else if (event.page == 1 && this.totalCount < this.currentRowLimit) {
                this.rowsNumber = this.totalCount;
            } else {
                //console.log((this.totalCount - ((event.page - 1) * this.currentRowLimit)));
                if ((this.totalCount - ((event.page - 1) * this.currentRowLimit)) >= this.currentRowLimit || (this.totalCount - (event.page * this.currentRowLimit)) >= 0) {
                    this.rowsNumber = this.currentRowLimit * (Number(event.page))
                } else {
                    this.rowsNumber = (this.currentRowLimit * (Number(event.page) - 1)) + this.totalCount % this.currentRowLimit;
                }
            }

            //console.log(this.totalCount, this.rowsNumber, event);
            //console.log('this.totalCount', this.totalCount);
        }
    }

    onpageChange(event) {
        //console.log('onpageChange', event);
        this.curPage = event.page;
        //alert(this.curPage);
        let page = event.page - 1;
        this.filterQuery = {
            "searchKey": "",
            "sort": [
            ],
            "filters": {
                "type": "VALUE",
                "valueFilters": []
            },
            "pagination": {
                "page": page,
                "limit": this.currentRowLimit
            }
        };
        if (this.addLocFilter) {
            this.filterQuery.filters.valueFilters.push(this.locFilter)
        }
        this.getInitialData(this.filterQuery);
        //console.log(this.rowsNumber);
    }
    setDynamicClass(prm) {
        return prm;
    }
    newTeam() {
        ////console.log('Fired');
        //setTimeout(()=>{
        if (this.sharedDataService.get() == 1) {
            this.router.navigate(['newTeam']);
        }
        this.sharedDataService.set(0);
        // },0);
    }

    deleteTeam(res, i) {
        //console.log('test', res, i);
        var teamToDelete = this.rows[res - 1]
        //console.log(teamToDelete)
        this.loading = true;
        this.TeamService.deleteTeam(teamToDelete._id).subscribe(res => {
            this.loading = false;
            this.ErrorshowService.showRespMesg(res);
            this.getInitialData(this.filterQuery);
            this.TeamService.refreshTeamList();
        }, err => {
            //console.log('remove err', err);
            this.loading = false;
            this.ErrorshowService.showRespMesg({
                error: { message: "The team has associated Athlete(s) and Coach(es)", info: "" },
                info: "",
                message: "Team is associated with Coaches/Athlets",
                statusCode: 400
            });
        })
    }
    sortCallback(sortInfo: { sorts: { dir: string, prop: string }[], column: {}, prevValue: string, newValue: string }) {
        //console.log("sortInfo", sortInfo);
        if (!_.isEmpty(sortInfo.sorts) && !_.isEmpty(sortInfo.sorts[0].prop)) {

            let sortProperty = sortInfo.sorts[0].prop
            if (_.isEmpty(sortInfo.prevValue) && (sortProperty === 'name')) {
                sortInfo.sorts[0].dir = 'desc'
            }
            let sortDirection = sortInfo.sorts[0].dir === 'asc' ? '+' : '-'

            this.filterQuery["sort"] = [`${sortDirection}${sortProperty}`]
            // this.casualClassSort = [`${sortDirection}${sortProperty}`]
            // let page = {
            //     offset: this.filterQuery.pagination.page
            // };
            // this.myTable.onFooterPage({ page: this.filterQuery.pagination.page + 1 })
            this.getInitialData(this.filterQuery);


            //console.log("Sort Called", `${sortDirection}${sortProperty}`)
        }
    }
}
