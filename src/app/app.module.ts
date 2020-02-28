import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpModule, Http } from '@angular/http';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { CoreModule } from 'app/core.module';
import { ModalModule } from 'ngx-bootstrap/modal';
import { TranslateModule, TranslateLoader, TranslateStaticLoader } from 'ng2-translate/ng2-translate';
import { 
  MatRippleModule, MatSelectModule, MatRadioModule, MatCheckboxModule, MatTooltipModule, MatIconModule,
  MatMenuModule, MatToolbarModule, MatSidenavModule, MatListModule, MatTabsModule, MatSnackBarModule,
} from '@angular/material';
import { FlexLayoutModule } from '@angular/flex-layout';
import { ToastModule } from 'ng2-toastr/ng2-toastr';
import { ToastOptions } from 'ng2-toastr';
import { AppRoutes } from './app.routing';
import { AppComponent } from './app.component';
import { AdminLayoutComponent } from './layouts/admin/admin-layout.component';
import { AuthLayoutComponent } from './layouts/auth/auth-layout.component';
import { SharedModule } from './shared/shared.module';
import { TopNav } from './topNav/topNav';
import { CalendarModule, CalendarDateFormatter } from 'angular-calendar';
import { ProgressHttpModule } from "angular-progress-http";

// services.
import { AuthServiceCheck } from './services/authService';
import { SharedDataService } from './services/sharedDataService';
import { LocationService } from "./services/locationService";
import { LocationRefreshService } from './services/locationRefreshService';
// import { ChatRefreshService } from "./services/chatRefreshService";
import { ChatRefreshService } from "./services/chatRefreshService";
import { loginService } from "./services/login.service";
import { SettingService } from './services/settingService';
import { CalenderService } from './services/calenderService';
import { TeamService } from './services/team.service';
import { MessagingService } from './services/message.service';
import { ErrorshowService } from './services/error_show.service';
import { VerificationService } from './services/verification.service';
import { AmazingTimePickerModule } from 'amazing-time-picker';
import { AthleteService } from './services/athleteService';
import { FileServices } from './services/file.service';
import { StaffService } from './services/staffService';
import { ChatService } from './services/chat.service';
import { AuthInterceptorService } from './services/auth-interceptor.service';
// import { DatepickerModule } from 'ngx-date-picker';
import { NgxMyDatePickerModule } from 'ngx-mydatepicker';

// import {MessagingService} from './services/me'

import { from } from 'rxjs/observable/from';
// import { AngularFireModule } from '@angular/fire';
// import { AngularFireMessagingModule } from '@angular/fire/messaging';
import { environment } from '../environments/environment';
// import { PushNotificationComponent } from 'ng2-notifications/ng2-notifications';
// import {PushNotificationComponent} from './components/notification.component'

export function createTranslateLoader(http: Http) {
  return new TranslateStaticLoader(http, './assets/i18n', '.json');
}
export class CustomOption extends ToastOptions {
  //animate = 'flyRight'; // you can override any options available
  newestOnTop = false;
  showCloseButton = true;
  positionClass = 'toast-top-center';
  toastLife = 3000;
}
@NgModule({
  declarations: [
    AppComponent,
    AdminLayoutComponent,
    AuthLayoutComponent,
    TopNav,
    // PushNotificationComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    SharedModule,
    RouterModule.forRoot(AppRoutes),
    FormsModule,
    HttpModule,
    HttpClientModule,
    AmazingTimePickerModule,
    ModalModule.forRoot(),
    TranslateModule.forRoot({
      provide: TranslateLoader,
      useFactory: (createTranslateLoader),
      deps: [Http]
    }),
    FlexLayoutModule,
    MatRippleModule, 
    MatSelectModule, 
    MatRadioModule, 
    MatCheckboxModule,
    MatTooltipModule,
    MatIconModule,
    MatMenuModule,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatTabsModule,
    MatSnackBarModule,
    MatCheckboxModule,
    CoreModule.forRoot(),
    CalendarModule.forRoot(),
    ToastModule.forRoot(),
    NgxMyDatePickerModule.forRoot(),
    // DatepickerModule,
    ProgressHttpModule
    // AngularFireModule.initializeApp(environment.firebase),
    // AngularFireMessagingModule
  ],
  providers: [
    AuthServiceCheck,
    SharedDataService,
    LocationService,
    LocationRefreshService,
    ChatRefreshService,
    ChatService,
    loginService,
    ErrorshowService,
    SettingService,
    CalenderService,
    TeamService,
    MessagingService,
    VerificationService,
    AthleteService,
    StaffService,
    FileServices,
    { provide: ToastOptions, useClass: CustomOption },
    { provide: HTTP_INTERCEPTORS ,useClass: AuthInterceptorService,multi:true}
  ],
  entryComponents: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
