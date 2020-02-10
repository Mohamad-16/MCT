import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CreateTenantRoutes } from './createTenant.routing';
import { CreateTenantComponent } from './createTenant.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
    MatInputModule, MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule,
    MatMenuModule, MatSelectModule, MatCheckboxModule,
    MatTabsModule, MatDialogModule, MatRadioModule, MatTooltipModule, MatSnackBarModule
} from '@angular/material';
import { CommonModule } from '@angular/common';
import { TextMaskModule } from 'angular2-text-mask';
import { CoreModule } from 'app/core.module';

@NgModule({
    imports: [
        RouterModule.forChild(CreateTenantRoutes),
        FormsModule,
        MatInputModule, MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule, MatSelectModule
        , CommonModule, CoreModule, ReactiveFormsModule, MatCheckboxModule, MatTabsModule, MatDialogModule, MatRadioModule, MatTooltipModule, MatSnackBarModule, TextMaskModule
    ],
    declarations: [CreateTenantComponent]
})

export class CreateTenantModule { }