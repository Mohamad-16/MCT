import {Component,  ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import * as moment from 'moment';
import {CalendarComponent} from "ap-angular2-fullcalendar";
import * as $ from 'jquery';


@Component({
    selector : 'calenderView',
    templateUrl : './calenderView.html',
    styleUrls : ['./calenderView.scss']
})

export class CalenderView {events: any;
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
    @ViewChild(CalendarComponent) myCalendar: CalendarComponent;
    constructor(private router: Router){

    }

    ngOnInit(){
        setTimeout(()=>{
            $('.mat-list-item').removeClass('open');  // remoce active class
            $('.Calendar_state').addClass('open');// add open class
        },100)
        this.categoryList = [
            { label : 'All' , id : ''},
            { label : 'teams', id: 'teams'},
            { label : 'class' , id : 'basicWeek'},
            { label : 'competition' , id : 'competition'},
            { label : 'social' , id : 'competition'}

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
            events: [],
            /* when ever click any call the calenderEventClick function */
            eventClick : ((eve)=>{
                this.calenderEventClick(eve);
        })
        };
        /* event of the calender data */
        this.calendarOptions['events'] = [
            {
                title: 'Class 1',
                start: moment().format('YYYY-MM-DD'),
                end: moment(moment().add(2, 'day')).format('YYYY-MM-DD'),
                id: 'E001'
            },
            {
                title:'Walt Disney World Resort Competitions',
                start: moment(new Date('11/03/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/03/2017')).add(3, 'day')).format('YYYY-MM-DD'),
                id: 'E002'
            },
            {
                title:'Outlaws Edge - All Star Cheer & Dance Competitions for fundraising',
                start: moment(new Date('11/03/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/03/2017')).add(0, 'day')).format('YYYY-MM-DD'),
                id: 'E003'
            },
            {
                title:'Outlaws Edge - All Star Cheer & Dance Competitions for fundraising',
                start: moment(new Date('11/06/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/06/2017')).add(2, 'day')).format('YYYY-MM-DD'),
                id: 'E004'
            },
            {
                title:'Universal Cheerleaders Event',
                start: moment(new Date('11/09/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/09/2017')).add(2, 'day')).format('YYYY-MM-DD'),
                id: 'E005'
            },
            {
                title:'National Cheerleaders Event',
                start: moment(new Date('11/15/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/15/2017')).add(1, 'day')).format('YYYY-MM-DD'),
                id: 'E006'
            },
            {
                title:'National Dance Alliance events',
                start: moment(new Date('11/16/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/16/2017')).add(3, 'day')).format('YYYY-MM-DD'),
                id: 'E007'
            },
            {
                title:'The Summit - Outlaws Edge All Star Cheer & Dance Competitions',
                start: moment(new Date('11/20/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/20/2017')).add(2, 'day')).format('YYYY-MM-DD'),
                id: 'E008'
            },
            {
                title:'All Star Challenge - Outstanding Achievement Awards',
                start: moment(new Date('11/24/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/24/2017')).add(3, 'day')).format('YYYY-MM-DD'),
                id: 'E009'
            },
            {
                title:'Aussie’s Best - Championship Trophy',
                start: moment(new Date('11/25/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/25/2017')).add(2, 'day')).format('YYYY-MM-DD'),
                id: 'E010'
            },
            {
                title:'The Austrlian Championships - 2018',
                start: moment(new Date('11/27/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/27/2017')).add(1, 'day')).format('YYYY-MM-DD'),
                id: 'E011'
            },
            {
                title:'Australian Cheerleaders Association - Championship',
                start: moment(new Date('11/29/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/29/2017')).add(2, 'day')).format('YYYY-MM-DD'),
                id: 'E013'
            },
            {
                title:'American Cheer Power - Tour',
                start: moment(new Date('11/30/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/30/2017')).add(1, 'day')).format('YYYY-MM-DD'),
                id: 'E014'
            },

            {
                title:'Australian Cheerleaders Association - Championship',
                start: moment(new Date('12/01/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/01/2017')).add(1, 'day')).format('YYYY-MM-DD'),
                id: 'E015'
            },
            {
                title:'Athletic Championships @ Sydney ',
                start: moment(new Date('12/03/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/03/2017')).add(1, 'day')).format('YYYY-MM-DD'),
                id: 'E016'
            },
            {
                title:'Cheerlebrity’18',
                start: moment(new Date('12/05/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/05/2017')).add(1, 'day')).format('YYYY-MM-DD'),
                id: 'E017'
            },
            {
                title:'Cheersport 1993 - Largest National Event ',
                start: moment(new Date('11/06/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/06/2017')).add(2, 'day')).format('YYYY-MM-DD'),
                id: 'E018'
            },
            {
                title:'COA Cheer & Dance - 25th year Celebration',
                start: moment(new Date('12/10/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/10/2017')).add(1, 'day')).format('YYYY-MM-DD'),
                id: 'E019'
            },
            {
                title:'Coastal Cheer & Dance - Challenge yourself',
                start: moment(new Date('12/11/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/11/2017')).add(1, 'day')).format('YYYY-MM-DD'),
                id: 'E020'
            },
            {
                title:'Encore Championship @ Singapore',
                start: moment(new Date('11/13/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/13/2017')).add(2, 'day')).format('YYYY-MM-DD'),
                id: 'E021'
            },
            {
                title: 'GLCC Events @ KL,Malaysia ',
                start: moment(new Date('12/14/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/14/2017')).add(1, 'day')).format('YYYY-MM-DD'),
                id: 'E022'
            },
            {
                title:'The Groove Experience - two-day championships',
                start: moment(new Date('12/18/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/18/2017')).add(3, 'day')).format('YYYY-MM-DD'),
                id: 'E023'
            },
            {
                title:'JAMfest Events @ Louisville, KY ',
                start: moment(new Date('12/20/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/20/2017')).add(1, 'day')).format('YYYY-MM-DD'),
                id: 'E024'
            },
            {
                title:'LIVE! Cheer & Dance Events -  @ Louisville, KY',
                start: moment(new Date('12/22/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/22/2017')).add(2, 'day')).format('YYYY-MM-DD'),
                id: 'E025'
            },
            {
                title:'One Up Championship',
                start: moment(new Date('12/24/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/24/2017')).add(1, 'day')).format('YYYY-MM-DD'),
                id: 'E026'
            },
            {
                title:'Spirit Festival - Connecticut’s 2-Day cheer & dance Nationals',
                start: moment(new Date('12/26/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/26/2017')).add(2, 'day')).format('YYYY-MM-DD'),
                id: 'E027'
            }
        ];
        this.tog = true;
        this.calenderTitle = moment(new Date()).format('MMMM YY');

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
                'overflow-y': 'auto',
                'height': 'calc(100vh - 200px)'
            })
        },100);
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
       }

    newEvent(){

    }
    /*
        when ever any calender in event it navigate to event_details page
        in this pass the id this page to event details page
     */
    calenderEventClick(data){
        console.log('data' , data);
        this.router.navigate(['eventDetail/'+data.id]);
    }

    onCalendarInit(initialized: boolean) {
        console.log('Calendar initialized');
    }

}