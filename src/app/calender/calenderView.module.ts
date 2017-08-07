import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CalenderViewRoutes } from './calenderView.routin';
import { CalenderView } from './calenderView';
import {CalendarComponent} from "angular2-fullcalendar/src/calendar/calendar";
//import {CoreModule} from "../core.module";


@NgModule({
    imports : [
        RouterModule.forChild(CalenderViewRoutes),
        CalendarComponent
    ],
    declarations: [ CalenderView ]
})

export class CalenderViewModule {}