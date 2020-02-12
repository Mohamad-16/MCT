import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  MatTabsModule, MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule, MatTooltipModule
  , MatCheckboxModule
} from '@angular/material';
import { FlexLayoutModule } from '@angular/flex-layout';
import { CoreModule } from 'app/core.module';
import { ChartsModule } from 'ng2-charts/ng2-charts';
// import { DatepickerModule } from 'angular2-material-datepicker';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { FormsModule } from '@angular/forms';
import { Event_newComponent } from './event_new';
import { Event_newRoutes } from './event_new.routing';
import { MomentModule } from 'angular2-moment';
import { ExpansionPanelsModule } from 'ng2-expansion-panels';
import { TimepickerModule } from 'ngx-bootstrap/timepicker';
// import { NgxMyDatePickerModule } from 'ngx-mydatepicker';
// import { DatetimePopupModule } from 'ngx-bootstrap-datetime-popup';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(Event_newRoutes),
    MatIconModule,
    MatCardModule, MatTabsModule, MatCheckboxModule, MatTooltipModule,
    MatButtonModule,
    MatListModule,
    MatProgressBarModule,
    MatMenuModule,
    ChartsModule,
    NgxDatatableModule,
    FlexLayoutModule,
    CoreModule,
    // DatepickerModule,
    FormsModule,
    MomentModule,
    ExpansionPanelsModule,
    TimepickerModule.forRoot(),
    // NgxMyDatePickerModule.forRoot(),
    // DatetimePopupModule.forRoot()


  ],
  declarations: [Event_newComponent]
})

export class Event_newsModule { }
