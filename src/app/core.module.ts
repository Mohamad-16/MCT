import { NgModule , Component , ViewChild , Output , ElementRef } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule , MdDialogModule , MdChipsModule} from '@angular/material';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule } from '@angular/forms';
import { DatepickerModule } from 'angular2-material-datepicker';
//import {ExportFile} from 'shared/export/exportDialogue';


@NgModule({
    exports : [
        CommonModule,
        Component,
        ViewChild ,
        Output,
        ElementRef,
        MdIconModule,
        MdCardModule,
        MdButtonModule,
        MdListModule,
        MdProgressBarModule,
        MdMenuModule,
        FlexLayoutModule,
        MdSelectModule,
        FormsModule,
        DatepickerModule,
        MdDialogModule,
        MdChipsModule
    ],
    declarations: [ ]
})

export class CoreModule {}