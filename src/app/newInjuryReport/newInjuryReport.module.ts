import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {NewInjuryReportComponent} from '../newInjuryReport/newInjuryReport';
import {NewInjuryReportRoutes} from '../newInjuryReport/newInjuryReport.routing';
import { FormsModule } from '@angular/forms';
import {MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule
    ,MdSelectModule , MdTabsModule , MdDialogModule , MdRadioModule , MdTooltipModule , MdCheckboxModule , MdSnackBarModule} from '@angular/material';
import { CommonModule } from '@angular/common';
import { DatepickerModule } from 'angular2-material-datepicker';


@NgModule({
    imports : [
        RouterModule.forChild(NewInjuryReportRoutes),
        FormsModule,
        MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule , MdTabsModule
        ,CommonModule  , DatepickerModule , MdDialogModule , MdRadioModule , MdTooltipModule , MdCheckboxModule, MdSnackBarModule
    ],
    declarations:  [NewInjuryReportComponent],
    entryComponents : []
})


export class NewInjuryReportModule {}