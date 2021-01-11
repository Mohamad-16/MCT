import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
    MdTabsModule, MdIconModule, MdCardModule, MdButtonModule, MdListModule, MdProgressBarModule, MdMenuModule, MdTooltipModule
    , MdCheckboxModule
} from '@angular/material';
import { CoreModule } from 'app/core.module';
import { DatepickerModule } from 'angular2-material-datepicker';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { FormsModule } from '@angular/forms';
import { SettingComponent } from './settings';
import { SettingRoutes } from './seeting.routing';
//window['CKEDITOR_BASEPATH'] = '//cdn.ckeditor.com/4.6.0/full/'
//import { CKEditorModule } from 'ng2-ckeditor';
import { QuillEditorModule } from 'ngx-quill-editor';
import { FilterPipe } from '../pipes/search-filter.pipe'
import { NgxMyDatePickerModule } from 'ngx-mydatepicker';
import { DatetimePopupModule } from 'ngx-bootstrap-datetime-popup';
import { MdSlideToggleModule } from '@angular/material';
@NgModule({
    imports: [
        CommonModule,
        RouterModule.forChild(SettingRoutes),
        MdIconModule,
        MdCardModule,
        MdButtonModule,
        MdListModule,
        MdProgressBarModule,
        MdMenuModule,
        NgxDatatableModule,
        MdTabsModule,
        CoreModule,
        FormsModule,
        MdTooltipModule,
        DatepickerModule,
        MdCheckboxModule,
        QuillEditorModule,
        NgxMyDatePickerModule.forRoot(),
        DatetimePopupModule.forRoot(),
        MdSlideToggleModule
    ],
    declarations: [SettingComponent, FilterPipe]
})

export class SettingModule { }
