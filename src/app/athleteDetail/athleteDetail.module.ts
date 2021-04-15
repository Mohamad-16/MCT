import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AthleteDetailRoutes } from './athleteDetail.routing';
import { AthleteDetailComponent } from './athleteDetail';
import { FormsModule } from '@angular/forms';
import {
    MdInputModule, MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule
    , MdSelectModule, MdTabsModule, MdDialogModule, MdRadioModule, MdTooltipModule, MdCheckboxModule, MdSnackBarModule
} from '@angular/material';
import { CommonModule } from '@angular/common';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { DatepickerModule } from 'angular2-material-datepicker';
import { CoreModule } from "../core.module";
import { Ng2AutoCompleteModule } from 'ng2-auto-complete';
import { NgxMyDatePickerModule } from 'ngx-mydatepicker';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { LightboxModule } from 'angular2-lightbox';
import { SharedModule } from 'app/shared/shared.module';
@NgModule({
    imports: [
        RouterModule.forChild(AthleteDetailRoutes),
        FormsModule,
        MdInputModule, MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule, MdSelectModule, MdTabsModule
        , CommonModule, NgxDatatableModule, DatepickerModule, MdDialogModule, MdRadioModule, MdTooltipModule, MdCheckboxModule, MdSnackBarModule,
        Ng2AutoCompleteModule, CoreModule, NgxMyDatePickerModule.forRoot(), LightboxModule,
        BsDatepickerModule.forRoot()
    ],
    declarations: [AthleteDetailComponent],
    entryComponents: [],
})

export class AthleteDetailModule { }