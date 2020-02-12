import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NewInjuryReportComponent } from '../newInjuryReport/newInjuryReport';
import { NewInjuryReportRoutes } from '../newInjuryReport/newInjuryReport.routing';
import { FormsModule } from '@angular/forms';
import {
    MatInputModule, MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule
    , MatSelectModule, MatTabsModule, MatDialogModule, MatRadioModule, MatTooltipModule, MatCheckboxModule, MatSnackBarModule
} from '@angular/material';
import { CommonModule } from '@angular/common';
// import { DatepickerModule } from 'angular2-material-datepicker';
import { Ng2AutoCompleteModule } from 'ng2-auto-complete';

@NgModule({
    imports: [
        RouterModule.forChild(NewInjuryReportRoutes),
        FormsModule,
        MatInputModule, MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule, MatSelectModule, MatTabsModule
        , CommonModule,
        // DatepickerModule,
        MatDialogModule, MatRadioModule, MatTooltipModule, MatCheckboxModule, MatSnackBarModule, Ng2AutoCompleteModule
    ],
    declarations: [NewInjuryReportComponent],
    entryComponents: []
})


export class NewInjuryReportModule { }