
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AttendanceViewRoutes } from './attendanceView.routing';
import { AttendanceView } from './attendanceView';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { CoreModule } from '../core.module';
import { CommonModule } from '@angular/common';
import {
    MdTabsModule, MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule, MdTooltipModule
    , MdCheckboxModule
} from '@angular/material'
import { DatepickerModule } from 'angular2-material-datepicker';
import { NgxMyDatePickerModule } from 'ngx-mydatepicker';

@NgModule({
    imports: [RouterModule.forChild(AttendanceViewRoutes), CoreModule, CommonModule, MdTabsModule, NgxDatatableModule, MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule, MdTooltipModule
        , MdCheckboxModule, DatepickerModule, NgxMyDatePickerModule,],
    declarations: [AttendanceView]
})
export class AttendanceViewModule {

}