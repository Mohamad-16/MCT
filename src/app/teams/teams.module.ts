import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import {CoreModule} from '../core.module';
import { MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule , MdTooltipModule } from '@angular/material';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule } from '@angular/forms';
import { ChartsModule } from 'ng2-charts/ng2-charts';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

import { TeamComponent } from './teams';
import { TeamRoutes } from './teams.routing';

@NgModule({
    imports: [
        CommonModule,
        CoreModule,
        RouterModule.forChild(TeamRoutes),
        MdIconModule,
        MdCardModule,
        FormsModule,
        MdButtonModule,
        MdListModule,
        MdProgressBarModule,
        MdMenuModule,
        ChartsModule,
        NgxDatatableModule,
        FlexLayoutModule,
        MdTooltipModule
    ],
    declarations: [ TeamComponent ]
})

export class TeamModule {}
