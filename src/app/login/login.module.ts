import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule } from '@angular/material';
import { FlexLayoutModule } from '@angular/flex-layout';
import { LoginRoutes } from './login.routing';
import { LoginComponent } from './login.component';

@NgModule({
    imports : [
        CommonModule,
        RouterModule.forChild(LoginRoutes),
        MdIconModule,
        MdCardModule,
        MdButtonModule,
        MdListModule,
        MdProgressBarModule,
        MdMenuModule,
        FlexLayoutModule
    ],
    declarations: [ LoginComponent ]
})

export class LogindModule {}