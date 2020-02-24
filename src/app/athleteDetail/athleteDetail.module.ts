import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AthleteDetailRoutes } from './athleteDetail.routing';
import { AthleteDetailComponent } from './athleteDetail';
import { FormsModule } from '@angular/forms';
import {
    MatInputModule, MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule
    , MatSelectModule, MatTabsModule, MatDialogModule, MatRadioModule, MatTooltipModule, MatCheckboxModule, MatSnackBarModule
} from '@angular/material';
import { CommonModule } from '@angular/common';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { DatepickerModule } from 'angular2-material-datepicker';
import { CoreModule } from "../core.module";
import { Ng2AutoCompleteModule } from 'ng2-auto-complete';
import { NgxMyDatePickerModule } from 'ngx-mydatepicker';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { LightboxModule } from 'angular2-lightbox';
@NgModule({
    imports: [
        RouterModule.forChild(AthleteDetailRoutes),
        FormsModule,
        MatInputModule, MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule, MatSelectModule, MatTabsModule
        , CommonModule, NgxDatatableModule, DatepickerModule, MatDialogModule, MatRadioModule, MatTooltipModule, MatCheckboxModule, MatSnackBarModule,
        Ng2AutoCompleteModule, CoreModule, NgxMyDatePickerModule.forRoot(), LightboxModule,
        BsDatepickerModule.forRoot()
    ],
    declarations: [AthleteDetailComponent],
    entryComponents: [],
})

export class AthleteDetailModule { }