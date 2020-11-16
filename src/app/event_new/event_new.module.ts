import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  MdTabsModule, MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule, MdTooltipModule
  , MdCheckboxModule
} from '@angular/material';
import { FlexLayoutModule } from '@angular/flex-layout';
import { CoreModule } from 'app/core.module';
import { ChartsModule } from 'ng2-charts/ng2-charts';
import { DatepickerModule } from 'angular2-material-datepicker';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { FormsModule } from '@angular/forms';
import { Event_newComponent } from './event_new';
import { Event_newRoutes } from './event_new.routing';
import { ExpansionPanelsModule } from 'ng2-expansion-panels';
import { TimepickerModule } from 'ngx-bootstrap/timepicker';
import { NgxMyDatePickerModule } from 'ngx-mydatepicker';
import { DatetimePopupModule } from 'ngx-bootstrap-datetime-popup';
import { QuillEditorModule } from 'ngx-quill-editor'; @NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(Event_newRoutes),
    MdIconModule,
    MdCardModule, MdTabsModule, MdCheckboxModule, MdTooltipModule,
    MdButtonModule,
    MdListModule,
    MdProgressBarModule,
    MdMenuModule,
    ChartsModule,
    NgxDatatableModule,
    FlexLayoutModule,
    CoreModule,
    DatepickerModule,
    FormsModule,
    ExpansionPanelsModule,
    TimepickerModule.forRoot(),
    NgxMyDatePickerModule.forRoot(),
    DatetimePopupModule.forRoot(),
    QuillEditorModule


  ],
  declarations: [Event_newComponent]
})

export class Event_newsModule { }
