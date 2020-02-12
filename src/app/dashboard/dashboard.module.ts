import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  MatTabsModule, MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule, MatTooltipModule
  , MatCheckboxModule, MatDialogModule
} from '@angular/material';
import { FlexLayoutModule } from '@angular/flex-layout';
import { CoreModule } from 'app/core.module';
import { ChartsModule } from 'ng2-charts/ng2-charts';
// import { DatepickerModule } from 'angular2-material-datepicker';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DashboardComponent } from './dashboard.component';
import { DashboardRoutes } from './dashboard.routing';
import { MomentModule } from 'angular2-moment';
import { DropdownMultiselectModule } from 'ng2-dropdown-multiselect';
// import { VgCoreModule } from 'videogular2/compiled/src/core';
// import { VgControlsModule } from 'videogular2/controls';
// import { VgOverlayPlayModule } from 'videogular2/overlay-play';
// import { VgBufferingModule } from 'videogular2/buffering';
import { Select2Component } from 'angular-select2-component';
import { LightboxModule } from 'angular2-lightbox';
//import { Autosize } from 'angular2-autosize';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(DashboardRoutes),
    MatIconModule,
    MatCardModule, MatTabsModule, MatCheckboxModule, MatTooltipModule,
    MatButtonModule,
    MatListModule,
    MatDialogModule,
    MatProgressBarModule,
    MatMenuModule,
    ChartsModule,
    NgxDatatableModule,
    FlexLayoutModule,
    CoreModule,
    DropdownMultiselectModule,
    // DatepickerModule,
    FormsModule,
    ReactiveFormsModule,
    MomentModule,
    // VgCoreModule,
    // VgControlsModule,
    // VgOverlayPlayModule,
    // VgBufferingModule,
    LightboxModule
  ],
  declarations: [DashboardComponent,
    Select2Component
    //      Autosize
  ]
})

export class DashboardModule { }
