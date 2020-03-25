import { NgModule } from '@angular/core';
import { ExportFile } from './shared/export/exportDialogue';
import { JazzDialogComponent } from "./shared/export/exportDialogue";
import { SafePipe } from './safe.pipe'
@NgModule({
    exports: [ExportFile, JazzDialogComponent, SafePipe],
    declarations: [ExportFile, JazzDialogComponent, SafePipe]
})

export class SharedModule { }