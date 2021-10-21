import { Component, ChangeDetectorRef, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import * as $ from "jquery";
import * as moment from "moment";
import { Router } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { AmazingTimePickerService } from 'amazing-time-picker';
import { LocationRefreshService } from "../services/locationRefreshService";
import { MapService } from '../services/errMapServices/errMapService';
import { SharedDataService } from '../services/sharedDataService';
import * as _ from 'underscore';
import { IDropdownItem, IMultiselectConfig } from 'ng2-dropdown-multiselect';
import { AbsenceReqModel } from "../shared/dialouges/adsence_approvNreject/approvRejectDialouge";
import { CasualClassBookingModel } from "../shared/dialouges/casualClassBooking/casualClassBookingDialogue";
import { NewFamilyModel } from "../shared/newFamily/newFamilyDialouge";
import { SettingService } from '../services/settingService';
import { ErrorshowService } from '../services/error_show.service';
import { ToastsManager } from 'ng2-toastr';
import { TeamService } from '../services/team.service';
import { CalenderService } from '../services/calenderService';
import { Http } from '@angular/http'
import { Lightbox, LightboxConfig, IEvent, IAlbum } from 'angular2-lightbox';
import 'rxjs/Rx';
import { CustomEvent } from 'ngx-image-viewer/src/app/image-viewer/image-viewer-config.model';
import { DomSanitizer } from '@angular/platform-browser';
import { getImageUrl, getCDNUrl } from '../shared/utilities/utils'
interface city {
    name: string,
    city: string
}
@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.css', './dashboard.component.scss']
})
export class DashboardComponent implements OnDestroy {
    appChartisEmpty = false;
    ageChartisEmpty = false;
    appChartLoading = true;
    ageChartLoading = true;
    locationChartLoading = true;

    feedEmpty = false;
    pollEmpty = false;
    classList = [];
    classEventList = []
    teamEventList = []
    rows = [];
    feedLoader = false;
    pollLoader = false;
    errorMap: any;
    feedListDate: any = [];
    pollListDate: any = [];
    selectedTabIndx: number = 0;
    currentUrl: string = ''
    currentSession: string = '';
    currentDateTime: any;
    globalChartOptions: any = {
        responsive: true,
        legend: {
            display: false,
            position: 'bottom'
        }
    };
    frmdate: any;
    todate: any;
    subscription: Subscription;
    appUsersChartColors: any[] = [{
        backgroundColor: ['#7ee4d6', '#fcbbc1', '#a7adff']
    }];
    appUsersChartLabels: string[] = ["Athletes", "Coaches"];
    activNInactivChartLabels: string[] = ["Age 2-7", "Age 8-12", "Age 13-17", "Age 18+"];
    activNInactivChartColors: any[] = [{
        backgroundColor: ['#a7adff', '#66d2f1', '#f9da49', '#f9ab57']
    }];
    locationWiseChartLabels: string[] = ['Enrolled', 'Seats Left'];
    locationWiseChartColors: any[] = [{
        backgroundColor: ['#7ed367', '#a793f1']
    }];
    appUsersChartData: number[] = [];
    activNInactivChartData: number[] = [];
    locationWiseChartData: number[] = [];
    doughnutChartType = 'doughnut';
    location = '';
    doughnutOptions: any = Object.assign({
        elements: {
            arc: {
                borderWidth: 0
            }
        }
    }, this.globalChartOptions);

    // feed starts
    userComment: any = [];
    // feed ends
    tempFileKey: any = '';
    //dashboard
    data_dashboard: any = {
        userName: '',
        leaveReq: [],
        pendingApproval: [],
        pendingDualAccountApproval: [],
        events: [],
        deactiveReq: [],
        casualClassBookings: [],
        futureSeasonSignUp: []
    };
    loginUser: any;
    charactersWithDisabled: any = [
        { value: '0', label: 'Aech' },
        { value: '1', label: 'Art3mis', disabled: true },
        { value: '2', label: 'Daito' },
        { value: '3', label: 'Parzival' },
        { value: '4', label: 'Shoto', disabled: true }
    ];

    locationCount = '';
    staffCount = '';
    eventCount = '';
    teamCount = '';
    public locations: IDropdownItem[] = [];
    public options: any;
    public dropdownConfiguration: IMultiselectConfig;
    setValueDialogue: any;
    teamList: any;
    clubList: any;
    clubName = '';
    avgCountshow = 0;
    teamFeedshow: boolean = false;
    clubFeedShow: boolean = false;
    teampollshow: boolean = false;
    clubpollshow: boolean = false;
    clubImage: any;
    changeText: boolean = false;
    feedFilter = {
        "sort": ["-createdAt"],
        "filters": {
            "type": "VALUE",
            "valueFilters": [],

        },
        "pagination": {
            "page": 0,
            "limit": 15
        }
    }
    pollFilter = {
        "sort": ["-createdAt"],
        "filters": {
            "type": "VALUE",
            "valueFilters": [],
        },
        "pagination": {
            "page": 0,
            "limit": 0
        }
    }
    timeout: any;
    selectedFilterFeed: any;
    selectedFilterPoll: any;
    selectedLocation: any
    addLocFilter
    @ViewChild(AbsenceReqModel) absenceReqModel: AbsenceReqModel;
    @ViewChild(NewFamilyModel) newFamilyModel: NewFamilyModel;
    @ViewChild('emailRef') emailRef: ElementRef;
    @ViewChild(CasualClassBookingModel) casualClassBookingModel: CasualClassBookingModel;
    // @ViewChild(ImageViewerComponent) viewContainerRef: ImageViewerComponent;
    // @ViewChild(ImageViewerComponent) imgasefed: ImageViewerComponent;
    locationChartisEmpty: boolean;
    deactivateListLoading: boolean;
    casualClassBookingListLoading: boolean;
    staffLeaveListLoading: boolean;
    pendingApprovalListLoading: boolean;
    upcomingEventListLoading: boolean;
    dualAccountApprovalListLoading: boolean;
    progressText: string = "";
    showProgressText: boolean = false;
    seasonId;
    seasonName;
    seasonData;
    currentSeason;
    imgArray: any = [];
    imageIndex: any;
    dynamicIframeHeight: string;
    loadMetaData: boolean = false;
    showSeasonFilter: boolean = false;
    futureSeasonSignUpLoader: boolean;
    selectedDate = new Date();
    pageNumber: any = 0;
    feedCount: any;
    selectedSeasonStartDate = new Date();
    selectedSeasonEndDate = new Date();
    pollCount: any;
    locationArray: any = [];
    multiLocation = "";
    uniqueAthletes = 0;
    getImageUrl = getImageUrl
    getCDNUrl = getCDNUrl

    constructor(private _lighboxConfig: LightboxConfig, private _lightbox: Lightbox,
        private atp: AmazingTimePickerService, public CalenderService: CalenderService,
        public TeamService: TeamService, public toastr: ToastsManager,
        public ErrorshowService: ErrorshowService, private SettingService: SettingService,
        private sharedDataService: SharedDataService, private router: Router,
        private cd: ChangeDetectorRef, public locationRefreshService: LocationRefreshService,
        public domsanitizer: DomSanitizer,
        public http: Http) {
        this.imageIndex = 0
        this.getSeasonsList();

        /* modified Hareesh */

        /* modified Hareesh */
        this.options = {
            allSelected: false,
            showCheckAll: true,
            showUncheckAll: true,
            checkClasses: ['fa', 'fa-fw', 'fa-check'],
            uncheckClasses: ['fa', 'fa-fw', 'fa-times'],
            scrollingHeight: 250,
            maxInline: 1
        };

        this.subscription = this.locationRefreshService.getRefresh().subscribe(message => {
            //console.log("Refresh");
            this.getInitialData();
        })

        this.logAmplitudeEvent('ADMIN_DASHBOARD_VISIT')
    }
    ngOnDestroy() {
        this.subscription.unsubscribe()
    }
    open() {
        const amazingTimePicker = this.atp.open();
        amazingTimePicker.afterClose().subscribe(time => {
            //console.log(time);

        });
    }

    //log amplitude event 
    logAmplitudeEvent(eventName): void {
        let amplitudeData = {
            eventName: eventName,
            eventProperties: {}
        }
        this.ErrorshowService.logAmplitudeEvent(amplitudeData);
    };
    onChange($event) {
        this.locationArray = [];
        console.log('event check', $event);
        let calReq = {
            "filters": {
                "type": "VALUE",
                "valueFilters": [
                    {
                        "key": "type.name",
                        "value": "Class"
                    },
                    {
                        "key": "type.name",
                        "value": "Team"
                    },
                    {
                        "key": "isActive",
                        "value": true
                    }
                ]
            }
        }
        let obj = {
            "key": "season",
            "value": this.seasonId
        }
        if (!_.isEmpty(this.seasonId) && this.seasonId != 'All Season') {
            calReq.filters['valueFilters'].push(obj);
        }
        $event.forEach(obj => {
            if (obj.selected) {
                let changeObj =
                {
                    "key": "locations._id",
                    "value": obj.id
                }
                this.location = obj.id;
                this.locationArray.push(obj.id)
                calReq.filters.valueFilters.push(changeObj);
            }
        });
        this.getOverAllStatistics1();
        this.getAthletesAvg1(this.locationArray);
        this.CalenderService.getCalenderList(calReq).subscribe(data => {
            this.classList = [];
            this.classEventList = []
            this.teamEventList = []
            data.result.forEach((element, idx) => {
                let Obj = {
                    "_id": element._id,
                    "tittle": element.tittle,
                    "type": element.type[0].name
                }
                // if (idx == 0) {
                //     this.changeClass(Obj._id)
                // }
                this.classList.push(Obj);
                if (Obj.type == 'Class') {
                    this.classEventList.push(Obj)
                }
                else if (Obj.type == 'Team') {
                    this.teamEventList.push(Obj)
                }
            });
            this.classEventList.sort(compareClass)
            this.teamEventList.sort(compareClass)
            if (this.classEventList.length > 0) {
                this.changeClass(this.classEventList[0]._id)
            }
            else if (this.teamEventList.length > 0) {
                this.changeClass(this.teamEventList[0]._id)
            }

            if (this.classList.length == 0) {
                this.locationChartisEmpty = true;
                this.locationChartLoading = false;
            }
            // this.changeClass()
        }, err => {
            let showerror = JSON.parse(err._body);
            this.ErrorshowService.Showerror(showerror);
        })
        //console.log('this.locations', this.locations);

        function compareClass(a, b) {
            if (a.tittle < b.tittle) {
                return -1;
            }
            if (a.tittle > b.tittle) {
                return 1;
            }
            return 0;
        }
    }

    getAthletesAvg1(locationArray) {
        let reqObjsend = {
            location: [],
            isAllLocation: false
        }
        if (locationArray.length > 0) {
            locationArray.forEach(element => {
                reqObjsend['location'].push(element);
            });
        }
        this.SettingService.getAvgcount(reqObjsend).subscribe(
            data => {
                this.avgCountshow = data.result.avg;
            }, err => {

            }
        )
    }
    changeClass(eventId) {
        let reqobj = {
            "classId": eventId
        }
        this.locationChartLoading = true;
        this.locationChartisEmpty = false;
        this.SettingService.getLocationWiseChart(reqobj).subscribe(data => {
            // this.locationWiseChartData.push(data.result.enrolled);
            // this.locationWiseChartData.push(data.result.seatLeft);
            let dataVal = [];
            dataVal.push(data.result.enrolled ? data.result.enrolled : 0);
            dataVal.push(data.result.seatLeft ? data.result.seatLeft : 0);
            //console.log('this.locationWiseChartData', this.locationWiseChartData);

            this.locationWiseChartData = dataVal;
            this.locationChartLoading = false;
        }, err => {
            this.locationChartLoading = false;
            this.locationChartisEmpty = true;
            let showerror = JSON.parse(err._body);
            this.ErrorshowService.Showerror(showerror);
        });
    }

    viewImages(feed, index) {
        var albums: Array<IAlbum> = [];
        if (feed.photoIds) {
            feed.photoIds.forEach(pic => {
                const album = {
                    src: this.getImageUrl(pic),
                    thumb: '',
                    caption: ''
                };
                albums.push(album)
            });
        }

        this._lightbox.open(albums, index, { wrapAround: true, showImageNumberLabel: true });
    }

    viewImagesForComment(comment, index) {
        var albums: Array<IAlbum> = [];
        if (comment.photoIds) {
            comment.photoIds.forEach(pic => {
                const album = {
                    src: this.getImageUrl(pic),
                    thumb: '',
                    caption: ''
                };
                albums.push(album)
            });
        }

        this._lightbox.open(albums, index, { wrapAround: true, showImageNumberLabel: true });
    }

    getOverAllStatistics() {
        console.log("getOverAllStatistics", this.selectedLocation);

        let req: any = {}
        req = {
            // "isAllLocation": this.selectedLocation == "All Club" ? true : false,
            // "location": this.selectedLocation,
            "seasonId": this.seasonId,
            // "fromDate": moment(moment(this.frmdate).format('YYYY-MM-DD')).set('hour', 0).set('minute', 1).set('seconds', 0).utcOffset("+00:00", true),
            // "toDate": moment(moment(this.todate).format('YYYY-MM-DD')).set('hour', 24).set('minute', 0).set('seconds', 0).utcOffset("+00:00", true),
            // "date": moment(moment(this.selectedDate).format('YYYY-MM-DD')).utcOffset("+00:00", true)
            "date": moment(this.selectedDate).format('YYYY-MM-DD')
        }
        // if (this.selectedLocation != "All Club") {

        // }
        req.location = this.selectedLocation
        //console.log("req", req.date);
        // //console.log("req date", req.date.format('YYYY-MM-DD').utcOffset("+00:00", true));
        this.appChartLoading = true;
        this.ageChartLoading = true;
        this.SettingService.getOverAllStatistics(req).subscribe(
            data => {
                this.appUsersChartLabels = ["Athletes", "Coaches"];
                this.appUsersChartData = data.result.appuser_chart.count;
                // this.uniqueAthletes = data.result.appuser_chart.count[0]
                //console.log('appuse rcount', data.result.appuser_chart.count[0]);
                //console.log('check count', data.result.appuser_chart.count[0]);
                if (data.result.appuser_chart.count[0] == 0 && data.result.appuser_chart.count[1] == 0) {
                    this.appChartisEmpty = true;
                } else {
                    this.appChartisEmpty = false
                }
                this.appChartLoading = false;

                this.activNInactivChartLabels = ["Age 2-7", "Age 8-12", "Age 13-17", "Age 18+"];
                this.activNInactivChartData = data.result.agewiseChart.count;
                if (data.result.agewiseChart.count[0] == 0 && data.result.agewiseChart.count[1] == 0 && data.result.agewiseChart.count[2] == 0 && data.result.agewiseChart.count[3] == 0) {
                    this.ageChartisEmpty = true;
                    //console.log("this.ageChartisEmpty", this.ageChartisEmpty);

                } else {
                    this.ageChartisEmpty = false;
                }
                this.ageChartLoading = false;
                //console.log("this.ageChartLoading", this.ageChartLoading);
            },
            err => {
                this.appChartLoading = false;
                this.appChartisEmpty = true;
                this.ageChartLoading = false;
                this.ageChartisEmpty = true;
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
            }
        )



        // this.SettingService.getOverAllStatistics(req).subscribe(
        //     data => {
        //         this.activNInactivChartLabels = ["Age 2-7", "Age 8-12", "Age 13-17", "Age 18+"];
        //         this.activNInactivChartData = data.result.counts;
        //         if (data.result.counts[0] == 0 && data.result.counts[1] == 0 && data.result.counts[2] == 0 && data.result.counts[3] == 0) {
        //             this.ageChartisEmpty = true;
        //         } else {
        //             this.ageChartisEmpty = false;
        //         }
        //         this.ageChartLoading = false;
        //     },
        //     err => {
        //         this.ageChartLoading = false;
        //         this.ageChartisEmpty = true;
        //         let showerror = JSON.parse(err._body);
        //         this.ErrorshowService.Showerror(showerror);
        //     }
        // )
        this.selectedDate = new Date();
    }
    getOverAllStatistics1() {
        console.log("getOverAllStatistics 1", this.locationArray);
        this.multiLocation = ""
        let req: any = {}
        req = {

            "seasonId": this.seasonId,
            "date": moment(this.selectedDate).format('YYYY-MM-DD')
        }
        if (this.locationArray.length > 0) {
            var counter = 1
            this.locationArray.forEach(element => {
                if (counter != this.locationArray.length) {
                    this.multiLocation += element + ","

                }
                else {
                    this.multiLocation += element
                }
                counter++

            });
            req.location = this.multiLocation;
        } else {
            req.location = "All Club";
        }
        this.SettingService.getOverAllStatistics(req).subscribe(
            data => {
                this.uniqueAthletes = data.result.appuser_chart.count[0]
                console.log(this.uniqueAthletes);

            },
            err => {
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
            }
        )

        this.selectedDate = new Date();
    }
    async getInitialData() {
        this.addLocFilter = localStorage.getItem("locationName") !== "All Club" ? localStorage.getItem("locationName") : false;
        this.selectedLocation = localStorage.getItem('locationName') ? localStorage.getItem('locationName') : "All Club";
        this._lighboxConfig.disableScrolling = true
        this._lighboxConfig.centerVertically = true
        this._lighboxConfig.fadeDuration = 0.5;
        this._lighboxConfig.resizeDuration = 0.2
        this.clubName = localStorage.getItem('clubName');
        this.errorMap = new MapService();
        var oneMonthBefore = new Date();
        oneMonthBefore.setMonth(oneMonthBefore.getMonth() - 1);
        this.frmdate = oneMonthBefore
        this.todate = new Date();
        
        this.getOverAllStatistics();
        this.getOverAllStatistics1();
        this.getLocations()
        this.getDashcounts()
        this.getBookingList()
        this.getAbsenceRequestList()
        this.getFutureSeasonSignUp()
        this.getPendingAtheletList()
        this.getScopeChangeRequests()
        this.getDeactivationRequestAtheletList()
        this.getCalendarList()
    }
    getLocations() {
        this.locations = [];
        this.SettingService.getLocationList().subscribe(
            data => {
                this.locations = data.result.map(locationObj => ({
                    id: locationObj.id,
                    label: locationObj.name,
                    text: locationObj.name
                }));
            },
            err => {
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
            }
        )
    }
    getTeamList() {
        let teamFilter = {
            "sort": [
                "+name"
            ]
        };
        this.TeamService.getTeamList(teamFilter).subscribe(
            data => {
                this.teamList = data.result.data
            },
            err => {
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
            }
        )
    }
    getDashcounts() {
        let req = {
            "isAllLocation": this.selectedLocation == "All Club" ? true : false,
            "location": this.selectedLocation
        };
        this.SettingService.getDashCountList(req).subscribe(data => {
            this.locationCount = data.result.locationCount;
            this.staffCount = data.result.staffCount;
            this.eventCount = data.result.eventCount;
            this.teamCount = data.result.teamCount;
        }, err => {
            let showerror = JSON.parse(err._body);
            this.ErrorshowService.Showerror(showerror);
        });
    }
    getPendingAtheletList() {
        let pendinReq = {
            "sort": [
                "+firstName"
            ],
            "pagination": {
                "page": 0,
                "limit": 5,
                "index": 0
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": [
                    {
                        "key": "isRegisterd",
                        "value": false
                    },
                    {
                        "key": "isDeleted",
                        "value": false
                    },
                    {
                        "key": "isRejected",
                        "value": false
                    }
                ]
            }
        }
        let obj1 = {
            "key": "currentSeason",
            "value": this.seasonId
        }
        if (!_.isEmpty(this.seasonId) && this.seasonId != 'All Season') {
            pendinReq.filters['valueFilters'].push(obj1);
        }
        this.appendLocationFilter("prefLocationId._id", pendinReq.filters['valueFilters'])

        this.pendingApprovalListLoading = true;
        this.SettingService.getAtheletList(pendinReq).subscribe(
            data => {
                this.data_dashboard.pendingApproval = data.result.data;
                //console.log("this.data_dashboard.pendingApproval", this.data_dashboard.pendingApproval);

                this.pendingApprovalListLoading = false;
            },
            err => {
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
                this.pendingApprovalListLoading = false;
            }
        )
    }
    getScopeChangeRequests() {
        let dualAccountPendingRequest = {
            "sort": [
                "+firstName",
                "+createdAt"
            ],
            "pagination": {
                "page": 0,
                "limit": 5,
                "index": 0
            },
            "filters": {
                "type": "BOTH",
                "valueFilters": [
                    {
                        "key": "isApproved",
                        "value": false
                    },
                    {
                        "key": "isRejected",
                        "value": false
                    },
                    {
                        "key": "user.isActive",
                        "value": true
                    },
                    {
                        "key": "isRequestActive",
                        "value": true
                    }
                ],
                "rangeFilter": []
            }
        }
        let obj2 = {
            "key": "season",
            "value": this.seasonId
        }
        if (!_.isEmpty(this.seasonId) && this.seasonId != 'All Season') {
            dualAccountPendingRequest.filters['valueFilters'].push(obj2);
        }
        this.appendLocationFilter("prefLocationId._id", dualAccountPendingRequest.filters.valueFilters)
        this.dualAccountApprovalListLoading = true;
        this.SettingService.getScopeChangeRequests(dualAccountPendingRequest).subscribe(
            data => {
                this.data_dashboard.pendingDualAccountApproval = data.result.data;
                this.dualAccountApprovalListLoading = false;
            },
            err => {
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
                this.dualAccountApprovalListLoading = false;
            }
        )

    }
    getDeactivationRequestAtheletList() {
        let deactivationRequest = {
            "sort": ["+firstName", "-createdAt"],
            "pagination": {
                "page": 0,
                "limit": 5,
                "index": 0
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": [
                    {
                        "key": "isRegisterd",
                        "value": true
                    },
                    {
                        "key": "isDeleted",
                        "value": false
                    },
                    {
                        "key": "isDeactivetRequested",
                        "value": true
                    }
                ]
            }
        }
        let obj3 = {
            "key": "currentSeason",
            "value": this.seasonId
        }
        this.appendLocationFilter("prefLocationId._id", deactivationRequest.filters.valueFilters)

        if (!_.isEmpty(this.seasonId) && this.seasonId != 'All Season') {
            deactivationRequest.filters['valueFilters'].push(obj3);
        }
        this.deactivateListLoading = true
        this.SettingService.getAtheletList(deactivationRequest).subscribe(
            data => {
                this.data_dashboard.deactiveReq = data.result.data;
                this.deactivateListLoading = false
            },
            err => {
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
                this.deactivateListLoading = false
            }
        )
    }
    getCalendarList() {
        let reqObj = {
            "sort": [
                "+firstName"
            ],
            "filters": {
                "type": "BOTH",
                "rangeFilter": [],
                "valueFilters": [
                    {
                        "key": "isActive",
                        "value": true
                    },
                    {
                        "key": "type.name",
                        "value": "Class"
                    },
                    {
                        "key": "type.name",
                        "value": "Team"
                    }
                ]
            },
        }
        let obj = {
            "key": "season",
            "value": this.seasonId
        }
        if (!_.isEmpty(this.seasonId) && this.seasonId != 'All Season') {
            reqObj.filters['valueFilters'].push(obj);
        }
        this.appendLocationFilter("locations._id", reqObj.filters.valueFilters)

        this.upcomingEventListLoading = true;
        this.CalenderService.getCalenderList(reqObj).subscribe(
            data => {
                this.data_dashboard.events = [];
                data['result'].forEach((element, item, array) => {
                    let obj = {
                        name: element.tittle,
                        address: element.venue.addr,
                        locations: element.locations.map((location) => { return location.name; }).join(" | "),
                        dates: element.dates.map((date) => { return moment(date.from).format("DD MMMM YYYY") + " - " + moment(date.to).format("DD MMMM YYYY") + " | " + element.timeFrom + " - " + element.timeTo }),
                        teams: element.teams.map((team) => { return team.name }),
                        data: element
                    }
                    this.data_dashboard.events.push(obj);
                });
                //this.data_dashboard.events.splice(5);
                this.upcomingEventListLoading = false;
            },
            err => {
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
                this.upcomingEventListLoading = false;
            }
        )
    }

    getSeasonsList(): void {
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
            if (res && res['result'] && res['result']['data']) {
                this.seasonData = res['result']['data'];
                let selectedSeasonId = localStorage.getItem('selectedSeasonId')
                this.currentSeason = this.seasonData.filter(val => val.isActive == true)
                let lcoalSeasonValue = localStorage.getItem('selectedSeasonId')
                if (!lcoalSeasonValue && this.currentSeason[0] && this.currentSeason[0].isActive) {
                    this.seasonId = this.currentSeason[0]._id
                    this.seasonName = this.currentSeason[0]._id
                }
                else if (selectedSeasonId != 'All Season') {
                    this.seasonId = selectedSeasonId
                    this.seasonName = selectedSeasonId
                } else {
                    this.seasonId = 'All Season';
                    this.seasonName = 'All Season';
                }
                if (this.seasonData && this.seasonData.length == 0) {
                    this.seasonId = ''
                }
                localStorage.setItem('selectedSeasonId', this.seasonId)
                this.getInitialData();
            }
        }, err => {
            let showerror = JSON.parse(err._body);
            this.ErrorshowService.Showerror(showerror);
        });
    }



    changeSeason(seasonIdVal) {

        localStorage.setItem('selectedSeasonId', seasonIdVal)
        if (seasonIdVal != 'All Season') {
            this.seasonId = seasonIdVal
        } else {
            this.seasonId = '';
        }

        this.getInitialData();
    }

    getAbsenceRequestList() {
        let coachAbsenceRequest = {

            "sort": ["+firstName"],
            "pagination": {
                "page": 0,
                "limit": 5
            },
            "filters": {
                "type": "BOTH",
                "valueFilters": [
                    {
                        "key": "details.approvalDetails.isPending",
                        "value": true
                    }
                ],
                "rangeFilter": []
            }
        }
        this.appendLocationFilter("details.approvalDetails.event.locations._id", coachAbsenceRequest.filters.valueFilters)
        let startDate = this.seasonData.filter(e => e._id == this.seasonId).map(e => e.startDate)
        let endDate = this.seasonData.filter(e => e._id == this.seasonId).map(e => e.endDate)
        console.log(startDate, endDate);

        if (startDate && endDate) {
            coachAbsenceRequest.filters.rangeFilter = [
                {
                    key: 'createdAt',
                    value: {
                        from: moment(new Date(startDate)).format('YYYY-MM-DD'),
                        to: moment(new Date(endDate)).format('YYYY-MM-DD')
                    }
                }
            ];
        }
        this.staffLeaveListLoading = true;
        this.SettingService.getCoachList(coachAbsenceRequest).subscribe(
            data => {
                this.data_dashboard.leaveReq = data.result.data;
                this.staffLeaveListLoading = false;
            },
            err => {
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
                this.staffLeaveListLoading = false;
            }
        )
    }

    appendLocationFilter(key, filter) {
        if (this.addLocFilter) {
            let obj = {
                "key": key,
                "value": this.selectedLocation
            }
            filter.push(obj)
        }
    }
    getBookingList() {
        let casualClassBookingFilter = {
            "sort": [
                "-createdAt"
            ],
            "pagination": {
                "page": 0,
                "limit": 5,
                "index": 0
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": [
                    {
                        "key": "isCancelled",
                        "value": false
                    }
                ],
                "rangeFilter": []
            }
        }

        if (!_.isEmpty(this.seasonId) && this.seasonId != 'All Season') {
            let obj = {
                "key": "event.season",
                "value": this.seasonId
            }
            casualClassBookingFilter.filters['valueFilters'].push(obj);
        }
        this.appendLocationFilter("event.locations._id", casualClassBookingFilter.filters['valueFilters'])

        this.casualClassBookingListLoading = true;
        this.SettingService.getCasualClassBookingList(casualClassBookingFilter).subscribe(
            responseData => {
                let data = responseData.result.data;
                for (let i = 0; i < data.length; i++) {
                    if (data[i]) {

                        let user = data[i].userId[0]
                        let event = data[i].event[0]
                        data[i]['eventData'] = event
                        data[i]['profilePicId'] = user.profilePicId
                        data[i]['name'] = user.firstName + " " + user.lastName
                        data[i]['firstName'] = user.firstName
                        data[i]['lastName'] = user.lastName
                        data[i]['contact'] = user.contact
                        data[i]['emgContact'] = user.emergencyContact.length > 0 ?
                            user.emergencyContact.map((contact) => { return contact.phone }).join(", ") :
                            (user.parentsContact.length > 0 ? user.parentsContact.map((contact) => { return contact.phone }).join(", ") : "No Contacts")
                        data[i]['className'] = event.tittle
                        data[i]['classType'] = event.subType.length > 0 ? event.subType[0].name : ""
                        data[i]['classDate'] = moment(data[i].bookingDate).format("DD MMM YYYY")
                        data[i]['classTime'] = event.timeFrom
                        data[i]['address'] = event.venue.addr
                        data[i]['locations'] = event.locations.map((location) => { return location.name; }).join(" | ")
                        data[i]['userID'] = user._id

                    }
                };
                this.data_dashboard.casualClassBookings = data
                this.casualClassBookingListLoading = false;
            },
            err => {
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
                this.casualClassBookingListLoading = false;
            }
        )
    }
    getFutureSeasonSignUp() {
        //console.log("FutureSeasonSignUp()");

        let futureSeasonSignupFilter = {
            "sort": [
                "-createdAt"
            ],
            "pagination": {
                "page": 0,
                "limit": 10,
                "index": 0
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": [
                    {
                        "key": "isActive",
                        "value": true
                    }
                ]
            }
        }
        let obj = {
            "key": "season",
            "value": this.seasonId
        }
        if (!_.isEmpty(this.seasonId) && this.seasonId != 'All Season') {
            futureSeasonSignupFilter.filters['valueFilters'].push(obj);
        }
        this.appendLocationFilter("prefLocationId._id", futureSeasonSignupFilter.filters['valueFilters'])

        this.futureSeasonSignUpLoader = true;
        this.SettingService.getPreApprovalList(futureSeasonSignupFilter).subscribe(res => {
            //console.log("1res", res);
            if (res.result.data) {
                this.data_dashboard.futureSeasonSignUp = res.result.data
                this.data_dashboard.futureSeasonSignUp.forEach(element => {
                    this.selectedSeasonStartDate = this.seasonData.filter(val => val._id == element.season).map(element => (element.startDate))
                    this.selectedSeasonEndDate = this.seasonData.filter(val => val._id == element.season).map(element => (element.endDate))
                    //console.log("././././././.", this.selectedSeasonStartDate, this.selectedSeasonEndDate);

                    element.startDate = this.selectedSeasonStartDate
                    element.endDate = this.selectedSeasonEndDate
                    //  element.dates.map((date) => { return moment(date.from).format("DD MMMM YYYY") + " - " + moment(date.to).format("DD MMMM YYYY") + " | " + element.timeFrom + " - " + element.timeTo }),
                });
                //console.log("2res", res.result.data);

            }
            this.futureSeasonSignUpLoader = false;
        }, err => {

            this.ErrorshowService.showRespMesg(JSON.parse(err._body))
        })


    }
    metaObjArray: any = [];
    ngOnInit() {
        //console.log("http://angular.io/");

        $(document).ready(function () {
            //console.log("http://angular.io///");




        });
        setTimeout(() => {
            $('.mat-list-item').removeClass('open');  // remoce active class
            $('.home_state').addClass('open');// add open class
        }, 100)
        ////console.log($('.mat-list-item'));
        this.loginUser = JSON.parse(localStorage.getItem('profile'));
        //console.log('this.loginUser', this.loginUser);
        this.findTime();
        this.onChangeTab();
        // add Active class
        //this.teamsList();
        this.clubImage = this.getImageUrl(localStorage.getItem('clubImage'));
    }
    callSearchFunc(event) {
        clearTimeout(this.timeout);
        if (this.selectedTabIndx == 1) {
            this.feedFilter['searchKey'] = event.target.value;
            this.timeout = setTimeout(() => {
                this.feedLoader = true;
                this.feedListDate = []
                this.feedFilter.pagination.page = 0
                this.getFeedList(this.feedFilter);
            }, 1000)
        }
        else if (this.selectedTabIndx == 2) {
            this.pollFilter['searchKey'] = event.target.value;
            this.timeout = setTimeout(() => {
                this.pollLoader = true;
                this.pollListDate = []
                this.pollFilter.pagination.page = 0
                this.getPollList(this.pollFilter);
            }, 1000)
        }
    }

    viewBookingDetail(data) {
        //console.log(this.casualClassBookingModel);
        this.casualClassBookingModel.openExportModel(data);
        this.casualClassBookingModel.emitfun.subscribe(event => this.getBookingList());
    }


    // Filter for feeds
    // test
    selectFilterForFeeds(value): void {
        this.feedListDate = [];
        this.feedCount = 0;
        this.selectedFilterFeed = value;
        this.feedFilter.filters.valueFilters = [];
        this.feedFilter.pagination.page = 0;
        this.pageNumber = 0
        if (value == "Team Feeds") {
            let obj = {
                "key": "postTo",
                "value": "teams"
            }
            let obj1 = {
                "key": "isCommunity",
                "value": false
            }
            this.feedFilter.filters.valueFilters.push(obj1);
            this.feedFilter.filters.valueFilters.push(obj);
            this.teamFeedshow = true;
            this.clubFeedShow = false;
        }
        else if (value == 'Club Feeds') {
            let obj = {
                "key": "postTo",
                "value": "clubs"
            }
            let obj1 = {
                "key": "isCommunity",
                "value": false
            }
            this.feedFilter.filters.valueFilters.push(obj1);
            this.feedFilter.filters.valueFilters.push(obj);
            this.teamFeedshow = false;
            this.clubFeedShow = true;
        }
        else if (value == 'Staff Feeds') {
            let obj = {
                "key": "postTo",
                "value": "staff"
            }
            let obj1 = {
                "key": "isCommunity",
                "value": false
            }
            this.feedFilter.filters.valueFilters.push(obj1);
            this.feedFilter.filters.valueFilters.push(obj);
            this.teamFeedshow = false;
            this.clubFeedShow = false;
        }
        else if (value == 'Community Feeds') {
            let obj = {
                "key": "isCommunity",
                "value": true
            }
            this.feedFilter.filters.valueFilters.push(obj);
            this.teamFeedshow = false;
            this.clubFeedShow = false;
        }
        else {
            this.teamFeedshow = false;
            this.clubFeedShow = false;
        }
        this.feedLoader = true;
        this.getFeedList(this.feedFilter);

    }


    getImageViewerUrls(id){
        let images = []
        images.push(this.getImageUrl(id))
        return images
    }

    // Sub Filter for Teams and Club feeds
    selectSubFilterForFeeds(value) {
        this.feedListDate = [];
        this.feedCount = 0;
        this.feedFilter.pagination.page = 0;
        this.pageNumber = 0
        if (this.feedFilter.filters.valueFilters.length > 1) {
            this.feedFilter.filters.valueFilters.pop();
        }

        if (this.selectedFilterFeed == "Team Feeds") {
            let obj = {
                "key": "teams._id",
                "value": value
            }
            this.feedFilter.filters.valueFilters.push(obj);
        }
        else if (this.selectedFilterFeed == 'Club Feeds') {
            let obj = {
                "key": "locations._id",
                "value": value
            }
            this.feedFilter.filters.valueFilters.push(obj);
        }

        if (value == 'All') {
            this.feedFilter.filters.valueFilters.pop();
        }

        this.feedLoader = true;
        this.getFeedList(this.feedFilter);
    }

    // Filter for polls
    selectFilterForPolls(value): void {
        this.pollListDate = []
        this.pollCount = 0;
        this.pollFilter.pagination.page = 0;
        this.selectedFilterPoll = value;
        this.pollFilter.filters.valueFilters = [];
        this.pageNumber = 0
        if (value == "Team Polls") {
            let obj = {
                "key": "postTo",
                "value": "teams"
            }
            this.pollFilter.filters.valueFilters.push(obj);
            this.teampollshow = true;
            this.clubpollshow = false;
        }
        else if (value == 'Club Polls') {
            let obj = {
                "key": "postTo",
                "value": "clubs"
            }
            this.pollFilter.filters.valueFilters.push(obj);
            this.teampollshow = false;
            this.clubpollshow = true;
        }
        else if (value == 'Staff Polls') {
            let obj = {
                "key": "postTo",
                "value": "staff"
            }
            this.pollFilter.filters.valueFilters.push(obj);
            this.teampollshow = false;
            this.clubpollshow = false;
        }
        else {
            this.teampollshow = false;
            this.clubpollshow = false;
        }
        this.pollLoader = true;
        this.getPollList(this.pollFilter)
    }

    // Sub Filter for polls
    selectSubFilterForPolls(value) {
        this.pollListDate = []
        this.pollCount = 0;
        this.pollFilter.pagination.page = 0;
        this.pageNumber = 0
        if (this.pollFilter.filters.valueFilters.length > 1) {
            this.pollFilter.filters.valueFilters.pop();
        }

        if (this.selectedFilterPoll == "Team Polls") {
            let obj = {
                "key": "teams._id",
                "value": value
            }
            this.pollFilter.filters.valueFilters.push(obj);
        }
        else if (this.selectedFilterPoll == 'Club Polls') {
            let obj = {
                "key": "locations._id",
                "value": value
            }
            this.pollFilter.filters.valueFilters.push(obj);
        }

        if (value == 'All') {
            this.pollFilter.filters.valueFilters.pop();
        }

        this.pollLoader = true;
        this.getPollList(this.pollFilter);
    }




    //staff absence request view more
    viewMore(type, idx) {
        //console.log('type,idx', type, idx);

        if (!_.isNull(idx) && !_.isUndefined(idx)) {
            localStorage.setItem(type + 'TabIdx', idx);
        }

        this.router.navigate((['/' + type]));
    }

    findTime() {
        this.currentDateTime = new Date();
        var today = new Date()
        var curHr = today.getHours();
        //console.log('curHr', curHr);
        if (curHr < 12) {
            this.currentSession = 'Good Morning'
        } else if (curHr < 18) {
            this.currentSession = 'Good Afternoon';
        } else {
            this.currentSession = 'Good Evening';
        }
    }

    onChangeTab() {
        this.feedListDate = [];
        this.pollListDate = [];
        this.feedCount = 0;
        this.pageNumber = 0;
        this.feedFilter.pagination.page = 0;
        this.pollFilter.pagination.page = 0;
        this.showSeasonFilter = false;
        setTimeout(() => {
            $('material-datepicker .datepicker').append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-10"></span>');
            this.setChartHeight();
        }, 10)
        if (this.selectedTabIndx == 0) {

        } else if (this.selectedTabIndx == 1) {
            this.showSeasonFilter = true;
            this.feedLoader = true;
            this.initiliseFeedFilters();
            this.getFeedList(this.feedFilter);
        }
        else if (this.selectedTabIndx == 2) {
            this.showSeasonFilter = true;
            this.pollLoader = true;
            this.initialisePollFilters();
            this.getPollList(this.pollFilter);
        }
    }

    initiliseFeedFilters() {
        this.feedFilter = {
            "sort": ["-createdAt"],
            "filters": {
                "type": "VALUE",
                "valueFilters": [],

            },
            "pagination": {
                "page": 0,
                "limit": 15
            }
        }
        let obj = {
            "key": "isCommunity",
            "value": true
        }

        this.teamFeedshow = false;
        this.clubFeedShow = false;

    }

    initialisePollFilters() {
        this.pollListDate = [];
        this.pollFilter.pagination.page = 0
        this.pollCount = 0
        this.pollFilter = {
            "sort": ["-createdAt"],
            "filters": {
                "type": "VALUE",
                "valueFilters": [],
            },
            "pagination": {
                "page": 0,
                "limit": 15
            }
        }
        this.teampollshow = false;
        this.clubpollshow = false;
    }

    getFeedList(feedFilter) {
        this.SettingService.getFeedList(feedFilter).subscribe(
            data => {

                this.feedLoader = false;
                if (this.feedListDate.length == 0 && data.result.data.length == 0) {
                    this.feedEmpty = true;
                }
                else {
                    data.result.data.forEach(element => {
                        this.feedListDate.push(element);
                    });

                }
                for (let dataObj of this.feedListDate) {
                    var createdBy = dataObj.createdBy[0]
                    if (createdBy._id == this.loginUser.id) {
                        dataObj.createdBy[0].firstName = localStorage.getItem("clubName")
                        dataObj.createdBy[0].profilePicId = localStorage.getItem('clubImage')
                        // Admins can edit only their own feeds
                        dataObj['canEdit'] = true;
                    }
                    else {
                        // Admins cannot edit other's feeds
                        dataObj['canEdit'] = false;
                    }
                    dataObj['commentLimit'] = 2;
                    dataObj['comments'] = []
                    dataObj['viewMoreComments'] = false;
                    if (dataObj.postTo) {
                        if (dataObj.postTo == 'teams') {
                            dataObj['toolTipText'] = dataObj.teams.map((team) => { return team.name }).join(", ")
                        }
                        else if (dataObj.postTo == 'clubs') {
                            dataObj['toolTipText'] = dataObj.locations.map((location) => { return location.name }).join(", ")
                        }
                        else if (dataObj.postTo == 'staff') {
                            dataObj['toolTipText'] = 'Staff'
                        }
                    }


                }
                if (data.result) {
                    this.feedCount = data.result.pageInfo[0].count;

                }
                this.preview();

            },
            err => {
                //console.log("Feed List Error " + err);
                this.feedLoader = false;
                this.feedEmpty = true;
                this.feedListDate = []
                this.feedFilter.pagination.page = 0
            }
        )
    }

    getCompleteLink(link) {
        return (link.includes('http://') || link.includes('https://')) ? link : 'http://' + link
    }

    getComments(feed, refresh) {
        if (!refresh) {
            feed['showCommentsLoader'] = feed.comments.length == 0;
        }
        this.SettingService.getCommentList(feed._id).subscribe(
            data => {
                if (!refresh) {
                    feed['commentLimit'] = 2;
                }

                if (data.result.data) {
                    data.result.data.forEach(comment => {
                        var createdBy = comment.createdBy[0]
                        if (createdBy._id == this.loginUser.id) {
                            comment.createdBy[0].firstName = localStorage.getItem("clubName")
                            comment.createdBy[0].profilePicId = localStorage.getItem('clubImage')
                            // Admins can edit only their own comments
                            comment['canEdit'] = true;
                        }
                        else {
                            // Admins cannot edit other's comments
                            comment['canEdit'] = false;
                        }
                        comment['isImage'] = true;
                    });
                    feed['comments'] = data.result.data;
                    if (refresh) {
                        if (feed['viewMoreComments']) {
                            feed['commentLimit'] = data.result.data.length
                        }
                        feed['commentsCount'] = data.result.data.length
                    }
                }

                if (!refresh) {
                    feed['viewMoreComments'] = false;
                    feed['showCommentsLoader'] = false;
                }
            }, err => {
                if (!refresh) {
                    feed['showCommentsLoader'] = false;
                }
            }
        )
    }

    // onScroll() {
    //     //console.log('scrolled!!');
    //     alert('scrolled');
    // }

    getPollList(pollFilter) {

        this.SettingService.getPollList(pollFilter).subscribe(
            data => {

                this.pollLoader = false;

                if (this.pollListDate.length == 0 && data.result.data.length == 0) {
                    this.pollEmpty = true;
                }
                else {
                    data.result.data.forEach(element => {
                        this.pollListDate.push(element);
                    });

                }
                this.pollCount = data.result.pageInfo[0].count;
                this.pollListDate.forEach(dataObj => {
                    var createdBy = dataObj.createdBy[0]
                    if (createdBy._id == this.loginUser.id) {
                        dataObj.createdBy[0].firstName = localStorage.getItem("clubName")
                    }

                    if (dataObj.postTo) {
                        if (dataObj.postTo == 'teams') {
                            dataObj['toolTipText'] = "Teams : " + dataObj.teams.map((team) => { return team.name }).join(", ")
                        }
                        else if (dataObj.postTo == 'clubs') {
                            dataObj['toolTipText'] = "Locations : " + dataObj.locations.map((location) => { return location.name }).join(", ")
                        }
                        else if (dataObj.postTo == 'staff') {
                            dataObj['toolTipText'] = 'Staffs'
                        }
                    }
                });

                if (this.pollListDate.length == 0) {
                    this.pollEmpty = true;
                }
            },
            err => {
                //console.log("Poll List Error " + err)
                this.pollLoader = false;
                this.pollEmpty = true;
                this.pollListDate = [];
                this.pollFilter.pagination.page = 0
                // let showerror = JSON.parse(err._body);
                // this.ErrorshowService.Showerror(showerror); 
            }
        )
    }
    // project table
    fetch(cb) {
        const req = new XMLHttpRequest();
        req.open('GET', this.currentUrl);
        req.onload = () => {
            cb(JSON.parse(req.response));
        };

        if (this.currentUrl) {
            req.send();
        }

    }
    showMoreComment(listObj) {
        if (listObj.commentLimit == 2) {
            listObj.commentLimit = listObj.comments.length;
            listObj.viewMoreComments = true;
        } else {
            listObj.commentLimit = 2;
            listObj.viewMoreComments = false;
        }
    }

    editMyComment(modifiedComment: any, originalComment: any, feed: any) {
        console.log(modifiedComment);

        this.changeToViewMode(originalComment)
        let reqObj = {
            "commentText": modifiedComment.commentData.commentText,
            "usersTagged": modifiedComment.usersTaggedArray
        }
        this.logAmplitudeEvent("ADMIN_POST_ADD_COMMENT")
        this.SettingService.editComment(reqObj, modifiedComment.commentData._id).subscribe(
            data => {
                this.getComments(feed, true);
            }, err => {
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
            }
        )
    }
    addMyComment(ref: any) {
        if (ref.imageEvent) {
            this.CalenderService.saveFileUser(ref.imageEvent).subscribe(
                data => {
                    if (data.statusCode == 200) {
                        this.tempFileKey = data.fileKey;
                        let reqObj = {
                            "feedId": ref.list1._id,
                            "commentText": ref.comment1.replace(/^\s+|\s+$/g, ''),
                            "photoIds": [],
                            "videoIds": []
                        }
                        if (ref.imageEvent.type === "image/jpeg" || ref.imageEvent.type === "image/png") {
                            reqObj.photoIds.push(this.tempFileKey);
                        } else {
                            reqObj.videoIds.push(this.tempFileKey);
                        }
                        // reqObj.photoIds.push(this.tempFileKey);
                        this.logAmplitudeEvent("ADMIN_POST_ADD_COMMENT")
                        this.SettingService.addComment(reqObj).subscribe(
                            data => {
                                //console.log("Comment Added");
                                ref.list1.commentsCount++;
                                this.getComments(ref.list1, true);
                            }, err => {
                                let showerror = JSON.parse(err._body);
                                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                            }
                        )
                    }

                }, err => {
                    let showerror = JSON.parse(err._body);
                    this.ErrorshowService.Showerror(showerror);
                }
            )
        }
        else {
            console.log("ref", ref);

            let reqObj = {
                "feedId": ref.list1._id,
                "commentText": ref.comment1.replace(/^\s+|\s+$/g, ''),
                "usersTagged": ref.usersTaggedAray
            }
            console.log(reqObj);

            this.logAmplitudeEvent("ADMIN_POST_ADD_COMMENT")
            this.SettingService.addComment(reqObj).subscribe(
                data => {
                    //console.log("Comment Added");
                    ref.list1.commentsCount++;
                    this.getComments(ref.list1, true);
                }, err => {
                    let showerror = JSON.parse(err._body);
                    this.ErrorshowService.Showerror(showerror);
                }
            )
        }


    }

    changeToEditMode(comment) {
        comment['isEditing'] = true
    }

    changeToViewMode(comment) {
        comment['isEditing'] = false
    }

    updateIsimage(comment) {
        comment['isImage'] = false;
        //console.log("error function")
    }
    deleteComment(feed, comment) {

        this.logAmplitudeEvent("ADMIN_FEED_DELETE")
        this.SettingService.deleteComment(comment._id).subscribe(
            data => {

                if (data.statusCode == 200) {
                    //this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: "Successfully edited the feed" });
                }
                else {
                    this.ErrorshowService.showRespMesg(data);
                }
                this.getComments(feed, true)

            }, err => {
                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            }
        )
    }

    deleteFeed(feed) {

        this.logAmplitudeEvent("ADMIN_FEED_DELETE")
        this.SettingService.deleteFeed(feed._id).subscribe(
            data => {

                if (data.statusCode == 200) {
                    //this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: "Successfully edited the feed" });
                }
                else {
                    this.ErrorshowService.showRespMesg(data);
                }
                this.feedListDate = []
                this.feedFilter.pagination.page = 0
                this.getFeedList(this.feedFilter);
            }, err => {
                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            }
        )
    }

    editFeed(res) {
        //this.feedLoader = true;
        var reqObj = {
            "feedDesc": res.content,
            "links": [],
            "usersTagged": res.usersTaggedArray
        };
        for (let j = 0; j < res.links.length; j++) {
            reqObj.links.push(res.links[j].linkUrl);
        }
        this.logAmplitudeEvent("ADMIN_FEED_EDIT")
        this.SettingService.editFeed(reqObj, res.id).subscribe(
            data => {

                if (data.statusCode == 200) {
                    //this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: "Successfully edited the feed" });
                }
                else {
                    this.ErrorshowService.showRespMesg(data);
                }
                this.feedListDate = []
                this.feedFilter.pagination.page = 0
                this.getFeedList(this.feedFilter);
            }, err => {
                console.log(err);

                // this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            }
        )
    }

    async postFeed(res) {


        this.feedLoader = true;
        var reqObj = {
            "feedDesc": res.content,
            "links": [],
            "photoIds": [],
            "videoIds": [],
            "postTo": res.feedOn,
            "isAllLocations": false,
            "isAllTeam": false,
            "locations": [],
            "teamIds": [],
            "staffs": []
        };
        delete res.metaObj
        for (let j = 0; j < res.links.length; j++) {
            reqObj.links.push(res.links[j].linkUrl);
        }
        //console.log("postFeed ->res", res);
        for (let k = 0; k < res.sharedTo.length; k++) {
            //console.log('team idss', res.sharedTo);
            if (res.feedOn == 'teams') {
                reqObj.teamIds.push(res.sharedTo[k]._id);
            } else if (res.feedOn == 'clubs') {
                reqObj.locations.push(res.sharedTo[k].id);
            } else {
                reqObj.staffs.push(res.sharedTo[k]._id)
            }
        }
        this.showProgressText = true
        for (let i = 0; i < res.imagesEvent.length; i++) {
            let progressSubsription = this.CalenderService.subscribeForProgress().subscribe((progress) => {
                this.progressText = res.imagesEvent.length > 1 ? "Uploading media " + (i + 1) + " of " + res.imagesEvent.length + " - " + progress + "%"
                    : "Uploading media - " + progress + "%"
            })
            var fileKey = await this.uploadMedia(res.imagesEvent[i]);
            progressSubsription.unsubscribe()
            if (res.imagesEvent[i].type === "image/jpeg" || res.imagesEvent[i].type === "image/png") {
                reqObj.photoIds.push(fileKey);
            } else {
                reqObj.videoIds.push(fileKey);
            }
        }

        //console.log("All Files uploaded");
        this.logAmplitudeEvent("ADMIN_FEED_CREATE")
        this.progressText = "Posting Feed..."
        this.SettingService.saveFeed(reqObj).subscribe(
            data => {

                if (data.statusCode == 201) {
                    this.ErrorshowService.showRespMesg({ statusCode: 201, statusMessage: "Successfully posted" });
                }
                else {
                    this.ErrorshowService.showRespMesg(data);
                }
                this.feedListDate = [];
                this.feedFilter.pagination.page = 0
                this.getFeedList(this.feedFilter);
                this.progressText = ""
                this.showProgressText = false
            }, err => {
                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                this.progressText = ""
                this.showProgressText = false
            }
        )
    }
    reactToFeed(feed) {
        let action = feed.reacted ? "remove" : "add"
        feed.disable = true
        this.SettingService.react({ emotion: 'like', action }, feed._id)
            .subscribe(
                data => {
                    feed.disable = false
                    feed.reacted = !feed.reacted
                    feed.likesCount += feed.reacted ? 1 : -1
                },
                err => {
                    feed.disable = false
                    this.ErrorshowService.Showerror(JSON.parse(err._body));
                })
    }
    reactToComment(comment, feedId) {
        let action = comment.reacted ? "remove" : "add"
        comment.disable = true
        this.SettingService.react({ emotion: 'like', action }, feedId, comment._id)
            .subscribe(
                data => {
                    comment.disable = false
                    comment.reacted = !comment.reacted
                    comment.likesCount += comment.reacted ? 1 : -1
                },
                err => {
                    comment.disable = false
                    this.ErrorshowService.Showerror(JSON.parse(err._body));
                })
    }
    uploadMedia(media) {
        return new Promise((resolve, reject) => {
            try {
                this.CalenderService.saveFileUser(media).subscribe(
                    data => {
                        resolve(data.fileKey);
                        //console.log("File uploaded");
                    }, err => {
                        reject(JSON.parse(err._body));
                        this.ErrorshowService.Showerror(JSON.parse(err._body));
                    }
                )
            } catch (e) {

            }
        });

    }

    isPollStarts(dte, dte1) {
        if (moment(new Date()).isSameOrAfter(dte) && moment(new Date()).isSameOrBefore(dte1)) {  // live pole
            return true
        }
        else {
            return false  // closed pole.
        }
    }
    isPollEnds(dte, dte1) {
        if (moment(new Date()).isSameOrBefore(dte1)) {  // live pole
            return false
        }
        else {
            return true  // closed pole.
        }
    }
    isPollYet(dte, dte1) {
        if (moment(new Date()).isBefore(dte)) {  // live pole
            return true
        }
        else {
            return false  // closed pole.
        }
    }

    // getEndsIn(endDate: string): string {
    //     var remainingSeconds = moment(endDate).unix() - moment().unix();
    //     var duration = moment.duration(remainingSeconds, 'seconds');
    //     return (duration.asHours().toString() + ":" + duration.asMinutes().toString() + ":" + duration.asSeconds().toString());
    // }

    pollMarkClose(obj) {
        this.logAmplitudeEvent("ADMIN_POLL_CLOSE")
        this.SettingService.pollClose(obj._id).subscribe(
            data => {
                this.pollListDate = []
                this.pollFilter.pagination.page = 0
                this.getPollList(this.pollFilter)
                this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: 'Successfully ended the Poll' });
            }, err => {
                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            }
        )
    }

    pollEdit(obj) {
        //console.log('pollEdit', obj);
    }

    callbackNewPoll(res) {
        this.pollLoader = true;
        //console.log('callbackNewPoll', res);
        var reqObj = {
            "question": res.question,
            "choices": [],
            "isMultipleResponse": res.responseType == 2 ? 'true' : 'false',
            "postTo": res.pollOn,
            "isAllLocations": this.selectedLocation == "All Club" ? true : false,
            "isAllTeam": false,
            "locations": [],
            "teamIds": [],
            "fromDate": moment(res.pollStarts),
            "toDate": moment(res.pollEnds)
        }
        res.options.forEach(element => {
            element['vote'] = 0;
            reqObj.choices.push(element.name);
        });
        res.pollTo.forEach(element => {
            if (res.pollOn == 'teams') {
                reqObj.teamIds.push(element._id);
            } else if (res.pollOn == 'clubs') {
                reqObj.locations.push(element.id);
            }
        });
        // this.pollListDate.unshift(res);
        //console.log('final request', reqObj);
        this.logAmplitudeEvent("ADMIN_POLL_CREATE")
        this.SettingService.createPoll(reqObj).subscribe(
            data => {
                this.pollLoader = false;
                this.pollListDate = []
                this.pollFilter.pagination.page = 0
                this.getPollList(this.pollFilter)
                this.ErrorshowService.showRespMesg(data);
            },
            err => {
                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                this.pollLoader = false;
            }
        )
    }


    callbackUpdatePoll(res) {
        this.pollListDate[res.updateIndex] = res;
    }

    setChartHeight() {
        //$('.chart-location').css('height', $('.chart-overallstatic').height())
    }

    deletePoll(res) {
        //console.log('response', res);
        this.logAmplitudeEvent("ADMIN_POLL_DELETE")
        this.SettingService.pollDelete(res._id).subscribe(
            data => {
                // this.pollListDate.splice(res, 1);
                this.pollListDate = []
                this.pollFilter.pagination.page = 0
                this.getPollList(this.pollFilter);

            }, err => {
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
            }
        )
    }
    handleLoad(obj, feedIndex) {
        obj.style.height = obj.contentWindow.document.documentElement.scrollHeight + 'px';
        this.dynamicIframeHeight = obj.path[0].contentWindow.document.body.scrollHeight + 'px';

        // this.feedListDate.forEach(dataObj => { if (dataObj['feedIndex'] == feedIndex) { dataObj['feedIndex'].dynamicIframeHeight = this.dynamicIframeHeight } })
        // //console.log("obj", obj)

        // obj.path[0].style.height = obj.path[0].contentWindow.document.documentElement.scrollHeight + 'px';
        // this.dynamicIframeHeight = obj.path[0].contentWindow.document.body.scrollHeight + obj.path[0].contentWindow.document.body.offsetHeight + 'px';
        // //console.log(this.dynamicIframeHeight);

        // path[""0""].contentDocument.documentElement.offsetHeight
        // this.dynamicIframeHeight = obj.path[0].contentWindow.offsetHeight + 'px';
        // return this.dynamicIframeHeight;
    }
    ngAfterViewInit() {

        // if (this.imgasefed) {
        //     //console.log("img-->", this.imgasefed);
        // }
        // setTimeout(() => {
        //     //console.log("img1-->", this.imgasefed);
        // }, 5000)


        // //console.log(this.image.config);


        $('material-datepicker .datepicker').append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-10"></span>');
        setTimeout(() => {
            this.setChartHeight()
        }, 10)
    }

    navigatePage(name: String) {
        //console.log(name);
        this.sharedDataService.set(1);
    }

    /*
         event properties modification below two function
         It's handles the all feed in play and pause
     */
    // playPause(event, feedInd, videoInd): void {
    //     var eventClass = ".video-thumbnail-" + feedInd + "-" + videoInd;
    //     //console.log($(eventClass))
    //     if (event.paused) {
    //         //console.log("Play")
    //         $('video.feedListVideo').each(function () {
    //             //console.log(this);
    //             this.pause();
    //             this.currentTime = 0;
    //         });

    //         $('div.feedListVideo').each(function () {
    //             //console.log(this);
    //             $(this).addClass('video-thumnail-hidden');
    //         });

    //         setTimeout(() => {
    //             event.play();
    //             $(eventClass).removeClass('video-thumnail-hidden');
    //         }, 1000)

    //     } else {
    //         //console.log("Pause")
    //         event.pause();
    //         $(eventClass).addClass('video-thumnail-hidden');
    //     }
    // }

    // hover(event, value, feedInd, videoInd): void {
    //     var eventClass = ".video-thumbnail-" + feedInd + "-" + videoInd;
    //     var eventId = "#myvideo-" + feedInd + "-" + videoInd;
    //     // if (event.paused) {
    //     //     $(eventClass).addClass('video-thumnail-hidden');
    //     // } else {
    //     //     $(eventClass).removeClass('video-thumnail-hidden');
    //     // }
    //     if (value == 'enter') {
    //         $(eventId).prop("controls", true);
    //     } else {
    //         $(eventId).prop("controls", false);
    //     }
    //     event.addEventListener('ended', myHandler, false);
    //     function myHandler(e) {
    //         if ($(eventClass).hasClass('video-thumnail-hidden')) {

    //         } else {
    //             $(eventClass).addClass('video-thumnail-hidden');
    //         }
    //     }
    // }

    optionSelected: any;

    onSelect(event): void {
        //console.log(event);
        //console.log(this.optionSelected);
    }

    staffLeaveRequest(objValue, setindex): void {
        //console.log(objValue);
        this.setValueDialogue = objValue;
        this.setValueDialogue = {
            "id": objValue.id.toString(),
            "name": objValue.name.toString(),
            "fDte": objValue.time.slice(0, 12).toString(),
            "toDte": objValue.time.slice(13, 25).toString(),
            "classes": Number(objValue.time.slice(27, 29)),
            "appliedDate": objValue.time.slice(0, 12).toString(),
            "notes": "",
            "coachRemark": "",
            "status": "pending"
        }
        if (setindex == 1) {
            this.setValueDialogue.status = "approved";
        }
        if (setindex == 2) {
            this.setValueDialogue.status = "rejected";
        }
        this.absenceReqModel.openExportModel(this.setValueDialogue, '');

    }

    userPendingRequest(objValue): void {
        //console.log('obj', objValue);
        if (objValue.scopes.includes('COACH')) {
            let url = '/staffDetail/' + objValue._id + '/pending';
            this.router.navigate([url]);
        }
        else {
            let url = '/atheleteDetail/' + objValue._id + '/pending';
            this.router.navigate(([url]));
        }

    }

    futureSeasonSignupRequest(objValue): void {
        //console.log('userid', objValue.user[0]._id);
        if (objValue.scopes.includes('COACH')) {
            let url = '/staffDetail/preApproval/' + objValue._id + '/preApproval';
            this.router.navigate([url]);
        }
        else {

            let url = '/atheleteDetail/preApproval/' + objValue._id + '/preApproval';
            this.router.navigate(([url]));
        }

    }

    userDualAccountPendingRequest(objValue): void {
        //console.log('obj', objValue);
        if (objValue.requestedScope == 'ATHLET') {
            let url = 'addAsAthlete/' + objValue._id + '/pending'
            this.router.navigate([url]);
        }
        else {
            let url = 'addAsCoach/' + objValue._id + '/pending'
            this.router.navigate(([url]));
        }

    }

    gotoToUserDeactivation(user): void {
        //console.log('obj', user);
        if (user.scopes.includes('COACH')) {
            let url = '/staffDetail/' + user._id + '/deReq';
            this.router.navigate([url]);
        }
        else {
            let url = '/atheleteDetail/' + user._id + '/deReq';
            this.router.navigate(([url]));
        }
    }

    goToAthleteProfile(userID): void {
        let url = '/atheleteDetail/' + userID + '/approved';
        this.router.navigate(([url]));
    }

    viewAbsenceRequest(data) {
        this.absenceReqModel.openExportModel('coah', data);
        this.absenceReqModel.emitfun.subscribe(event => this.getAbsenceRequestList());
    }

    deactivationRequest(objValue): void {
        //console.log(objValue);
        var url = '/atheleteDetail/' + objValue.id + '/deReq';
        this.router.navigate(([url]));

    }
    upComingEvent(objValue: any): void {
        //console.log(objValue);
        localStorage.setItem('currentEventData', JSON.stringify(objValue));
        this.router.navigate(['eventDetail/' + objValue._id]);
    }

    getScope(row) {
        if (row && row.scopes) {
            if (row.scopes.includes('COACH') && row.scopes.includes('ATHLET')) {
                return "COACH / ATHLETE"
            }
            else if (row.scopes.includes('COACH')) {
                return "COACH"
            }
            else if (row.scopes.includes('ATHLET')) {
                return "ATHLETE"
            }
            else if (row.scopes.includes('PARENT') && row.scopes.includes('ATHLET')) {
                return "PARENT / ATHLETE"
            }
            else if (row.scopes.includes('PARENT') && row.scopes.includes('COACH')) {
                return "PARENT / COACH"
            }
            else if (row.scopes.includes('PARENT')) {
                return "PARENT"
            }
        }
        else if (_.isArray(row.user) && !_.isEmpty(row.user)) {
            if (row.user[0].scopes.includes('COACH') && row.user[0].scopes.includes('ATHLET')) {
                return "COACH / ATHLETE"
            }
            else if (row.user[0].scopes.includes('COACH')) {
                return "COACH"
            }
            else if (row.user[0].scopes.includes('ATHLET')) {
                return "ATHLETE"
            }
        }
        else if (_.isString(row)) {
            return row == 'COACH' ? 'COACH' : 'ATHLETE'
        }
        return ""
    }

    handleEvent(event: CustomEvent) {
        //console.log(`${event.name} has been click on img`);

        // if (event) {

        //     //console.log('run print logic');

        // }
    }
    async preview() {

        for (let obj of this.feedListDate) {



            if (obj.links && obj.links != null) {
                obj['loadMetaData'] = false;
                this.metaObjArray = []
                for (let item of obj.links) {

                    var url = "https://cors-anywhere.herokuapp.com/";
                    var link = url + item;
                    let metaObjResponse = await this.getMetaData(link, item);
                    // //console.log("call", metaObjResponse);
                    if (metaObjResponse['invalidLink']) {
                        // //console.log("failed link", metaObjResponse);

                        metaObjResponse['metaLink'] = item;

                    }
                    if (metaObjResponse) {
                        this.metaObjArray.push({ link: item, meta: metaObjResponse })
                    }
                }
                obj['metaDatas'] = this.metaObjArray;
                obj['loadMetaData'] = true;
            }
        }

    }

    async getMetaData(link, item) {

        return new Promise((resolve, reject) => {
            try {
                $.get(link, (data) => {
                    var metaObj = {
                        metaTitle: '',
                        metaDesc: '',
                        metaLink: '',
                        metaImage: ''
                    };
                    metaObj.metaTitle = $(data).filter('meta[property="og:title"]').attr("content");
                    if (!metaObj.metaTitle) {
                        const doc = new DOMParser().parseFromString(data, "text/html")
                        const match = doc.querySelectorAll('title').item(0)
                        metaObj.metaTitle = match.innerText;
                    }
                    metaObj.metaDesc = $(data).filter('meta[property="og:description"]').attr("content");
                    if (!metaObj.metaDesc) {
                        metaObj.metaDesc = $(data).filter('meta[name="description"]').attr("content");
                    }
                    metaObj.metaLink = $(data).filter('meta[property="og:url"]').attr("content");
                    metaObj.metaImage = $(data).filter('meta[property="og:image"]').attr("content");
                    if (!metaObj.metaImage) {
                        metaObj.metaImage = $(data).filter('link[rel="icon"]').attr("href");
                        if (metaObj.metaImage) {
                            metaObj.metaImage = (metaObj.metaImage.includes('http://') || metaObj.metaImage.includes('https://')) ? metaObj.metaImage : item + metaObj.metaImage

                        }
                    }
                    if (!metaObj.metaImage) {
                        metaObj.metaImage = $(data).filter('link[rel="icon"]').attr("href");
                        if (metaObj.metaImage) {
                            metaObj.metaImage = (metaObj.metaImage.includes('http://') || metaObj.metaImage.includes('https://')) ? metaObj.metaImage : item + metaObj.metaImage

                        }
                    }
                    if (!metaObj.metaImage) {
                        metaObj.metaImage = $(data).filter('link[rel="shortcut icon"]').attr("href");
                        if (metaObj.metaImage) {
                            metaObj.metaImage = (metaObj.metaImage.includes('http://') || metaObj.metaImage.includes('https://')) ? metaObj.metaImage : item + metaObj.metaImage

                        }
                    }

                    if (!metaObj.metaImage) {
                        const doc = new DOMParser().parseFromString(data, "text/html")
                        let metaImage = doc.querySelectorAll('img').item(0)
                        if (metaImage)
                            metaObj.metaImage = metaImage.src;
                    }


                    if (metaObj) {
                        resolve(metaObj)
                    } else {
                        resolve(0)
                    }

                }).fail(function () {
                    resolve({
                        invalidLink: true,
                        metaTitle: '',
                        metaDesc: '',
                        metaLink: '',
                        metaImage: ''
                    })
                    // //console.log("fail", item);
                })

            }
            catch (e) {
                resolve(0)
            }

        }

        )

    }
    onScroll() {

        this.pageNumber = this.feedFilter.pagination.page + 1
        console.log(this.pageNumber, this.feedCount / 15, this.pageNumber < this.feedCount / 15);
        //console.log(this.feedCount);
        this.teamFeedshow = false;
        this.clubFeedShow = false;
        if (this.pageNumber < this.feedCount / 15 && this.feedListDate.length < this.feedCount) {
            this.feedFilter.pagination.page = this.pageNumber;
            this.feedFilter.pagination.limit = 15
            console.log('!!');
            this.getFeedList(this.feedFilter);

        }

    }
    onPollScroll() {
        this.pageNumber = this.pollFilter.pagination.page + 1
        console.log(this.pageNumber, this.pollCount / 15, this.pageNumber < this.pollCount / 15);
        if (this.pageNumber < (this.pollCount / 15) && this.pollListDate.length < this.pollCount) {
            this.pollFilter.pagination.page = this.pageNumber;
            this.pollFilter.pagination.limit = 15
            this.getPollList(this.pollFilter);
            console.log('!!');
        }


    }
}
