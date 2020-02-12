import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CoreModule } from '../core.module';
import { AthleteRoutes } from './athlete.routing';
import { AthleteComponent } from './athlete';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { SharedModule } from '../share.module';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// import { DatepickerModule } from 'angular2-material-datepicker';
// import { MatTabsModule , MatIconModule , MatTooltipModule, MatDialogModule} from '@angular/material';
import {
    MatTabsModule, MatIconModule, MatTooltipModule, MatDialogModule
    , MatCheckboxModule
} from '@angular/material';


@NgModule({
    imports: [
        RouterModule.forChild(AthleteRoutes), NgxDatatableModule, MatTabsModule, MatIconModule, /*DatepickerModule*/, MatTooltipModule,
        MatDialogModule, MatCheckboxModule, FormsModule, CommonModule, CoreModule],
    declarations: [AthleteComponent],
    entryComponents: []
})

export class AthleteModule { }