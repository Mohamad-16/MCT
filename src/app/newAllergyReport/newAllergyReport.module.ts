import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NewAllergyReport } from "./newAllergyReport";
import { NewAllergyReportRouter } from "./newAllergyReport.router";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
    MdInputModule, MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule
    , MdSelectModule, MdTabsModule, MdDialogModule, MdRadioModule, MdTooltipModule, MdCheckboxModule, MdSnackBarModule, MdAutocompleteModule
} from '@angular/material';
import { CommonModule } from '@angular/common';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { DatepickerModule } from 'angular2-material-datepicker';
import { Ng2AutoCompleteModule } from 'ng2-auto-complete';
import { CoreModule } from "../core.module";
@NgModule({
    imports: [
        RouterModule.forChild(NewAllergyReportRouter),
        FormsModule,
        ReactiveFormsModule,
        MdAutocompleteModule,
        MdInputModule, MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule, MdSelectModule, MdTabsModule
        , CommonModule, NgxDatatableModule, DatepickerModule, MdDialogModule, CoreModule, MdRadioModule, MdTooltipModule, MdCheckboxModule, MdSnackBarModule, Ng2AutoCompleteModule
    ],
    declarations: [NewAllergyReport],
    entryComponents: []
})


export class NewAllergyReportModule { }