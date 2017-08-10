import { NgModule } from '@angular/core';
import {ExportFile} from './shared/export/exportDialogue';
import {JazzDialogComponent} from "./shared/export/exportDialogue";



@NgModule({
    exports : [ExportFile , JazzDialogComponent],
    declarations: [ ExportFile , JazzDialogComponent]
})

export class SharedModule {}