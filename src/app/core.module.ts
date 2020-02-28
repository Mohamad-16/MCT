import { NgModule, ModuleWithProviders } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
    MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule, MatSelectModule, MatDialogModule, MatChipsModule,
    MatInputModule, MatRadioModule, MatTooltipModule, MatTabsModule, MatCheckboxModule, MatAutocompleteModule, MatSlideToggleModule, MatDatepickerModule
} from '@angular/material';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DatepickerModule } from 'angular2-material-datepicker';
import { Ng2AutoCompleteModule } from 'ng2-auto-complete';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { Autosize } from 'angular2-autosize';

//import { ModalModule,BsDropdownModule,TooltipModule ,TimepickerModule,AlertModule,AccordionModule } from 'ng2-bootstrap';
//import { QuillEditorModule } from 'ngx-quill-editor';
//import { CKEditorModule } from 'ng2-ckeditor';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
//services

// compnents.
// import { ExportFile } from './shared/export/exportDialogue';
// import { JazzDialogComponent } from "./shared/export/exportDialogue";
import { ExportinjuryComp, ExportFileInjury } from "./shared/export_injuryReport/exportDialogue";
import { ConfirmDeleteModel, ConfirmDeleteComponent } from "./shared/dialouges/deleteConfirm/deleteConfirmDialogue";
import { ConfirmBackModel, ConfirmBackComponent } from "./shared/dialouges/newEventConfirmBack/confirmBackDialogue";
import { GenerateDialoueComponet, GenerateModel } from './shared/generate/generateDialouge';
import { NewFamilyModel, NewFamilyModelDialoueComponet } from "./shared/newFamily/newFamilyDialouge";
import { NewTeamModel, NewTeamModelDialoueComponet } from "./shared/newTeam/newTeamDialouge";
import { EventCancelModel, EventCancelModelDialoueComponet } from "./shared/eventCancel/eventCancel";
import { NewClassModel, NewClassModelDialoueComponet } from "./shared/newClass/newClassDialouge";
import { NewFamily2Model, NewFamily2ModelDialoueComponet } from "./shared/newFamily2/newFamilyDialouge";
import { AccordionIm, AccordionGroupIm } from "./shared/expansion/expansion";
import { AbsenceReqModel, ApprovRejComponent } from "./shared/dialouges/adsence_approvNreject/approvRejectDialouge";
import { CasualClassBookingModel, CasualClassBookingComponent } from "./shared/dialouges/casualClassBooking/casualClassBookingDialogue";
import { NewlocationModel, NewlocationComponent } from "./shared/dialouges/new_location/newLocationDialogue";
import { AddAthleteModel, AddAthleteModelDialoueComponet } from './shared/addAthlete/addAthleteDialouge';
import { AddCoachModel, AddCoachModelDialoueComponet } from './shared/addCoach/addCoachDialouge';
import { TermsAndConditionsModel, TermsAndConditionsDialoueComponet } from './shared/termAndConditions/termsAndConditions';
import { AddReceptionistModel, AddReceptionistDialogueComponet } from './shared/addReceptionist/addReceptionist';
import { ViewPDFandImageModel, ViewPDFandImageDialogueComponent } from './shared/viewPDFandImage/viewPDFandImage'
import { fileUpload1 } from './shared/fileUpload/fileUplod';
import { fileUpload2 } from './shared/fileUpload/fileUplod2';
import { NewFeedModel, NewFeedComponent } from './newFeed/newFeedDialogue'
import { NewPollModel, NewPollComponent } from './newPoll/newPollDialogue';
import { ContenteditableModel } from './shared/contentEditor/contentEditor';
// import {ChatComponent} from "./shared/chat/chat.componet";
import { TextareaComponent } from './shared/textarea/textarea.component';

import { ChatApp } from "./shared/chatApp/chatApp";
//pipes
import { TimeFormatterPipe } from "./pipes/dateFormette.pipe";
import { TimeAgoPipe } from "./pipes/timeAgo";
import { SubstringPipe } from "./pipes/substring.pipe";
import { NgxMyDatePickerModule } from 'ngx-mydatepicker';




@NgModule({
    imports: [
        CommonModule,
        MatIconModule,
        MatCardModule,
        MatButtonModule,
        MatListModule,
        MatProgressBarModule,
        MatMenuModule,
        FlexLayoutModule,
        MatSelectModule,
        FormsModule,
        DatepickerModule,
        MatDialogModule,
        MatChipsModule,
        MatInputModule, MatDialogModule, MatRadioModule, MatTabsModule, MatAutocompleteModule,
        MatTooltipModule,
        FormsModule, ReactiveFormsModule,
        MatCheckboxModule,
        Ng2AutoCompleteModule,
        NgxDatatableModule,
        MatSlideToggleModule,
        NgxMyDatePickerModule.forRoot(),
        MatDatepickerModule
    ],
    exports: [//ExportFile, JazzDialogComponent, 
        ExportinjuryComp, ExportFileInjury, ConfirmDeleteModel, ConfirmDeleteComponent, ConfirmBackModel, ConfirmBackComponent,
        GenerateDialoueComponet, GenerateModel, NewFamilyModel, NewFamilyModelDialoueComponet, NewTeamModel, NewTeamModelDialoueComponet, EventCancelModel, EventCancelModelDialoueComponet,
        NewClassModel, NewClassModelDialoueComponet, NewFamily2Model, NewFamily2ModelDialoueComponet, AccordionIm, AccordionGroupIm, AbsenceReqModel, CasualClassBookingModel, ApprovRejComponent, CasualClassBookingComponent,
        NewlocationModel, NewlocationComponent, AddAthleteModel, AddAthleteModelDialoueComponet, AddCoachModel, AddCoachModelDialoueComponet,
        fileUpload1, fileUpload2, TimeFormatterPipe, TimeAgoPipe, NewFeedModel, NewFeedComponent, NewPollModel, NewPollComponent, SubstringPipe, ContenteditableModel, TextareaComponent, ChatApp, TermsAndConditionsModel, TermsAndConditionsDialoueComponet, AddReceptionistModel, ViewPDFandImageModel, ViewPDFandImageDialogueComponent, AddReceptionistDialogueComponet],

    declarations: [// ExportFile, JazzDialogComponent, 
        ExportinjuryComp, ExportFileInjury, ConfirmDeleteModel, ConfirmDeleteComponent, ConfirmBackModel, ConfirmBackComponent,
        GenerateDialoueComponet, GenerateModel, NewFamilyModel, NewFamilyModelDialoueComponet, NewTeamModel, NewTeamModelDialoueComponet, EventCancelModel, EventCancelModelDialoueComponet,
        NewClassModel, NewClassModelDialoueComponet, NewFamily2Model, NewFamily2ModelDialoueComponet, AccordionIm, AccordionGroupIm, AbsenceReqModel, ApprovRejComponent, CasualClassBookingModel, CasualClassBookingComponent,
        NewlocationModel, NewlocationComponent, AddAthleteModel, AddAthleteModelDialoueComponet, AddCoachModel, AddCoachModelDialoueComponet,
        fileUpload1, fileUpload2, TimeFormatterPipe, TimeAgoPipe, NewFeedModel, NewFeedComponent, NewPollModel, NewPollComponent, SubstringPipe, ContenteditableModel,
        Autosize, TextareaComponent, ChatApp, TermsAndConditionsModel, AddReceptionistModel, ViewPDFandImageModel, TermsAndConditionsDialoueComponet, AddReceptionistDialogueComponet, ViewPDFandImageDialogueComponent],


    entryComponents: [// JazzDialogComponent, 
        ExportinjuryComp, ConfirmDeleteComponent, ConfirmBackComponent, GenerateDialoueComponet,
        NewFamilyModelDialoueComponet, NewTeamModelDialoueComponet, EventCancelModelDialoueComponet, NewClassModelDialoueComponet, NewFamily2ModelDialoueComponet,
        ApprovRejComponent, CasualClassBookingComponent, NewlocationComponent, AddAthleteModelDialoueComponet, TermsAndConditionsDialoueComponet, AddReceptionistDialogueComponet, ViewPDFandImageDialogueComponent, AddCoachModelDialoueComponet, fileUpload1, fileUpload2, NewFeedModel, NewFeedComponent,
        NewPollComponent]
})

export class CoreModule {
    static forRoot(): ModuleWithProviders {
        return {
            ngModule: CoreModule,

        }
    }
}