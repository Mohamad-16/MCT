import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AthleteDetailRoutes } from './athleteDetail.routing';
import { AthleteDetailComponent } from './athleteDetail';
import { FormsModule } from '@angular/forms';
import {MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule
    ,MdSelectModule , MdTabsModule , MdDialogModule , MdRadioModule , MdTooltipModule , MdCheckboxModule , MdSnackBarModule} from '@angular/material';
import { CommonModule } from '@angular/common';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { DatepickerModule } from 'angular2-material-datepicker';
import {CoreModule} from "../core.module";
import {GenerateDialoueComponet , GenerateModel} from '../shared/generate/generateDialouge';
import {NewFamilyModel , NewFamilyModelDialoueComponet} from "../shared/newFamily/newFamilyDialouge";
import {NewFamily2Model , NewFamily2ModelDialoueComponet} from "../shared/newFamily2/newFamilyDialouge";
import {NewTeamModel, NewTeamModelDialoueComponet} from "../shared/newTeam/newTeamDialouge";
import {NewClassModel, NewClassModelDialoueComponet} from "../shared/newClass/newClassDialouge";
import {AbsenceReqModel , ApprovRejComponent} from "../shared/dialouges/adsence_approvNreject/approvRejectDialouge";
import {NewlocationModel, NewlocationComponent} from "../shared/dialouges/new_location/newLocationDialogue";
import {ConfirmDeleteModel, ConfirmDeleteComponent} from "../shared/dialouges/deleteConfirm/deleteConfirmDialogue";
import { Ng2AutoCompleteModule } from 'ng2-auto-complete';
@NgModule({
    imports : [
        RouterModule.forChild(AthleteDetailRoutes),
        FormsModule,
        MdInputModule , MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule , MdTabsModule
        ,CommonModule , NgxDatatableModule , DatepickerModule , MdDialogModule , MdRadioModule , MdTooltipModule , MdCheckboxModule, MdSnackBarModule ,
        Ng2AutoCompleteModule
    ],
    declarations: [ AthleteDetailComponent, GenerateModel , GenerateDialoueComponet , NewFamilyModel , NewFamilyModelDialoueComponet,
        NewTeamModel, NewTeamModelDialoueComponet , NewClassModel, NewClassModelDialoueComponet , AbsenceReqModel , ApprovRejComponent, NewlocationModel, NewlocationComponent,
        ConfirmDeleteModel, ConfirmDeleteComponent , NewFamily2Model , NewFamily2ModelDialoueComponet],
    entryComponents: [ GenerateDialoueComponet , NewFamilyModelDialoueComponet , NewTeamModelDialoueComponet , NewClassModelDialoueComponet,
        ApprovRejComponent , NewlocationComponent , ConfirmDeleteComponent , NewFamily2ModelDialoueComponet],
})

export class AthleteDetailModule {}