import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {NewTeamComponent} from '../newTeam/newTeam';
import {NewTeamRoutes} from '../newTeam/newTeam.routing';
import {CoreModule} from '../core.module';
import { FormsModule } from '@angular/forms';
import {MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule
    ,MdSelectModule , MdTabsModule , MdDialogModule , MdRadioModule , MdTooltipModule , MdCheckboxModule , MdSnackBarModule} from '@angular/material';
import { CommonModule } from '@angular/common';
import { DatepickerModule } from 'angular2-material-datepicker';
import { Ng2AutoCompleteModule } from 'ng2-auto-complete';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';


@NgModule({
    imports : [
        RouterModule.forChild(NewTeamRoutes),NgxDatatableModule,
        FormsModule,
        MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule , MdTabsModule
        ,CommonModule  , DatepickerModule , MdDialogModule , MdRadioModule , MdTooltipModule , MdCheckboxModule, MdSnackBarModule , Ng2AutoCompleteModule,
        CoreModule
    ],
    declarations:  [NewTeamComponent]
})


export class NewTeamModule {}