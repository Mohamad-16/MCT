import {Component,  ViewChild} from '@angular/core';
import { Router,ActivatedRoute } from '@angular/router';
import * as moment from 'moment';
import * as _ from 'underscore';
import {CalendarComponent} from "ap-angular2-fullcalendar";
import { CalenderService } from '../services/calenderService';
import * as $ from 'jquery';


@Component({
    selector : 'calenderView',
    templateUrl : './calenderView.html',
    styleUrls : ['./calenderView.scss']
})

export class CalenderView {
    showCalenderPage = false;
    calenderEvents = [];
    totalEvents = [];
    events: any;
    tog : boolean = false;
    calendarOptions : any;
    calenderTitle : string;
    btn_calenderViews : any;
    calenderActiveView : string = 'month';
    calenderFilterView : string = 'all';
    categoryList : any;
    filterQuery : any;
    localFilterArr : any;
    categoryfilter : any;
    selectedValue: any;
    param:any;
    @ViewChild(CalendarComponent) myCalendar: CalendarComponent;
    constructor(private route: ActivatedRoute,private CalenderService:CalenderService, private router: Router){
        var reqObj;
        this.route.params.subscribe(params =>
            this.param = params.param);
            console.log('para income',this.param);
        if (this.param) {
            this.calenderFilterView = this.param;
                // this.CalenderService.
                if(this.param == 'live') {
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
                        //   "rangeFilter": [
                        //     {
                        //       "key": "activeDates",
                        //       "value": {
                        //         "from": moment(2000-1-1).format('YYYY-MM-DD')+'T00:00:00.000Z',
                        //         "to":  moment().format('YYYY-MM-DD')+'T00:00:00.000Z'
                        //       }
                        //     }
                        //   ]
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
                        //   ,
                        //   "rangeFilter": [
                        //     {
                        //       "key": "activeDates",
                        //       "value": {
                        //         "from": moment(2000-1-1).format('YYYY-MM-DD')+'T00:00:00.000Z',
                        //         "to":  moment().format('YYYY-MM-DD')+'T00:00:00.000Z'
                        //       }
                        //     }
                        //   ]
                        }
                };  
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
        };         }
     
        this.CalenderService.getCalenderList(reqObj).subscribe(
            data=>{
                let increaseCount = 0;
                console.log('final datas',data);
                if(data['result'].length == 0) {
                    this.showCalenderPage = true;   
                }
                data['result'].forEach((element,item,array) => {
                    element.activeDates.forEach(dateEvent => {
                        let reqObj = {
                            title:element.tittle,
                            start: moment(new Date(dateEvent)).format('YYYY-MM-DD'),
                            end: moment(new Date(dateEvent)).format('YYYY-MM-DD'),
                            id:element._id,
                            type: element.type[0].name,
                            color: element.type[0].colorCoede
                           };
                           increaseCount++;
                           this.calenderEvents.push(reqObj);
                           this.totalEvents.push(element);
                           if(array.length == increaseCount) {
                               this.showCalenderPage = true;   
                           }
                    });
                  
                });
            },
            err=>{
                this.showCalenderPage = true;
            }
        );
    }

    ngAfterContentInit(){
        setTimeout(()=>{
            $('.mat-list-item').removeClass('open');  // remoce active class
            $('.Calendar_state').addClass('open');// add open class
        },100)
        this.categoryList = [
            { label : 'All' , id : ''},
            { label : 'Teams', id: 'teams'},
            { label : 'Class' , id : 'class'},
            { label : 'Competition' , id : 'competition'},
            { label : 'Social' , id : 'social'}

        ];
        this.localFilterArr = [];
        this.categoryfilter = '';
      //  this.localFilterArr['category'] = '';
        this.filterQuery = {};
 
            this.calendarOptions = {
                // height: '100px',
                fixedWeekCount : false,
                defaultDate: moment().format('YYYY-MM-DD'),
                editable: false,
                eventLimit: false, // allow "more" link when too many events
                // header: false,
                header: true,
                events: this.calenderEvents,
                /* when ever click any call the calenderEventClick function */
                eventClick : ((eve)=>{
                    this.calenderEventClick(eve);
            })
            };
            this.tog = true;
            this.calenderTitle = moment(new Date()).format('MMMM YY');
            this.colorSettingEvent();
      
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
    colorSettingEvent(): void {
        console.log(this.calendarOptions['events']);
        for(var i = 0 ;i < this.calendarOptions['events'].length; i++){
            if(this.calendarOptions['events'][i].type == 'teams'){
                this.calendarOptions['events'][i].backgroundColor = this.calendarOptions['events'][i].color;
            }else if(this.calendarOptions['events'][i].type == 'class') {
                this.calendarOptions['events'][i].backgroundColor = this.calendarOptions['events'][i].color;
            }else if(this.calendarOptions['events'][i].type == 'competition'){
                this.calendarOptions['events'][i].backgroundColor = this.calendarOptions['events'][i].color;
            }else if(this.calendarOptions['events'][i].type == 'competition'){
                this.calendarOptions['events'][i].backgroundColor = this.calendarOptions['events'][i].color;
            }

        }
    }
    ngAfterViewInit(){
        this.setScroll();
    }

    /*
        This function used for set scroll for calender view
        It's in set .fc-view-container to set css properties
     */
    setScroll(){
        setTimeout(()=>{
            $('.fc-view-container').css({
                'overflow-y': 'hidden',
                'height': 'calc(100vh - 200px)',
                'border-radius': '10px'
            })
        },100);
    }
    scrollFunction(value): void {
        if(value == 'enter'){
            $('.fc-view-container').css({
                'overflow-y': 'hidden'
            })
        }else{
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
           this.setScroll();
           this.calenderActiveView = view;
           this.myCalendar.fullCalendar('changeView', view);
           this.getTile();
       }
    /*this function is set value title, calender date view,
      change next month, previous month nad call the getTitle().
      This function fired at <,> ,Today button clicking time
     */
       nextPrevfunc(view){
           if(view != 'today'){
               this.calenderActiveView = view;
           }
           this.setScroll();
           this.myCalendar.fullCalendar( view );
           this.getTile();
       }

       getTile(){
           var titleObj = this.myCalendar.fullCalendar( 'getView');
           this.calenderTitle = titleObj['title'];
       }
        /*
            This function is fired at click the button all, live, draft
         */
       changeFilter(param){
           console.log(param);
           this.calenderFilterView = param;
           if(param =='all'){
            this.router.navigate(['Calendar']);
           } else if(param =='live') {
            this.router.navigate(['Calendarlive/'+param]);
           } else {
            this.router.navigate(['Calendardraft/'+param]);
           }
        //    location.reload();
       }

    newEvent(){

    }
    /*
        when ever any calender in event it navigate to event_details page
        in this pass the id this page to event details page
     */
    calenderEventClick(data){
        console.log('data obj',data);
        console.log('data' , this.totalEvents);
        let selObj = _.findWhere(this.totalEvents,{_id:data.id});
        console.log('select obj' , selObj);

        delete data.source;
    // console.log('cccc',check);
          var myObj = new Object(); 
        data.reference = myObj
        localStorage.setItem('currentEventData',JSON.stringify(selObj));
        // var strDate = data.start._i.toString().replace(/-/g,'');
        // var endDate = data.start._i.toString().replace(/-/g,'')
        this.router.navigate(['eventDetail/'+data.id]);
    }
    onCalendarInit(initialized: boolean) {
        console.log('Calendar initialized');
    }

}