import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CreateTenantRoutes } from './createTenant.routing';
import { CreateTenantComponent } from './createTenant.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
    MdInputModule, MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule,
    MdMenuModule, MdSelectModule, MdCheckboxModule,
    MdTabsModule, MdDialogModule, MdRadioModule, MdTooltipModule, MdSnackBarModule
} from '@angular/material';
import { CommonModule } from '@angular/common';
import { TextMaskModule } from 'angular2-text-mask';
import { CoreModule } from 'app/core.module';

@NgModule({
    imports: [
        RouterModule.forChild(CreateTenantRoutes),
        FormsModule,
        MdInputModule, MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule, MdSelectModule
        , CommonModule, CoreModule, ReactiveFormsModule, MdCheckboxModule, MdTabsModule, MdDialogModule, MdRadioModule, MdTooltipModule, MdSnackBarModule, TextMaskModule
    ],
    declarations: [CreateTenantComponent]
})

export class CreateTenantModule { }