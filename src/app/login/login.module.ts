import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LoginRoutes } from './login.routing';
import { LoginComponent } from './login.component';
import { FormsModule , ReactiveFormsModule} from '@angular/forms';
import {MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule,
    MdMenuModule ,MdSelectModule , MdCheckboxModule } from '@angular/material';
import { CommonModule } from '@angular/common';


@NgModule({
    imports : [
        RouterModule.forChild(LoginRoutes),
        FormsModule,
        MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule
        ,CommonModule , ReactiveFormsModule , MdCheckboxModule
    ],
    declarations: [ LoginComponent ]
})

export class LogindModule {}