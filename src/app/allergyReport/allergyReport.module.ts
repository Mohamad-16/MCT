
import { NgModule } from "@angular/core";
import { RouterModule } from '@angular/router';
import { AllergyReport } from "./allergyReport";
import { AllergyReportRouting } from "./allergyReport.routing";
import { FormsModule } from '@angular/forms';
import {
    MdInputModule, MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule
    , MdSelectModule, MdTabsModule, MdDialogModule, MdRadioModule, MdTooltipModule, MdCheckboxModule, MdSnackBarModule
} from '@angular/material';
import { CommonModule } from '@angular/common';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { DatepickerModule } from 'angular2-material-datepicker';
import { CoreModule } from "../core.module";
import { LightboxModule } from 'angular2-lightbox';
@NgModule({
    imports: [
        RouterModule.forChild(AllergyReportRouting),
        FormsModule,
        MdInputModule, MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule, MdSelectModule, MdTabsModule
        , CommonModule, NgxDatatableModule, DatepickerModule, MdDialogModule, MdRadioModule, MdTooltipModule, MdCheckboxModule, MdSnackBarModule, CoreModule, LightboxModule
    ],
    declarations: [AllergyReport],
    entryComponents: []
})
export class AllergyReportModule {

}