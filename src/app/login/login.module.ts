import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LoginRoutes } from './login.routing';
import { LoginComponent } from './login.component';
import { FormsModule } from '@angular/forms';
import {MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule } from '@angular/material';
import { CommonModule } from '@angular/common';


@NgModule({
    imports : [
        RouterModule.forChild(LoginRoutes),
        FormsModule,
        MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule
        ,CommonModule
    ],
    declarations: [ LoginComponent ]
})

export class LogindModule {}