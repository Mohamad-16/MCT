import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { StaffComponent } from './staff';
import { StaffRoutes } from './staff.routing';
import {CoreModule} from 'app/core.module';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { MdTabsModule , MdIconModule , MdTooltipModule, MdDialogModule,  MdCheckboxModule} from '@angular/material';
import { DatepickerModule } from 'angular2-material-datepicker';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@NgModule({
    imports: [
        RouterModule.forChild(StaffRoutes),
        CommonModule,
       NgxDatatableModule , MdTabsModule ,MdIconModule , DatepickerModule, MdTooltipModule,
        MdDialogModule, MdCheckboxModule, FormsModule , CoreModule
    ],
    declarations: [ StaffComponent],
    entryComponents: [StaffComponent]
})

export class StaffModule {}
