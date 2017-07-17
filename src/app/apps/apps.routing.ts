import { Routes } from '@angular/router';

import { CalenderView } from '../calender/calenderView';

export const AppsRoutes: Routes = [{
  path: '',
  children: [{
    path: 'calendar',
    component: CalenderView
  }]
}];
