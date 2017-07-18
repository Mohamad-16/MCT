import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LoginRoutes } from './login.routing';
import { LoginComponent } from './login.component';
import { FormsModule } from '@angular/forms';
import { MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule } from '@angular/material';


@NgModule({
    imports : [
        RouterModule.forChild(LoginRoutes),
        FormsModule
    ],
    declarations: [ LoginComponent ]
})

export class LogindModule {}