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
            // ,
            // dayRender: function (date, cell) {
            //     console.log(date, cell);
            //     var today = new Date();
            //     console.log(date == today);
            //     //console.log(date.getDate() , today.getDate());
            //     // if(date.getDate() === today.getDate()) {
            //     //     cell.css("background-color", "red");
            //     // }
            // }
        };
        /* event of the calender data */
        this.calendarOptions['events'] = [
            {
                title: 'Class 1',
                start: moment().format('YYYY-MM-DD'),
                end: moment(moment().add(2, 'day')).format('YYYY-MM-DD'),
                id: 'E001',
                type: "teams"
            },
            {
                title:'Walt Disney World Resort Competitions',
                start: moment(new Date('11/03/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/03/2017')).add(3, 'day')).format('YYYY-MM-DD'),
                id: 'E002',
                type:"class"
            },
            {
                title:'Outlaws Edge - All Star Cheer & Dance Competitions for fundraising',
                start: moment(new Date('11/03/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/03/2017')).add(0, 'day')).format('YYYY-MM-DD'),
                id: 'E003',
                type:"competition"
            },
            {
                title:'Outlaws Edge - All Star Cheer & Dance Competitions for fundraising',
                start: moment(new Date('11/06/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/06/2017')).add(2, 'day')).format('YYYY-MM-DD'),
                id: 'E004',
                type:'social'
            },
            {
                title:'Universal Cheerleaders Event',
                start: moment(new Date('11/09/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/09/2017')).add(2, 'day')).format('YYYY-MM-DD'),
                id: 'E005',
                type:"class"
            },
            {
                title:'National Cheerleaders Event',
                start: moment(new Date('11/15/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/15/2017')).add(1, 'day')).format('YYYY-MM-DD'),
                id: 'E006',
                type:"competition"
            },
            {
                title:'National Dance Alliance events',
                start: moment(new Date('11/16/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/16/2017')).add(3, 'day')).format('YYYY-MM-DD'),
                id: 'E007',
                type:"class"
            },
            {
                title:'The Summit - Outlaws Edge All Star Cheer & Dance Competitions',
                start: moment(new Date('11/20/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/20/2017')).add(2, 'day')).format('YYYY-MM-DD'),
                id: 'E008',
                type: "teams"
            },
            {
                title:'All Star Challenge - Outstanding Achievement Awards',
                start: moment(new Date('11/24/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/24/2017')).add(3, 'day')).format('YYYY-MM-DD'),
                id: 'E009',
                type:"competition"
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
                id: 'E011',
                type:"class"
            },
            {
                title:'Australian Cheerleaders Association - Championship',
                start: moment(new Date('11/29/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/29/2017')).add(2, 'day')).format('YYYY-MM-DD'),
                id: 'E013',
                type:'social'
            },
            {
                title:'American Cheer Power - Tour',
                start: moment(new Date('11/30/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/30/2017')).add(1, 'day')).format('YYYY-MM-DD'),
                id: 'E014',
                type:"competition"
            },

            {
                title:'Australian Cheerleaders Association - Championship',
                start: moment(new Date('12/01/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/01/2017')).add(1, 'day')).format('YYYY-MM-DD'),
                id: 'E015',
                type:'social'
            },
            {
                title:'Athletic Championships @ Sydney ',
                start: moment(new Date('12/03/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/03/2017')).add(1, 'day')).format('YYYY-MM-DD'),
                id: 'E016',
                type:"competition"
            },
            {
                title:'Cheerlebrity’18',
                start: moment(new Date('12/05/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/05/2017')).add(1, 'day')).format('YYYY-MM-DD'),
                id: 'E017',
                type:"competition"
            },
            {
                title:'Cheersport 1993 - Largest National Event ',
                start: moment(new Date('11/06/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/06/2017')).add(2, 'day')).format('YYYY-MM-DD'),
                id: 'E018',
                type:'social'
            },
            {
                title:'COA Cheer & Dance - 25th year Celebration',
                start: moment(new Date('12/10/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/10/2017')).add(1, 'day')).format('YYYY-MM-DD'),
                id: 'E019',
                type:'social'
            },
            {
                title:'Coastal Cheer & Dance - Challenge yourself',
                start: moment(new Date('12/11/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/11/2017')).add(1, 'day')).format('YYYY-MM-DD'),
                id: 'E020',
                type:"competition"
            },
            {
                title:'Encore Championship @ Singapore',
                start: moment(new Date('11/13/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('11/13/2017')).add(2, 'day')).format('YYYY-MM-DD'),
                id: 'E021',
                type:"class"
            },
            {
                title: 'GLCC Events @ KL,Malaysia ',
                start: moment(new Date('12/14/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/14/2017')).add(1, 'day')).format('YYYY-MM-DD'),
                id: 'E022',
                type:"class"
            },
            {
                title:'The Groove Experience - two-day championships',
                start: moment(new Date('12/18/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/18/2017')).add(3, 'day')).format('YYYY-MM-DD'),
                id: 'E023',
                type:'social'
            },
            {
                title:'JAMfest Events @ Louisville, KY ',
                start: moment(new Date('12/20/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/20/2017')).add(1, 'day')).format('YYYY-MM-DD'),
                id: 'E024',
                type:"class"
            },
            {
                title:'LIVE! Cheer & Dance Events -  @ Louisville, KY',
                start: moment(new Date('12/22/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/22/2017')).add(2, 'day')).format('YYYY-MM-DD'),
                id: 'E025',
                type:"competition"
            },
            {
                title:'One Up Championship',
                start: moment(new Date('12/24/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/24/2017')).add(1, 'day')).format('YYYY-MM-DD'),
                id: 'E026',
                type:'social'
            },
            {
                title:'Spirit Festival - Connecticut’s 2-Day cheer & dance Nationals',
                start: moment(new Date('12/26/2017')).format('YYYY-MM-DD'),
                end: moment(moment(new Date('12/26/2017')).add(2, 'day')).format('YYYY-MM-DD'),
                id: 'E027',
                type: "teams",
            }
        ];
        this.tog = true;
        this.calenderTitle = moment(new Date()).format('MMMM YY');
        this.colorSettingEvent();
    }
    colorSettingEvent(): void {
        console.log(this.calendarOptions['events']);
        for(var i = 0 ;i < this.calendarOptions['events'].length; i++){
            if(this.calendarOptions['events'][i].type == 'teams'){
                this.calendarOptions['events'][i].backgroundColor = 'DodgerBlue';
            }else if(this.calendarOptions['events'][i].type == 'class') {
                this.calendarOptions['events'][i].backgroundColor = 'SlateBlue';
            }else if(this.calendarOptions['events'][i].type == 'competition'){
                this.calendarOptions['events'][i].backgroundColor = 'Violet';
            }else if(this.calendarOptions['events'][i].type == 'competition'){
                this.calendarOptions['events'][i].backgroundColor = 'Tomato';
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
                'overflow-y': 'auto'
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
       }

    newEvent(){

    }
    /*
        when ever any calender in event it navigate to event_details page
        in this pass the id this page to event details page
     */
    calenderEventClick(data){
        console.log('data' , data);
        var strDate = data.start._i.toString().replace(/-/g,'');
        var endDate = data.end._i.toString().replace(/-/g,'')
        this.router.navigate(['eventDetail/'+data.id+strDate+endDate]);
    }

    onCalendarInit(initialized: boolean) {
        console.log('Calendar initialized');
    }

}