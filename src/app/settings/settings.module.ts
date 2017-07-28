import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule } from '@angular/material';
import { FlexLayoutModule } from '@angular/flex-layout';

import { ChartsModule } from 'ng2-charts/ng2-charts';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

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
        ChartsModule,
        NgxDatatableModule,
        FlexLayoutModule
    ],
    declarations: [ SettingComponent ]
})

export class SettingModule {}
