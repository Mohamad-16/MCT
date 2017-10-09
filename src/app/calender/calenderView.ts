import {Component,  ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import * as moment from 'moment';
import {CalendarComponent} from "ap-angular2-fullcalendar";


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
        this.categoryList = [
            { label : 'All' , id : ''},
            { label : 'class' , id : 'basicWeek'},
            { label : 'competition' , id : 'competition'},
            { label : 'social' , id : 'competition'}
        ];
        this.localFilterArr = [];
        this.categoryfilter = '';
      //  this.localFilterArr['category'] = '';
        this.filterQuery = {};
        this.calendarOptions = {
            height: '100px',
            fixedWeekCount : false,
            defaultDate: moment().format('YYYY-MM-DD'),
            editable: false,
            eventLimit: false, // allow "more" link when too many events
            header: false,
            events: []
        };
        this.calendarOptions['events'] = [
            {
                title: 'Class 1',
                start: moment().format('YYYY-MM-DD'),
                end: moment(moment().add(2,'day')).format('YYYY-MM-DD')
            }


        ];
        this.tog = true;
        this.calenderTitle = moment(new Date()).format('MMMM YY');
    }
    ngAfterViewInit(){


    }

       changeCalendarView(view) {
           this.calenderActiveView = view;
           this.myCalendar.fullCalendar('changeView', view);
           this.getTile();
       }
       nextPrevfunc(view){
           if(view == 'today'){
               this.calenderActiveView = view;
           }

           this.myCalendar.fullCalendar( view );
           this.getTile();
       }

       getTile(){
           var titleObj = this.myCalendar.fullCalendar( 'getView');
           this.calenderTitle = titleObj['title'];
       }

       changeFilter(param){
           this.calenderFilterView = param;
       }

    newEvent(){

    }

    onCalendarInit(initialized: boolean) {
        console.log('Calendar initialized');
    }

}