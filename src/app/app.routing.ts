import { Routes } from '@angular/router';

import { AdminLayoutComponent } from './layouts/admin/admin-layout.component';
import { AuthLayoutComponent } from './layouts/auth/auth-layout.component';
import {AuthServiceCheck} from './services/authService';

export const AppRoutes: Routes = [{
  path: '',
  redirectTo: 'login',
  pathMatch: 'full',
}, {
  path: '',
  component: AdminLayoutComponent,
  children: [{
    path: 'home',
    loadChildren: './dashboard/dashboard.module#DashboardModule',
      canActivate: [AuthServiceCheck]
  }, {
    path: 'apps',
    loadChildren: './apps/apps.module#AppsModule'
  },
    {
      path: 'Calendarlive/:param',
      //loadChildren: './calender1/calender.module#CalenderNewdModule',
      loadChildren: './calender/calenderView.module#CalenderViewModule',
        canActivate: [AuthServiceCheck]
    },
    {
      path: 'Calendardraft/:param',
      //loadChildren: './calender1/calender.module#CalenderNewdModule',
      loadChildren: './calender/calenderView.module#CalenderViewModule',
        canActivate: [AuthServiceCheck]
    },
    {
      path: 'Calendar',
      //loadChildren: './calender1/calender.module#CalenderNewdModule',
      loadChildren: './calender/calenderView.module#CalenderViewModule',
        canActivate: [AuthServiceCheck]
    },
    {
      path: 'athelete',
      loadChildren: './athlete/athlete.module#AthleteModule',
        canActivate: [AuthServiceCheck]
    },
    {
      path: 'atheleteDetail/:athleteId/:status',
      loadChildren: './athleteDetail/athleteDetail.module#AthleteDetailModule',
        canActivate: [AuthServiceCheck]
    },
    {
      path: 'staffDetail/:athleteId/:status/:type',
      loadChildren: './staffDetail/staffDetail.module#StaffDetailModule',
        canActivate: [AuthServiceCheck]
    },
    {
      path: 'injuryReport/:purl/:id',
      loadChildren: './injuryReport/injuryReport.module#InjuryReportModule',
        canActivate: [AuthServiceCheck]
    },
    {
      path: 'newInjuryReport/:param',
      loadChildren: './newInjuryReport/newInjuryReport.module#NewInjuryReportModule',
        canActivate: [AuthServiceCheck]
    },
      {
          path: 'allergyReport/:purl/:id',
          loadChildren: './allergyReport/allergyReport.module#AllergyReportModule',
          canActivate: [AuthServiceCheck]
      },
      {
          path: 'newAllergyReport/:param',
          loadChildren: './newAllergyReport/newAllergyReport.module#NewAllergyReportModule',
          canActivate: [AuthServiceCheck]
      },
    {
      path: 'Settings',
      loadChildren: './settings/settings.module#SettingModule',
        canActivate: [AuthServiceCheck]
    },
    {
      path: 'Staff',
      loadChildren: './staff/staff.module#StaffModule',
        canActivate: [AuthServiceCheck]
    },
    {
      path: 'Teams',
      loadChildren: './teams/teams.module#TeamModule',
        canActivate: [AuthServiceCheck]
    },
      {
          path: 'editTeam/:teamlId',
          loadChildren: './newTeam/newTeam.module#NewTeamModule',
          canActivate: [AuthServiceCheck]
      },
      {
          path: 'newTeam',
          loadChildren: './newTeam/newTeam.module#NewTeamModule',
          canActivate: [AuthServiceCheck]
      },
      {
          path: 'newEvent',
          loadChildren: './event_new/event_new.module#Event_newsModule',
          canActivate: [AuthServiceCheck]
      },
      {
          path: 'eventDetail/:id',
          loadChildren: './event_new/event_new.module#Event_newsModule',
          canActivate: [AuthServiceCheck]
      },
      {
        path: 'attendanceView/:id/:date',
          loadChildren: './attendanceDetails/attendanceView.module#AttendanceViewModule',
          canActivate: [AuthServiceCheck]
      }
  ]
}, {
  path: '',
  component: AuthLayoutComponent,
  children: [{
    path: 'login',
   // loadChildren: './session/session.module#SessionModule'
    loadChildren: './login/login.module#LogindModule',
  },{
    path: 'changePassword',
  // loadChildren: './session/session.module#SessionModule'
   loadChildren: './change-password/change-password.module#ChangePasswordModule',
   canActivate: [AuthServiceCheck]
   },
   {
    path: 'createTenant',
  // loadChildren: './session/session.module#SessionModule'
   loadChildren: './createTenant/createTenant.module#CreateTenantModule',
  //  canActivate: [AuthServiceCheck]
   }
]
}, {
  path: '**',
  redirectTo: 'session/404'
}];
