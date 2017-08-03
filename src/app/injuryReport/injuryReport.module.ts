import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {InjuryReportComponent} from '../injuryReport/injuryReport';
import {InjuryReportRoutes} from '../injuryReport/injuryReport.routing';
import { FormsModule } from '@angular/forms';
import {MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule
    ,MdSelectModule , MdTabsModule , MdDialogModule , MdRadioModule , MdTooltipModule , MdCheckboxModule , MdSnackBarModule} from '@angular/material';
import { CommonModule } from '@angular/common';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { DatepickerModule } from 'angular2-material-datepicker';

@NgModule({
    imports : [
        RouterModule.forChild(InjuryReportRoutes),
        FormsModule,
        MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule , MdTabsModule
        ,CommonModule , NgxDatatableModule , DatepickerModule , MdDialogModule , MdRadioModule , MdTooltipModule , MdCheckboxModule, MdSnackBarModule
    ],
    declarations:  [InjuryReportComponent],
    entryComponents : []
})


export class InjuryReportModule {}