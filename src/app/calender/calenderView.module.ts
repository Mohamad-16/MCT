import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CalenderViewRoutes } from './calenderView.routin';
import { CalenderView } from './calenderView';
import {CalendarComponent} from "angular2-fullcalendar/src/calendar/calendar";
import {CoreModule} from "../core.module";


@NgModule({
    imports : [
        RouterModule.forChild(CalenderViewRoutes),
        CoreModule
    ],
    declarations: [ CalenderView, CalendarComponent ]
})

export class CalenderViewModule {}