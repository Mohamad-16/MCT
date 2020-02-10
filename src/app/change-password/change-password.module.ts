import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ChangePassowordRoutes } from './change-password.routing';
import { ChangePasswordComponent } from './change-password.component';
import { FormsModule , ReactiveFormsModule} from '@angular/forms';
import {MatInputModule , MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule,
    MatMenuModule ,MatSelectModule , MatCheckboxModule ,
     MatTabsModule , MatDialogModule , MatRadioModule , MatTooltipModule  , MatSnackBarModule} from '@angular/material';
import { CommonModule } from '@angular/common';

@NgModule({
    imports : [
        RouterModule.forChild(ChangePassowordRoutes),
        FormsModule,
        MatInputModule , MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule ,MatSelectModule
        ,CommonModule , ReactiveFormsModule , MatCheckboxModule , MatTabsModule , MatDialogModule , MatRadioModule , MatTooltipModule  , MatSnackBarModule
    ],
    declarations: [ ChangePasswordComponent ]
})

export class ChangePasswordModule {}