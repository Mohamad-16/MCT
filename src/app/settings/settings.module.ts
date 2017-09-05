import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import {MdTabsModule ,  MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule, MdTooltipModule
, MdCheckboxModule} from '@angular/material';
import {CoreModule} from 'app/core.module';
import { DatepickerModule } from 'angular2-material-datepicker';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { FormsModule } from '@angular/forms';
import { SettingComponent } from './settings';
import { SettingRoutes } from './seeting.routing';

@NgModule({
    imports: [
        CommonModule,
        RouterModule.forChild(SettingRoutes),
        MdIconModule,
        MdCardModule,
        MdButtonModule,
        MdListModule,
        MdProgressBarModule,
        MdMenuModule,
        NgxDatatableModule,
        MdTabsModule,
        CoreModule,
        FormsModule,
        MdTooltipModule,
        DatepickerModule,
        MdCheckboxModule
    ],
    declarations: [ SettingComponent ]
})

export class SettingModule {}
