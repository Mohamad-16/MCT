import { Component, OnDestroy, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import * as moment from 'moment';
import * as _ from 'underscore';
import { CalendarComponent } from "ap-angular2-fullcalendar";
import { CalenderService } from '../services/calenderService';
import { SettingService } from '../services/settingService';
import * as $ from 'jquery';
import { ErrorshowService } from '../services/error_show.service';
import { LocationRefreshService } from 'app/services/locationRefreshService';


@Component({
    selector: 'calenderView',
    templateUrl: './calenderView.html',
    styleUrls: ['./calenderView.scss']
})

export class CalenderView implements OnDestroy{
    showCalenderPage = false;
    calenderEvents = [];
    totalEvents = [];
    events: any;
    tog: boolean = false;
    calendarOptions: any;
    calenderTitle: string;
    btn_calenderViews: any;
    calenderActiveView: string = 'month';
    calenderFilterView: string = 'all';
    categoryList: any;
    filterQuery: any;
    localFilterArr: any;
    categoryfilter: any;
    selectedValue: any;
    param: any;
    selectedCategory: any = 'All';
    seasonId;
    seasonName;
    seasonData;
    currentSeason;
    @ViewChild(CalendarComponent) myCalendar: CalendarComponent;
    addLocFilter: any
    locFilter: any
    endedSeason: any;
    seasonStartDate: any;
    subscription
    constructor(private SettingService: SettingService, private locationRefreshService: LocationRefreshService, private route: ActivatedRoute, private CalenderService: CalenderService, private router: Router, private ErrorshowService: ErrorshowService) {
        this.onInit()
        this.SettingService.getCalenderSetting().subscribe(
            data => {
                this.categoryList = [];
                // //console.log('gettting response date', data.result);
                data.result.forEach(element => {
                    let obj = {
                        label: element.name,
                        id: element.id
                    }
                    this.categoryList.push(obj);

                });
            }, err => {

                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);

            })
        this.logAmplitudeEvent('ADMIN_CALENDER_VIEW');
        this.subscription = this.locationRefreshService.getRefresh().subscribe(message => {
            this.init()
        })
    }
    ngOnDestroy() {
        this.subscription.unsubscribe()
    }
    onInit() {
        this.init()
    }
    init() {
        this.addLocFilter = localStorage.getItem("locationName") !== "All Club" ? localStorage.getItem("locationName") : false;
        this.locFilter = {
            "key": "locations._id",
            "value": localStorage.getItem("locationName")
        };
        this.showCalenderPage = false;
        var reqObj;
        if (localStorage.getItem('changeFilter')) {
            this.selectedCategory = localStorage.getItem('changeFilter');
        }
        this.route.params.subscribe(params => this.param = params.param);
        //console.log('para income', this.param);
        if (this.param) {
            this.calenderFilterView = this.param;
            if (this.param == 'live') {
                reqObj =
                {
                    "filters": {
                        "type": "VALUE",
                        "valueFilters": [
                            {
                                "key": "publishFlag",
                                "value": true
                            }
                            // ,
                            // {
                            //     "key": "isActive",
                            //     "value": true
                            // }
                        ]
                    }
                };
            } else {
                reqObj =
                {
                    "filters": {
                        "type": "VALUE",
                        "valueFilters": [
                            {
                                "key": "publishFlag",
                                "value": false
                            }
                            // ,
                            // {
                            //     "key": "isActive",
                            //     "value": true
                            // }
                        ]
                    }
                };
            }
            if (localStorage.getItem('changeFilter')) {
                let filter = localStorage.getItem('changeFilter')
                //console.log('Filter : ' + filter)
                var obj: any
                if (filter == 'isCasual' || filter == 'isOnlyCasualClass' || filter == 'isStaffOnly') {
                    obj = {
                        "key": filter,
                        "value": true
                    }
                }
                else {
                    obj = {
                        "key": "type._id",
                        "value": filter
                    }
                }
                //console.log('value filtesr', reqObj.filters);
                reqObj.filters.valueFilters.push(obj);
            }
            let selectedSeasonId = localStorage.getItem('selectedSeasonId')
            if (selectedSeasonId && selectedSeasonId != 'All Season') {
                reqObj.filters.valueFilters.push({
                    'key': 'season',
                    'value': selectedSeasonId
                })
            }
        } else {
            this.calenderFilterView = 'all';

            reqObj = {
                filters: {
                    type: "BOTH",
                    valueFilters: [
                        // {
                        //     "key": "isActive",
                        //     "value": true
                        // }
                    ],
                    rangeFilter: []
                }
            };
            if (localStorage.getItem('changeFilter')) {
                let filter = localStorage.getItem('changeFilter')
                //console.log('Filter : ' + filter)
                var obj: any
                if (filter == 'isCasual' || filter == 'isOnlyCasualClass' || filter == 'isStaffOnly') {
                    obj = {
                        "key": filter,
                        "value": true
                    }
                }
                else {
                    obj = {
                        "key": "type._id",
                        "value": filter
                    }
                }
                //console.log('value filtesr', reqObj.filters);
                reqObj.filters.valueFilters.push(obj);
            }
            let selectedSeasonId = localStorage.getItem('selectedSeasonId')
            if (selectedSeasonId && selectedSeasonId != 'All Season') {
                reqObj.filters.valueFilters.push({
                    'key': 'season',
                    'value': selectedSeasonId
                })
            }
        }
        this.getCalenderList(reqObj);
        this.getSeasonsList();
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
                if (!lcoalSeasonValue && this.currentSeason[0].isActive) {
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
                this.endedSeason = this.seasonData.filter((val) => val._id === this.seasonId).map((val) => val.isEnded)[0]
                // if (this.seasonId == "All Season") {
                //     this.endedSeason = true;
                // }

            }
        }, err => {
            let showerror = JSON.parse(err._body);
            this.ErrorshowService.Showerror(showerror);
        });
    }



    changeSeason(seasonIdVal) {
        this.endedSeason = this.seasonData.filter((val) => val._id === seasonIdVal).map((val) => val.isEnded)[0]
        // if (this.seasonId == "All Season") {
        //     this.endedSeason = true;
        // }
        var current = this.myCalendar.fullCalendar('getDate')
        //console.log("Current Date " + moment(current).format('YYYY-MM-DD'))
        localStorage.setItem("currentMonthViewing", moment(current).format('YYYY-MM-DD'))
        localStorage.setItem('selectedSeasonId', seasonIdVal)
        this.onInit();
        this.seasonStartDate = this.seasonData.filter((val) => val._id === seasonIdVal).map((val) => val.startDate)[0]
        this.goToSeasonStartDate(this.seasonStartDate);

    }

    //log amplitude event 
    logAmplitudeEvent(eventName): void {
        let amplitudeData = {
            eventName: eventName,
            eventProperties: {}
        }
        this.ErrorshowService.logAmplitudeEvent(amplitudeData);
    };

    formCalData(dateEvent, element, cancelled) {
        let attendanceMarked = false
        if(!_.isEmpty(element.attendanceMarked)){
            for(let attendance of element.attendanceMarked){
                if(moment(dateEvent).isSame(attendance)){
                    attendanceMarked = true
                    break
                }
            }
        }
        let reqObj = {
            title: cancelled ? element.tittle + "\n(Cancelled)" : element.tittle + "\n" + this.getEventFoors(element),
            floors: this.getEventFoors(element),
            titleCopy: cancelled ? element.tittle + " (Cancelled)" : element.tittle,
            start: moment(dateEvent).format('YYYY-MM-DD') + 'T' + moment(element.timeFrom, "hh:mm A").format("HH:mm"),
            end: moment(dateEvent).format('YYYY-MM-DD') + 'T' + moment(element.timeTo, "hh:mm A").format("HH:mm"),
            id: element._id,
            type: element.type[0].name,
            color: element.type[0].colorCoede,
            attendanceMarked
        };

        this.calenderEvents.push(reqObj);
        this.totalEvents.push(element);
    };

    getEventFoors(eventData) {
        if (eventData.floors) {
            return eventData.floors.length > 0 ? "Floors : " + eventData.floors.map((floor) => {
                return floor.name
            }).join(", ") : ""
        }
        return ""
    }

    callCategoryFilter(event) {
        var current = this.myCalendar.fullCalendar('getDate')
        //console.log("Current Date " + moment(current).format('YYYY-MM-DD'))
        localStorage.setItem("currentMonthViewing", moment(current).format('YYYY-MM-DD'))
        //console.log('event trigger heere', event);
        if (event.target.value != 'All') {
            localStorage.setItem('changeFilter', event.target.value);
        } else {
            localStorage.removeItem('changeFilter');
        }
        if (this.param == 'undefined' || this.param == undefined) {
            this.router.navigate(['Calendar']);
        } else if (this.param == 'live') {
            this.router.navigate(['Calendarlive/' + this.param]);
        } else {
            this.router.navigate(['Calendardraft/' + this.param]);
        }
        this.onInit()
    }
    getCalenderList(reqObj) {
        this.calenderEvents = [];
        this.totalEvents = [];
        if (this.addLocFilter) {
            if (this.locFilter.value != 'All Club') {
                if (reqObj.filters) {
                    reqObj.filters.valueFilters.push(this.locFilter)
                }
                else {
                    reqObj = {
                        filters: {
                            type: "VALUE",
                            valueFilters: [this.locFilter]
                        }
                    }
                }
            }
        }
        this.CalenderService.getCalenderList(reqObj).subscribe(
            data => {
                let increaseCount = 0;
                //console.log('final datas', data);
                if (data['result'].length == 0) {
                    this.showCalenderPage = true;
                    this.setCalendarOptions()
                }
                data['result'].forEach((element, item, array) => {
                    element.activeDates.forEach(dateEvent => {
                        increaseCount++;
                        // If the event is cancelled for all the future events, the event should be displaed only upto cancelled date
                        if (element.cancellationDate) {
                            if (moment(dateEvent).isBefore(element.cancellationDate)) {
                                this.formCalData(dateEvent, element, false)
                            }
                        }
                        // The event should be displayed as cancelled on cancelled dates
                        else if ((!_.isEmpty(element.cancelledActiveDates) && element.cancelledActiveDates.includes(dateEvent))) {
                            this.formCalData(dateEvent, element, true)
                        }
                        else {
                            this.formCalData(dateEvent, element, false)
                        }
                        if (array.length == increaseCount) {
                            this.showCalenderPage = true;
                            this.setCalendarOptions()
                        }
                    });

                });
            },
            err => {

                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);

            }
        );
    }
    ngAfterContentInit() {
        setTimeout(() => {
            $('.mat-list-item').removeClass('open');  // remoce active class
            $('.Calendar_state').addClass('open');// add open class
        }, 100)

        this.localFilterArr = [];
        this.categoryfilter = '';
        this.filterQuery = {};
        this.tog = true;
    }

    setCalendarOptions() {
        var defaultDate = moment().format('YYYY-MM-DD')
        if (localStorage.getItem("currentMonthViewing")) {
            defaultDate = localStorage.getItem("currentMonthViewing")
            //localStorage.removeItem("currentMonthViewing")
        }
        //console.log("Default date" + defaultDate)
        this.calendarOptions = {
            fixedWeekCount: false,
            defaultDate: defaultDate,
            editable: false,
            header: true,
            events: this.calenderEvents,
            eventClick: ((eve) => {
                var current = this.myCalendar.fullCalendar('getDate')
                //console.log("Current Date " + moment(current).format('YYYY-MM-DD'))
                localStorage.setItem("currentMonthViewing", moment(current).format('YYYY-MM-DD'))
                this.calenderEventClick(eve);
            }),
            views: {
                week: {
                    columnFormat: "dddd D/MM",
                    timeFormat: "hh:mm A",
                    eventLimit: 25
                },
                day: {
                    titleFormat: "dddd D MMMM YYYY",
                    columnFormat: "dddd D",
                    timeFormat: "hh:mm A"
                },
                month: {
                    columnFormat: "dddd",
                    timeFormat: "hh:mm A",
                    eventLimit: 30
                }
            },
            eventRender: (event, element) => {
                if(event.attendanceMarked){
                    element.find(".fc-title").append("<img style=' display: block; position: absolute; right: 0; top: 0;' src='../../assets/cheerTribeImages/15px-White_check.svg.png'>")
                }
            }

        };
        this.colorSettingEvent();
    }
    colorSettingEvent(): void {
        // //console.log(this.calendarOptions['events']);
        for (var i = 0; i < this.calendarOptions['events'].length; i++) {
            if (this.calendarOptions['events'][i].type == 'teams') {
                this.calendarOptions['events'][i].backgroundColor = this.calendarOptions['events'][i].color;
            } else if (this.calendarOptions['events'][i].type == 'class') {
                this.calendarOptions['events'][i].backgroundColor = this.calendarOptions['events'][i].color;
            } else if (this.calendarOptions['events'][i].type == 'competition') {
                this.calendarOptions['events'][i].backgroundColor = this.calendarOptions['events'][i].color;
            } else if (this.calendarOptions['events'][i].type == 'competition') {
                this.calendarOptions['events'][i].backgroundColor = this.calendarOptions['events'][i].color;
            }

        }
    }
    ngAfterViewInit() {
        this.setScroll();
    }

    /*
        This function used for set scroll for calender view
        It's in set .fc-view-container to set css properties
     */
    setScroll() {
        setTimeout(() => {
            $('.fc-view-container').css({
                'overflow-y': 'hidden',
                // 'height': 'calc(100vh - 200px)',
                'border-radius': '10px'
            })
        }, 100);
    }
    scrollFunction(value): void {
        if (value == 'enter') {
            $('.fc-view-container').css({
                'overflow-y': 'hidden'
            })
        } else {
            $('.fc-view-container').css({
                'overflow-y': 'hidden'
            })
        }

    }

    /* click function - buttons(Day, Week, Month, Agenda)
    it calls setScroll() function
    and it set the view of the calender based on selecting button
     */
    changeCalendarView(view) {
        var current = this.myCalendar.fullCalendar('getDate')
        //console.log("Current Date " + moment(current).format('YYYY-MM-DD'))
        localStorage.setItem("currentMonthViewing", moment(current).format('YYYY-MM-DD'))
        this.calenderActiveView = view;
        localStorage.setItem("calendarActiveView", view)
        this.myCalendar.fullCalendar('changeView', view);
        this.getTile();
    }

    // this function takes the current view to today's date
    goToToday() {
        this.myCalendar.fullCalendar('changeView', this.calenderActiveView, new Date())
        this.getTile();

        var current = this.myCalendar.fullCalendar('getDate')
        //console.log("Current Date " + moment(current).format('YYYY-MM-DD'))
        localStorage.setItem("currentMonthViewing", moment(current).format('YYYY-MM-DD'))
    }
    goToSeasonStartDate(seasonStartDate) {
        //console.log("hhhhh", seasonStartDate)
        this.myCalendar.fullCalendar('changeView', this.calenderActiveView, moment(seasonStartDate).format('YYYY-MM-DD'))
        this.getTile();
        var current = this.myCalendar.fullCalendar('getDate')
        //console.log("Current Date " + moment(current).format('YYYY-MM-DD'))
        localStorage.setItem("currentMonthViewing", moment(current).format('YYYY-MM-DD'))
    }
    newEventClicked() {
        var current = this.myCalendar.fullCalendar('getDate')
        //console.log("Current Date " + moment(current).format('YYYY-MM-DD'))
        localStorage.setItem("currentMonthViewing", moment(current).format('YYYY-MM-DD'))
    }
    /*this function is set value title, calender date view,
      change next month, previous month nad call the getTitle().
      This function fired at <,> ,Today button clicking time
     */
    nextPrevfunc(view) {
        // if (view != 'today') {
        //     this.calenderActiveView = view;
        // }
        this.setScroll();
        this.myCalendar.fullCalendar(view);
        this.getTile();
    }

    getTile() {
        if (this.myCalendar) {
            var titleObj = this.myCalendar.fullCalendar('getView');
            this.calenderTitle = titleObj['title'];


        }
        else {
            this.calenderTitle = moment(new Date()).format('MMMM YYYY')
        }
    }
    /*
        This function is fired at click the button all, live, draft
     */
    changeFilter(param) {
        //console.log(param);
        this.calenderFilterView = param;
        var current = this.myCalendar.fullCalendar('getDate')
        //console.log("Current Date " + moment(current).format('YYYY-MM-DD'))
        localStorage.setItem("currentMonthViewing", moment(current).format('YYYY-MM-DD'))
        if (param == 'all') {
            this.router.navigate(['Calendar']);
        } else if (param == 'live') {
            this.router.navigate(['Calendarlive/' + param]);
        } else {
            this.router.navigate(['Calendardraft/' + param]);
        }
        //    location.reload();
    }

    /*
        when ever any calender in event it navigate to event_details page
        in this pass the id this page to event details page
     */
    calenderEventClick(data) {
        //console.log('data obj', data);
        //console.log('data', this.totalEvents);
        let selObj = _.findWhere(this.totalEvents, { _id: data.id });
        //console.log('select obj', selObj);
        delete data.source;
        var myObj = new Object();
        data.reference = myObj
        this.router.navigate(['eventDetail/' + data.id], { queryParams: { date: data.start.startOf('day') } });
    }
    onCalendarInit(initialized: boolean) {
        //console.log('Calendar initialized');
        this.getTile()
        if (localStorage.getItem("calendarActiveView")) {
            this.changeCalendarView(localStorage.getItem("calendarActiveView"))
            //localStorage.removeItem("calendarActiveView")
        }
    }

}