import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LoginRoutes } from './login.routing';
import { LoginComponent } from './login.component';
import { FormsModule , ReactiveFormsModule} from '@angular/forms';
import {MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule,
    MdMenuModule ,MdSelectModule , MdCheckboxModule ,
     MdTabsModule , MdDialogModule , MdRadioModule , MdTooltipModule  , MdSnackBarModule} from '@angular/material';
import { CommonModule } from '@angular/common';
import { LoaderComponent } from '../shared/loader/loader.component';

@NgModule({
    imports : [
        RouterModule.forChild(LoginRoutes),
        FormsModule,
        MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule
        ,CommonModule , ReactiveFormsModule , MdCheckboxModule , MdTabsModule , MdDialogModule , MdRadioModule , MdTooltipModule  , MdSnackBarModule
    ],
    declarations: [ LoginComponent,LoaderComponent ]
})

export class LogindModule {}