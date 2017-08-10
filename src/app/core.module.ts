import { NgModule, ModuleWithProviders} from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule ,MdSelectModule , MdDialogModule , MdChipsModule,
    MdInputModule, MdRadioModule , MdTooltipModule , MdTabsModule} from '@angular/material';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule } from '@angular/forms';
import { DatepickerModule } from 'angular2-material-datepicker';


// compnents.
import {ExportFile} from './shared/export/exportDialogue';
import {JazzDialogComponent} from "./shared/export/exportDialogue";
import {ExportinjuryComp , ExportFileInjury} from "./shared/export_injuryReport/exportDialogue";


@NgModule({
    imports : [
        CommonModule,
        MdIconModule,
        MdCardModule,
        MdButtonModule,
        MdListModule,
        MdProgressBarModule,
        MdMenuModule,
        FlexLayoutModule,
        MdSelectModule,
        FormsModule,
        DatepickerModule,
        MdDialogModule,
        MdChipsModule,
        MdInputModule , MdDialogModule , MdRadioModule,
        MdTooltipModule,
        FormsModule
    ],
    exports : [ExportFile , JazzDialogComponent , ExportinjuryComp , ExportFileInjury],
    declarations: [ ExportFile , JazzDialogComponent , ExportinjuryComp , ExportFileInjury],
    entryComponents: [JazzDialogComponent , ExportinjuryComp]
})

export class CoreModule {
    static forRoot(): ModuleWithProviders {
        return {
            ngModule: CoreModule,

        }
    }
}