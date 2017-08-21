import { Routes } from '@angular/router';

import { AdminLayoutComponent } from './layouts/admin/admin-layout.component';
import { AuthLayoutComponent } from './layouts/auth/auth-layout.component';

export const AppRoutes: Routes = [{
  path: '',
  redirectTo: 'login',
  pathMatch: 'full',
}, {
  path: '',
  component: AdminLayoutComponent,
  children: [{
    path: 'home',
    loadChildren: './dashboard/dashboard.module#DashboardModule'
  }, {
    path: 'apps',
    loadChildren: './apps/apps.module#AppsModule'
  },
    {
      path: 'Calendar',
      loadChildren: './calender1/calender.module#CalenderNewdModule'
    },
    {
      path: 'athelete',
      loadChildren: './athlete/athlete.module#AthleteModule'
    },
    {
      path: 'atheleteDetail/:athleteId/:status',
      loadChildren: './athleteDetail/athleteDetail.module#AthleteDetailModule'
    },
    {
      path: 'staffDetail/:athleteId/:status/:type',
      loadChildren: './staffDetail/staffDetail.module#StaffDetailModule'
    },
    {
      path: 'injuryReport/:purl/:id',
      loadChildren: './injuryReport/injuryReport.module#InjuryReportModule'
    },
    {
      path: 'newInjuryReport/:param',
      loadChildren: './newInjuryReport/newInjuryReport.module#NewInjuryReportModule'
    },
    {
      path: 'Settings',
      loadChildren: './settings/settings.module#SettingModule'
    },
    {
      path: 'Staff',
      loadChildren: './staff/staff.module#StaffModule'
    },
    {
      path: 'Teams',
      loadChildren: './teams/teams.module#TeamModule'
    },
      {
          path: 'editTeam/:teamlId',
          loadChildren: './newTeam/newTeam.module#NewTeamModule'
      },
      {
          path: 'newTeam',
          loadChildren: './newTeam/newTeam.module#NewTeamModule'
      }
  ]
}, {
  path: '',
  component: AuthLayoutComponent,
  children: [{
    path: 'login',
   // loadChildren: './session/session.module#SessionModule'
    loadChildren: './login/login.module#LogindModule'
  }]
}, {
  path: '**',
  redirectTo: 'session/404'
}];
