    import {Component,  ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import * as moment from 'moment';
//import {CalendarComponent} from "angular2-fullcalendar/src/calendar/calendar";
@Component({
    selector : 'calenderView',
    templateUrl : './calenderView.html',
    styleUrls : ['./calenderView.scss']
})

export class CalenderView {events: any;
    tog : boolean = false;
    calendarOptions : any;
    calenderTile : string;
    btn_calenderViews : any;
    calenderActiveView : string = 'month';
    calenderFilterView : string = 'all';
    categoryList : any;
    filterQuery : any;
    localFilterArr : any;
    categoryfilter : any;
    selectedValue: any;
  //  @ViewChild(CalendarComponent) myCalendar: CalendarComponent;
    constructor(private router: Router){

    }

    ngOnInit(){
        /*this.categoryList = [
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
            defaultDate: new Date(),
            editable: false,
            eventLimit: false, // allow "more" link when too many events
          /!*  header: {
                left: 'prev,next',
                center: 'title',
                right: 'today, month,agendaWeek,agendaDay,listWeek'
            },*!/
            events: []
        };
        this.calendarOptions['events'] = [
            {
                title: 'Current Date',
                start: new Date(),
                end : moment(new Date(), "DD-MM-YYYY").add('days', 5)
            },
            {
                title: 'Current 2',
                start: new Date(),
                end : moment(new Date(), "DD-MM-YYYY")
            }, {
                title: 'Current 3',
                start: new Date(),
                end : moment(new Date(), "DD-MM-YYYY").add('days', 3)
            },
            {
                title: 'Current 4',
                start: new Date(),
                end : moment(new Date(), "DD-MM-YYYY").add('days', 4)
            },
            {
                title: 'Current 5',
                start: new Date(),
                end : moment(new Date(), "DD-MM-YYYY").add('days', 5)
            },


        ];
        this.tog = true;
        this.calenderTile = moment(new Date()).format('MMMM YY');*/
    }
    ngAfterViewInit(){


    }

 /*   changeCalendarView(view) {
        this.calenderActiveView = view;
        this.myCalendar.fullCalendar('changeView', view);
        this.getTile();
    }
    nextPrevfunc(view){
        if(view == 'today'){
            this.calenderActiveView = view;
        }

        this.myCalendar.fullCalendar(view);
        this.getTile();
    }
    getTile(){
        var titleObj = this.myCalendar.fullCalendar('getView');
        this.calenderTile = titleObj['title'];
    }

    changeFilter(param){
        this.calenderFilterView = param;
    }*/

    newEvent(){

    }
}