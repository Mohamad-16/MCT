import { NgModule , Component , ViewChild , Output , ElementRef } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule } from '@angular/material';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule } from '@angular/forms';


@NgModule({
    exports : [
        CommonModule,
        Component,
        ViewChild ,
        Output,
        ElementRef,
        MdIconModule,
        MdCardModule,
        MdButtonModule,
        MdListModule,
        MdProgressBarModule,
        MdMenuModule,
        FlexLayoutModule,
        MdSelectModule,
        FormsModule
    ],
    declarations: [ ]
})

export class CoreModule {}