import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  MdTabsModule, MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule, MdTooltipModule
  , MdCheckboxModule, MdDialogModule
} from '@angular/material';
import { FlexLayoutModule } from '@angular/flex-layout';
import { CoreModule } from 'app/core.module';
import { ChartsModule } from 'ng2-charts/ng2-charts';
import { DatepickerModule } from 'angular2-material-datepicker';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DashboardComponent } from './dashboard.component';
import { DashboardRoutes } from './dashboard.routing';
import { DropdownMultiselectModule } from 'ng2-dropdown-multiselect';
import { VgCoreModule } from 'videogular2/core';
import { VgControlsModule } from 'videogular2/controls';
import { VgOverlayPlayModule } from 'videogular2/overlay-play';
import { VgBufferingModule } from 'videogular2/buffering';
import { Select2Component } from 'angular-select2-component';
import { LightboxModule } from 'angular2-lightbox';
//import { Autosize } from 'angular2-autosize';
import { SafePipe } from '../safe.pipe';
import { ImageViewerModule } from "ngx-image-viewer";
import { ReadMoreModule } from '../read-more/read-more.module';
import { InfiniteScrollModule } from 'angular2-infinite-scroll';
@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(DashboardRoutes),
    MdIconModule,
    MdCardModule, MdTabsModule, MdCheckboxModule, MdTooltipModule,
    MdButtonModule,
    MdListModule,
    MdDialogModule,
    MdProgressBarModule,
    MdMenuModule,
    ChartsModule,
    NgxDatatableModule,
    FlexLayoutModule,
    CoreModule,
    DropdownMultiselectModule,
    DatepickerModule,
    FormsModule,
    ReactiveFormsModule,
    VgCoreModule,
    VgControlsModule,
    VgOverlayPlayModule,
    VgBufferingModule,
    LightboxModule,
    ReadMoreModule,
    ImageViewerModule.forRoot(),
    InfiniteScrollModule

  ],
  declarations: [DashboardComponent,
    Select2Component,
    // SafePipe
    //      Autosize
  ]
})

export class DashboardModule { }
