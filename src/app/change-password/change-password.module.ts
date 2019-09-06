import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ChangePassowordRoutes } from './change-password.routing';
import { ChangePasswordComponent } from './change-password.component';
import { FormsModule , ReactiveFormsModule} from '@angular/forms';
import {MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule,
    MdMenuModule ,MdSelectModule , MdCheckboxModule ,
     MdTabsModule , MdDialogModule , MdRadioModule , MdTooltipModule  , MdSnackBarModule} from '@angular/material';
import { CommonModule } from '@angular/common';

@NgModule({
    imports : [
        RouterModule.forChild(ChangePassowordRoutes),
        FormsModule,
        MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule
        ,CommonModule , ReactiveFormsModule , MdCheckboxModule , MdTabsModule , MdDialogModule , MdRadioModule , MdTooltipModule  , MdSnackBarModule
    ],
    declarations: [ ChangePasswordComponent ]
})

export class ChangePasswordModule {}