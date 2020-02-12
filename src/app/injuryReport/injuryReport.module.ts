import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { InjuryReportComponent } from '../injuryReport/injuryReport';
import { InjuryReportRoutes } from '../injuryReport/injuryReport.routing';
import { FormsModule } from '@angular/forms';
import {
    MatInputModule, MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule
    , MatSelectModule, MatTabsModule, MatDialogModule, MatRadioModule, MatTooltipModule, MatCheckboxModule, MatSnackBarModule
} from '@angular/material';
import { CommonModule } from '@angular/common';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
// import { DatepickerModule } from 'angular2-material-datepicker';

@NgModule({
    imports: [
        RouterModule.forChild(InjuryReportRoutes),
        FormsModule,
        MatInputModule, MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule, MatSelectModule, MatTabsModule
        , CommonModule, NgxDatatableModule,
        // DatepickerModule,
        MatDialogModule, MatRadioModule, MatTooltipModule, MatCheckboxModule, MatSnackBarModule
    ],
    declarations: [InjuryReportComponent],
    entryComponents: []
})


export class InjuryReportModule { }