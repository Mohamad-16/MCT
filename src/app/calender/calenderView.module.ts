import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CalenderViewRoutes } from './calenderView.routin';
import { CalenderView } from './calenderView';
import {CoreModule} from "../core.module";
import {CalendarModule} from "ap-angular2-fullcalendar";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {  MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule , MdDialogModule , MdChipsModule,
    MdInputModule, MdRadioModule , MdTooltipModule , MdTabsModule , MdCheckboxModule , MdAutocompleteModule, MdDialog, MdDialogRef, MdDialogConfig, MD_DIALOG_DATA } from '@angular/material';


@NgModule({
    imports : [
        FormsModule,RouterModule.forChild(CalenderViewRoutes) , CoreModule , CalendarModule, CommonModule,MdIconModule,
        MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule , MdDialogModule , MdChipsModule,
        MdTooltipModule
    ],
    declarations: [ CalenderView]
})

export class CalenderViewModule {}