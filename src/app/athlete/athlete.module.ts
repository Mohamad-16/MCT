import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AthleteRoutes } from './athlete.routing';
import { AthleteComponent } from './athlete';
import { FormsModule } from '@angular/forms';
import {MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule , MdTabsModule} from '@angular/material';
import { CommonModule } from '@angular/common';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';


@NgModule({
    imports : [
        RouterModule.forChild(AthleteRoutes),
        FormsModule,
        MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule , MdTabsModule
        ,CommonModule , NgxDatatableModule
    ],
    declarations: [ AthleteComponent ]
})

export class AthleteModule {}