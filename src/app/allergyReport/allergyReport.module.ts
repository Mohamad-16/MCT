import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule } from "@angular/core";
import { RouterModule } from '@angular/router';
import { AllergyReport } from "./allergyReport";
import { AllergyReportRouting } from "./allergyReport.routing";
import { FormsModule } from '@angular/forms';
import {
    MatInputModule, MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule
    , MatSelectModule, MatTabsModule, MatDialogModule, MatRadioModule, MatTooltipModule, MatCheckboxModule, MatSnackBarModule
} from '@angular/material';
import { CommonModule } from '@angular/common';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { DatepickerModule } from 'angular2-material-datepicker';
import { CoreModule } from "../core.module";
import { LightboxModule } from 'ngx-lightbox';
@NgModule({
    imports: [
        BrowserAnimationsModule,
        RouterModule.forChild(AllergyReportRouting),
        FormsModule,
        , CommonModule, NgxDatatableModule, DatepickerModule, CoreModule, LightboxModule, MatInputModule, MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule
        , MatSelectModule, MatTabsModule, MatDialogModule, MatRadioModule, MatTooltipModule, MatCheckboxModule, MatSnackBarModule
    ],
    declarations: [AllergyReport],
    entryComponents: []
})
export class AllergyReportModule {

}