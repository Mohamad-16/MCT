import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {NewInjuryReportComponent} from '../newInjuryReport/newInjuryReport';
import {NewInjuryReportRoutes} from '../newInjuryReport/newInjuryReport.routing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule
    ,MdSelectModule , MdTabsModule , MdDialogModule , MdRadioModule , MdTooltipModule , MdCheckboxModule , MdSnackBarModule, MdAutocompleteModule} from '@angular/material';
import { CommonModule } from '@angular/common';
import { DatepickerModule } from 'angular2-material-datepicker';
import { Ng2AutoCompleteModule } from 'ng2-auto-complete';

@NgModule({
    imports : [
        RouterModule.forChild(NewInjuryReportRoutes),
        FormsModule,
        MdAutocompleteModule,
        ReactiveFormsModule,
        MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule , MdTabsModule
        ,CommonModule  , DatepickerModule , MdDialogModule , MdRadioModule , MdTooltipModule , MdCheckboxModule, MdSnackBarModule , Ng2AutoCompleteModule
    ],
    declarations:  [NewInjuryReportComponent],
    entryComponents : []
})


export class NewInjuryReportModule {}