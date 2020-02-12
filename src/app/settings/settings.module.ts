import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
    MatTabsModule, MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressBarModule, MatMenuModule, MatTooltipModule
    , MatCheckboxModule
} from '@angular/material';
import { CoreModule } from 'app/core.module';
// import { DatepickerModule } from 'angular2-material-datepicker';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { FormsModule } from '@angular/forms';
import { SettingComponent } from './settings';
import { SettingRoutes } from './seeting.routing';
//window['CKEDITOR_BASEPATH'] = '//cdn.ckeditor.com/4.6.0/full/'
//import { CKEditorModule } from 'ng2-ckeditor';
import { QuillEditorModule } from 'ngx-quill-editor';
import { FilterPipe } from '../pipes/search-filter.pipe'

@NgModule({
    imports: [
        CommonModule,
        RouterModule.forChild(SettingRoutes),
        MatIconModule,
        MatCardModule,
        MatButtonModule,
        MatListModule,
        MatProgressBarModule,
        MatMenuModule,
        NgxDatatableModule,
        MatTabsModule,
        CoreModule,
        FormsModule,
        MatTooltipModule,
        // DatepickerModule,
        MatCheckboxModule,
        QuillEditorModule
    ],
    declarations: [SettingComponent, FilterPipe]
})

export class SettingModule { }
