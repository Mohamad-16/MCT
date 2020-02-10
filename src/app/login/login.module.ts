import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LoginRoutes } from './login.routing';
import { LoginComponent } from './login.component';
import { FormsModule , ReactiveFormsModule} from '@angular/forms';
import {MatInputModule , MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule,
    MatMenuModule ,MatSelectModule , MatCheckboxModule ,
     MatTabsModule , MatDialogModule , MatRadioModule , MatTooltipModule  , MatSnackBarModule} from '@angular/material';
import { CommonModule } from '@angular/common';
import { LoaderComponent } from '../shared/loader/loader.component';

@NgModule({
    imports : [
        RouterModule.forChild(LoginRoutes),
        FormsModule,
        MatInputModule , MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule ,MatSelectModule
        ,CommonModule , ReactiveFormsModule , MatCheckboxModule , MatTabsModule , MatDialogModule , MatRadioModule , MatTooltipModule  , MatSnackBarModule
    ],
    declarations: [ LoginComponent,LoaderComponent ]
})

export class LogindModule {}