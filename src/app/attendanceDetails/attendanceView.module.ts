
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AttendanceViewRoutes } from './attendanceView.routing';
import { AttendanceView } from './attendanceView';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { CoreModule } from '../core.module';
import { CommonModule } from '@angular/common';
import {
    MatTabsModule, MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule, MatTooltipModule
    , MatCheckboxModule
} from '@angular/material'
// import { DatepickerModule } from 'angular2-material-datepicker';
// import { NgxMyDatePickerModule } from 'ngx-mydatepicker';

@NgModule({
    imports: [RouterModule.forChild(AttendanceViewRoutes), CoreModule, CommonModule, MatTabsModule, NgxDatatableModule, MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule, MatTooltipModule
        , MatCheckboxModule,
        // DatepickerModule, NgxMyDatePickerModule
    ],
    declarations: [AttendanceView]
})
export class AttendanceViewModule {

}