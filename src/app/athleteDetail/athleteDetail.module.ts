import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AthleteDetailRoutes } from './athleteDetail.routing';
import { AthleteDetailComponent } from './athleteDetail';
import { FormsModule } from '@angular/forms';
import {MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule
    ,MdSelectModule , MdTabsModule , MdDialogModule , MdRadioModule , MdTooltipModule} from '@angular/material';
import { CommonModule } from '@angular/common';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { DatepickerModule } from 'angular2-material-datepicker';
import {CoreModule} from "../core.module";
import {GenerateDialoueComponet , GenerateModel} from '../shared/generate/generateDialouge';
import {NewFamilyModel , NewFamilyModelDialoueComponet} from "../shared/newFamily/newFamilyDialouge";
import {NewTeamModel, NewTeamModelDialoueComponet} from "../shared/newTeam/newTeamDialouge";
import {NewClassModel, NewClassModelDialoueComponet} from "../shared/newClass/newClassDialouge";


@NgModule({
    imports : [
        RouterModule.forChild(AthleteDetailRoutes),
        FormsModule,
        MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule , MdTabsModule
        ,CommonModule , NgxDatatableModule , DatepickerModule , MdDialogModule , MdRadioModule , MdTooltipModule
    ],
    declarations: [ AthleteDetailComponent, GenerateModel , GenerateDialoueComponet , NewFamilyModel , NewFamilyModelDialoueComponet,
        NewTeamModel, NewTeamModelDialoueComponet , NewClassModel, NewClassModelDialoueComponet],
    entryComponents: [ GenerateDialoueComponet , NewFamilyModelDialoueComponet , NewTeamModelDialoueComponet , NewClassModelDialoueComponet],
})

export class AthleteDetailModule {}