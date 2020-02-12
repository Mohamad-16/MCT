import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NewAllergyReport } from "./newAllergyReport";
import { NewAllergyReportRouter } from "./newAllergyReport.router";
import { FormsModule } from '@angular/forms';
import {
    MatInputModule, MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule
    , MatSelectModule, MatTabsModule, MatDialogModule, MatRadioModule, MatTooltipModule, MatCheckboxModule, MatSnackBarModule
} from '@angular/material';
import { CommonModule } from '@angular/common';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
// import { DatepickerModule } from 'angular2-material-datepicker';
import { Ng2AutoCompleteModule } from 'ng2-auto-complete';
import { CoreModule } from "../core.module";
@NgModule({
    imports: [
        RouterModule.forChild(NewAllergyReportRouter),
        FormsModule,
        MatInputModule, MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule, MatSelectModule, MatTabsModule
        , CommonModule, NgxDatatableModule,
        // DatepickerModule,
        MatDialogModule, CoreModule, MatRadioModule, MatTooltipModule, MatCheckboxModule, MatSnackBarModule, Ng2AutoCompleteModule
    ],
    declarations: [NewAllergyReport],
    entryComponents: []
})


export class NewAllergyReportModule { }