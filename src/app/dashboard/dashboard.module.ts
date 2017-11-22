import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import {MdTabsModule ,  MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule, MdTooltipModule
    , MdCheckboxModule } from '@angular/material';
import { FlexLayoutModule } from '@angular/flex-layout';
import {CoreModule} from 'app/core.module';
import { ChartsModule } from 'ng2-charts/ng2-charts';
import { DatepickerModule } from 'angular2-material-datepicker';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { FormsModule } from '@angular/forms';
import { DashboardComponent } from './dashboard.component';
import { DashboardRoutes } from './dashboard.routing';
import { MomentModule } from 'angular2-moment';
import { DropdownMultiselectModule } from 'ng2-dropdown-multiselect';
//import { Autosize } from 'angular2-autosize';
import {MultiSelectModule} from 'primeng/primeng';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(DashboardRoutes),
    MdIconModule,
    MdCardModule,MdTabsModule,MdCheckboxModule,MdTooltipModule,
    MdButtonModule,
    MdListModule,
    MdProgressBarModule,
    MdMenuModule,
    ChartsModule,
    NgxDatatableModule,
    FlexLayoutModule,
    CoreModule,
      DropdownMultiselectModule,
    DatepickerModule,
    FormsModule,
      MomentModule, MultiSelectModule
  ],
  declarations: [ DashboardComponent,
//      Autosize
]
})

export class DashboardModule {}
