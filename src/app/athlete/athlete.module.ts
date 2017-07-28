import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AthleteRoutes } from './athlete.routing';
import { AthleteComponent } from './athlete';
import { FormsModule } from '@angular/forms';
import {MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule , MdTabsModule , MdDialogModule , MdRadioModule,
    MdTooltipModule} from '@angular/material';
import { CommonModule } from '@angular/common';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { DatepickerModule } from 'angular2-material-datepicker';
import {ExportFile} from '../shared/export/exportDialogue';
import {JazzDialogComponent} from "../shared/export/exportDialogue";


@NgModule({
    imports : [
        RouterModule.forChild(AthleteRoutes),
        FormsModule,
        MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule , MdTabsModule
        ,CommonModule , NgxDatatableModule , DatepickerModule , MdDialogModule , MdRadioModule , MdTooltipModule
    ],
    declarations: [ AthleteComponent  , ExportFile,  JazzDialogComponent],
    entryComponents: [JazzDialogComponent]
})

export class AthleteModule {}