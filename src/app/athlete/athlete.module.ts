import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {CoreModule} from '../core.module';
import { AthleteRoutes } from './athlete.routing';
import { AthleteComponent } from './athlete';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import {SharedModule} from '../share.module';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DatepickerModule } from 'angular2-material-datepicker';
// import { MdTabsModule , MdIconModule , MdTooltipModule, MdDialogModule} from '@angular/material';
import {MdTabsModule ,  MdIconModule, MdTooltipModule,MdDialogModule
    , MdCheckboxModule} from '@angular/material';


@NgModule({
    imports : [
        RouterModule.forChild(AthleteRoutes),NgxDatatableModule , MdTabsModule ,MdIconModule , DatepickerModule, MdTooltipModule,
        MdDialogModule, MdCheckboxModule, FormsModule , CommonModule , CoreModule],
    declarations: [ AthleteComponent ],
    entryComponents: []
})

export class AthleteModule {}