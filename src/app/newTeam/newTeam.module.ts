import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NewTeamComponent } from '../newTeam/newTeam';
import { NewTeamRoutes } from '../newTeam/newTeam.routing';
import { CoreModule } from '../core.module';
import { FormsModule } from '@angular/forms';
import {
    MatInputModule, MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule
    , MatSelectModule, MatTabsModule, MatDialogModule, MatRadioModule, MatTooltipModule, MatCheckboxModule, MatSnackBarModule
} from '@angular/material';
import { CommonModule } from '@angular/common';
// import { DatepickerModule } from 'angular2-material-datepicker';
import { Ng2AutoCompleteModule } from 'ng2-auto-complete';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';


@NgModule({
    imports: [
        RouterModule.forChild(NewTeamRoutes), NgxDatatableModule,
        FormsModule,
        MatInputModule, MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule, MatSelectModule, MatTabsModule
        , CommonModule,
        // DatepickerModule,
        MatDialogModule, MatRadioModule, MatTooltipModule, MatCheckboxModule, MatSnackBarModule, Ng2AutoCompleteModule,
        CoreModule
    ],
    declarations: [NewTeamComponent]
})


export class NewTeamModule { }