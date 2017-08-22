import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { StaffDetailRoutes } from './staffDetail.routing';
import { StaffDetailComponent } from './staffDetail';
import { FormsModule } from '@angular/forms';
import {MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule
    ,MdSelectModule , MdTabsModule , MdDialogModule , MdRadioModule , MdTooltipModule , MdCheckboxModule , MdSnackBarModule} from '@angular/material';
import { CommonModule } from '@angular/common';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { DatepickerModule } from 'angular2-material-datepicker';
import {CoreModule} from "../core.module";
import { Ng2AutoCompleteModule } from 'ng2-auto-complete';
import {fileUpload1} from '../shared/fileUpload/fileUplod';
@NgModule({
    imports : [
        RouterModule.forChild(StaffDetailRoutes),
        FormsModule,
        MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule , MdTabsModule
        ,CommonModule , NgxDatatableModule , DatepickerModule , MdDialogModule , MdRadioModule , MdTooltipModule , MdCheckboxModule, MdSnackBarModule ,
        Ng2AutoCompleteModule , CoreModule
    ],
    declarations: [ StaffDetailComponent, fileUpload1],
    entryComponents: [],
})

export class StaffDetailModule {}