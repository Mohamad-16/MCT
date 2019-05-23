import { Component, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import * as moment from 'moment';
import * as _ from 'underscore';
import { CalendarComponent } from "ap-angular2-fullcalendar";
import { CalenderService } from '../services/calenderService';
import { SettingService } from '../services/settingService';
import * as $ from 'jquery';
import { ErrorshowService } from '../services/error_show.service';


@Component({
    selector: 'calenderView',
    templateUrl: './calenderView.html',
    styleUrls: ['./calenderView.scss']
})

export class CalenderView {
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
    @ViewChild(CalendarComponent) myCalendar: CalendarComponent;
    constructor(private SettingService: SettingService, private route: ActivatedRoute, private CalenderService: CalenderService, private router: Router, private ErrorshowService: ErrorshowService) {
        this.onInit()
        this.SettingService.getCalenderSetting().subscribe(
            data => {
                this.categoryList = [];
                console.log('gettting response date', data.result);
                data.result.forEach(element => {
                    let obj = {
                        label: element.name,
                        id: element.id
                    }
                    this.categoryList.push(obj);

                });
            }, err => {

            })
        this.logAmplitudeEvent('ADMIN_CALENDER_VIEW');
    }

    onInit() {
        this.showCalenderPage = false;
        var reqObj;
        if (localStorage.getItem('changeFilter')) {
            this.selectedCategory = localStorage.getItem('changeFilter');
        }
        this.route.params.subscribe(params =>
            this.param = params.param);
        console.log('para income', this.param);
        if (this.param) {
            this.calenderFilterView = this.param;
            // this.CalenderService.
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
                            ]
                        }
                    };
            }
            if (localStorage.getItem('changeFilter')) {
                let obj = {
                    "key": "type._id",
                    "value": localStorage.getItem('changeFilter')
                }
                console.log('value filtesr', reqObj.filters);
                reqObj.filters.valueFilters.push(obj);
            }
        } else {
            this.calenderFilterView = 'all';

            reqObj =
                {
                    "filters": {
                        "type": "RANGE",
                        "rangeFilter": [
                            {
                                "key": "activeDates",
                                "value": {
                                    // "from": moment(2000-1-1).format('YYYY-MM-DD')+'T00:00:00.000Z',
                                    // "to":  moment().format('YYYY-MM-DD')+'T00:00:00.000Z'
                                }
                            }
                        ]
                    }
                };
            if (localStorage.getItem('changeFilter')) {
                let obj = {
                    "key": "type._id",
                    "value": localStorage.getItem('changeFilter')
                }
                console.log('value filtesr', reqObj.filters);
                reqObj.filters.type = "BOTH";
                reqObj.filters['valueFilters'] = [];
                reqObj.filters.valueFilters.push(obj);
            }
        }
        this.getCalenderList(reqObj);
    }
    //log amplitude event 
    logAmplitudeEvent(eventName): void {
        let amplitudeData = {
            eventName: eventName,
            eventProperties: {}
        }
        this.ErrorshowService.logAmplitudeEvent(amplitudeData);
    };

    formCalData(dateEvent, element, type) {
        let reqObj = {
            title: type ? element.tittle + " (Cancelled)" : element.tittle,
            start: moment(dateEvent).format('YYYY-MM-DD') + 'T' + moment(element.timeFrom, "hh:mm A").format("HH:mm"),//element.timeFrom.split(' ')[1] == "PM" ? moment(moment(new Date(dateEvent)).format('YYYY-MM-DD') + 'T' + sTime).add(12, 'hours') : moment(moment(new Date(dateEvent)).format('YYYY-MM-DD') + 'T' + sTime),
            end: moment(dateEvent).format('YYYY-MM-DD') + 'T' + moment(element.timeTo, "hh:mm A").format("HH:mm"),//element.timeFrom.split(' ')[1] == "PM" ? moment(moment(new Date(dateEvent)).format('YYYY-MM-DD') + 'T' + eTime).add(12, 'hours') : moment(moment(new Date(dateEvent)).format('YYYY-MM-DD') + 'T' + eTime),
            id: element._id,
            type: element.type[0].name,
            color: element.type[0].colorCoede
        };

        this.calenderEvents.push(reqObj);
        this.totalEvents.push(element);
    };
    callCategoryFilter(event) {
        console.log('event trigger heere', event);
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
        //location.reload();
    }
    getCalenderList(reqObj) {
        this.calenderEvents = [];
        this.totalEvents = [];
        this.CalenderService.getCalenderList(reqObj).subscribe(
            data => {
                let increaseCount = 0;
                console.log('final datas', data);
                if (data['result'].length == 0) {
                    this.showCalenderPage = true;
                    this.setCalendarOptions()
                }
                data['result'].forEach((element, item, array) => {
                    element.activeDates.forEach(dateEvent => {
                        increaseCount++;
                        if (element.cancellationDate && moment(dateEvent).isSameOrBefore(element.cancellationDate)) {
                            this.formCalData(dateEvent, element, true)
                        } else {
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
                this.showCalenderPage = true;
            }
        );
    }
    ngAfterContentInit() {
        setTimeout(() => {
            $('.mat-list-item').removeClass('open');  // remoce active class
            $('.Calendar_state').addClass('open');// add open class
        }, 100)
        // this.categoryList = [
        //     { label : 'All' , id : ''},
        //     { label : 'Teams', id: 'teams'},
        //     { label : 'Class' , id : 'class'},
        //     { label : 'Competition' , id : 'competition'},
        //     { label : 'Social' , id : 'social'}

        // ];
        this.localFilterArr = [];
        this.categoryfilter = '';
        //  this.localFilterArr['category'] = '';
        this.filterQuery = {};

        //this.setCalendarOptions()
        this.tog = true;
        //this.calenderTitle = moment(new Date()).format('MMMM YYYY');
        //this.colorSettingEvent();

        /* event of the calender data */
        // this.calendarOptions['events'] = [
        //     {
        //         title: 'Class 1',
        //         start: moment().format('YYYY-MM-DD'),
        //         end: moment(moment().add(2, 'day')).format('YYYY-MM-DD'),
        //         id: 'E001',
        //         type: "teams"
        //     }
        // ];

    }

    setCalendarOptions() {
        var defaultDate = moment().format('YYYY-MM-DD')
        if (localStorage.getItem("currentMonthViewing")) {
            defaultDate = localStorage.getItem("currentMonthViewing")
            localStorage.removeItem("currentMonthViewing")
        }
        this.calendarOptions = {
            fixedWeekCount: false,
            defaultDate: defaultDate,
            editable: false,
            eventLimit: 5, // allow "more" link when too many events
            header: true,
            events: this.calenderEvents,
            eventClick: ((eve) => {
                var current = this.myCalendar.fullCalendar('getDate')
                console.log("Current Date " + moment(current).format('YYYY-MM-DD'))
                localStorage.setItem("currentMonthViewing", moment(current).format('YYYY-MM-DD'))
                this.calenderEventClick(eve);
            }),
        };
        this.colorSettingEvent();
    }
    colorSettingEvent(): void {
        console.log(this.calendarOptions['events']);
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
        this.calenderActiveView = view;
        localStorage.setItem("calendarActiveView", view)
        this.myCalendar.fullCalendar('changeView', view);
        this.getTile();
    }

    // this function takes the current view to today's date
    goToToday() {
        this.myCalendar.fullCalendar('changeView', this.calenderActiveView, new Date())
        this.getTile();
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
        console.log(param);
        this.calenderFilterView = param;
        if (param == 'all') {
            this.router.navigate(['Calendar']);
        } else if (param == 'live') {
            this.router.navigate(['Calendarlive/' + param]);
        } else {
            this.router.navigate(['Calendardraft/' + param]);
        }
        //    location.reload();
    }

    newEvent() {

    }
    /*
        when ever any calender in event it navigate to event_details page
        in this pass the id this page to event details page
     */
    calenderEventClick(data) {
        console.log('data obj', data);
        console.log('data', this.totalEvents);
        let selObj = _.findWhere(this.totalEvents, { _id: data.id });
        console.log('select obj', selObj);

        delete data.source;
        // console.log('cccc',check);
        var myObj = new Object();
        data.reference = myObj
        localStorage.setItem('currentEventData', JSON.stringify(selObj));
        // var strDate = data.start._i.toString().replace(/-/g,'');
        // var endDate = data.start._i.toString().replace(/-/g,'')
        this.router.navigate(['eventDetail/' + data.id]);
    }
    onCalendarInit(initialized: boolean) {
        console.log('Calendar initialized');
        this.getTile()
        if (localStorage.getItem("calendarActiveView")) {
            this.changeCalendarView(localStorage.getItem("calendarActiveView"))
            localStorage.removeItem("calendarActiveView")
        }
    }

}