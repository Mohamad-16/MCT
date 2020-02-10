import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import {CoreModule} from '../core.module';
import { MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule , MatTooltipModule } from '@angular/material';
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
        MatIconModule,
        MatCardModule,
        FormsModule,
        MatButtonModule,
        MatListModule,
        MatProgressBarModule,
        MatMenuModule,
        ChartsModule,
        NgxDatatableModule,
        FlexLayoutModule,
        MatTooltipModule
    ],
    declarations: [ TeamComponent ]
})

export class TeamModule {}
