import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpModule, Http } from '@angular/http';
import {CoreModule} from 'app/core.module';
import { TranslateModule, TranslateLoader, TranslateStaticLoader } from 'ng2-translate/ng2-translate';
import { MaterialModule , MdSelectModule, MdRadioModule, MdCheckboxModule} from '@angular/material';
import { FlexLayoutModule } from '@angular/flex-layout';


import { AppRoutes } from './app.routing';
import { AppComponent } from './app.component';
import { AdminLayoutComponent } from './layouts/admin/admin-layout.component';
import { AuthLayoutComponent } from './layouts/auth/auth-layout.component';
import { SharedModule } from './shared/shared.module';
import {TopNav} from './topNav/topNav';


import { CalendarModule, CalendarDateFormatter } from 'angular-calendar';

// services.
import {AuthServiceCheck} from './services/authService';
import {SharedDataService} from './services/sharedDataService';
import { LocationService} from "./services/locationService";
import { LocationRefreshService} from './services/locationRefreshService';
// import { ChatRefreshService } from "./services/chatRefreshService";
import {ChatRefreshService} from "./services/chatRefreshService";

export function createTranslateLoader(http: Http) {
  return new TranslateStaticLoader(http, './assets/i18n', '.json');
}

@NgModule({
  declarations: [
    AppComponent,
    AdminLayoutComponent,
    AuthLayoutComponent,
    TopNav
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    SharedModule,
    RouterModule.forRoot(AppRoutes),
    FormsModule,
    HttpModule,
    TranslateModule.forRoot({
      provide: TranslateLoader,
      useFactory: (createTranslateLoader),
      deps: [Http]
    }),
    MaterialModule,
    MdSelectModule,
    FlexLayoutModule,
    MdRadioModule,
      MdCheckboxModule,
      CoreModule.forRoot(),
      CalendarModule.forRoot(),
  ],
  providers: [
      AuthServiceCheck,
      SharedDataService,
      LocationService,
      LocationRefreshService,
      ChatRefreshService
  ],
  entryComponents: [ ],
  bootstrap: [AppComponent]
})
export class AppModule { }
