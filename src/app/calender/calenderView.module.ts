import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CalenderViewRoutes } from './calenderView.routin';
import { CalenderView } from './calenderView';
import {CoreModule} from "../core.module";
import {CalendarModule} from "ap-angular2-fullcalendar";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {  MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule ,MatSelectModule , MatDialogModule , MatChipsModule,
    MatInputModule, MatRadioModule , MatTooltipModule , MatTabsModule , MatCheckboxModule , MatAutocompleteModule, MatDialog, MatDialogRef, MatDialogConfig, MAT_DIALOG_DATA } from '@angular/material';


@NgModule({
    imports : [
        FormsModule,RouterModule.forChild(CalenderViewRoutes) , CoreModule , CalendarModule, CommonModule,MatIconModule,
        MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule ,MatSelectModule , MatDialogModule , MatChipsModule,
        MatTooltipModule
    ],
    declarations: [ CalenderView]
})

export class CalenderViewModule {}