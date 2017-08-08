import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StaffComponent } from './staff';
import { StaffRoutes } from './staff.routing';
import {MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule , MdTabsModule , MdDialogModule , MdRadioModule,
    MdTooltipModule} from '@angular/material';
import { FormsModule } from '@angular/forms';
import { FlexLayoutModule } from '@angular/flex-layout';
import { ChartsModule } from 'ng2-charts/ng2-charts';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { DatepickerModule } from 'angular2-material-datepicker';
import {ExportFile} from '../shared/export/exportDialogue';
import {JazzDialogComponent} from "../shared/export/exportDialogue";

@NgModule({
    imports: [
        CommonModule,
        RouterModule.forChild(StaffRoutes),
        FormsModule,
        MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule , MdTabsModule
        ,CommonModule , NgxDatatableModule , DatepickerModule , MdDialogModule , MdRadioModule , MdTooltipModule
    ],
    declarations: [ StaffComponent, ExportFile,  JazzDialogComponent ],
    entryComponents: [JazzDialogComponent]
})

export class StaffModule {}
