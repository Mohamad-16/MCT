import { Injectable } from '@angular/core';

export interface BadgeItem {
  type: string;
  value: string;
}

export interface ChildrenItems {
  state: string;
  name: string;
  type?: string;
}

export interface Menu {
  state: string;
  name: string;
  info: string;
  type: string;
  icon: string;
  activeClass: boolean;
  badge?: BadgeItem[];
  children?: ChildrenItems[];
}
let MENUITEMS = [
  // const MENUITEMS = [
  {
    state: 'home',
    name: 'Dashboard',
    info: 'Dashboard',
    type: 'link',
    icon: 'micondashboard',
    activeClass: true
  },
  /* {
     state: 'apps',
     name: 'APPS',
     type: 'sub',
     icon: 'apps',
     badge: [
       {type: 'red', value: '5'}
     ],
     children: [
       {state: 'calendar', name: 'CALENDAR'},
       {state: 'media', name: 'MEDIA'},
       {state: 'messages', name: 'MESSAGES'},
       {state: 'social', name: 'SOCIAL'},
       {state: 'chat', name: 'CHAT'}
     ]
   },*/
  /* {
     state: 'widgets',
     name: 'WIDGETS',
     type: 'link',
     icon: 'photo'
   },*/
  {
    state: 'Calendar',
    name: 'Calendar',
    info: 'Calendar & Event Creation',
    type: 'link',
    icon: 'miconcalender1',
    activeClass: false
  },
  {
    state: 'athelete',
    name: 'Athlete',
    info: 'Athletes',
    type: 'link',
    icon: 'miconathlete',
    activeClass: false
  },

  {
    state: 'Staff',
    name: 'Staff',
    info: 'Staff',
    type: 'link',
    icon: 'miconStaff',
    activeClass: false
  },
  {
    state: 'Teams',
    name: 'Teams',
    info: 'Teams',
    type: 'link',
    icon: 'miconTeams',
    activeClass: false
  },
  {
    state: 'Settings',
    name: 'Settings',
    info: 'Club Set Up',
    type: 'link',
    icon: 'miconsettings',
    activeClass: false,
    children: [
      { state: 'editor', name: 'EDITOR' }
    ]
  },
  /*  {
      state: 'forms',
      name: 'FORMS',
      type: 'sub',
      icon: 'looks_3',
      children: [
        {state: 'editor', name: 'EDITOR'},
        {state: 'validation', name: 'VALIDATION'},
        {state: 'upload', name: 'UPLOAD'},
        {state: 'tree', name: 'TREE'},
      ]
    },*/
  /* {
     state: 'tables',
     name: 'TABLES',
     type: 'sub',
     icon: 'format_line_spacing',
     badge: [
       {type: 'blue-grey', value: '8'
       }
     ],
     children: [
       {state: 'fullscreen', name: 'FULLSCREEN'},
       {state: 'editing', name: 'EDITING'},
       {state: 'filter', name: 'FILTER'},
       {state: 'paging', name: 'PAGING'},
       {state: 'sorting', name: 'SORTING'},
       {state: 'pinning', name: 'PINNING'},
       {state: 'selection', name: 'SELECTION'},
     ]
   },*/
  /*{
    state: 'charts',
    name: 'CHARTS',
    type: 'link',
    icon: 'show_chart',
  },
  {
    state: 'maps',
    name: 'MAPS',
    type: 'sub',
    icon: 'navigation',
    badge: [
      {type: 'green', value: 'new'
      }
    ],
    children: [
      {state: 'google', name: 'GOOGLE'},
      {state: 'leaflet', name: 'LEAFLET'}
    ]
  },
  {
    state: 'dragndrop',
    name: 'DND',
    type: 'link',
    icon: 'show_chart',
  },
  {
    state: 'pages',
    name: 'PAGES',
    type: 'sub',
    icon: 'pages',
    children: [
      {state: 'invoice', name: 'INVOICE'},
      {state: 'timeline', name: 'TIMELINE'},
      {state: 'user', name: 'USER'},
      {state: 'blank', name: 'BLANK'},
      {state: 'pricing', name: 'PRICING'},
    ]
  },
  {
    state: 'session',
    name: 'SESSION',
    type: 'sub',
    icon: 'face',
    children: [
      {state: '404', name: '404'},
      {state: 'error', name: 'ERROR'},
      {state: 'signin', name: 'SIGNIN'},
      {state: 'signup', name: 'SIGNUP'},
      {state: 'forgot', name: 'FORGOT'},
      {state: 'lockscreen', name: 'LOCKSCREEN'},
    ]
  },
  {
    state: 'http://primer.nyasha.me/docs',
    name: 'DOCS',
    type: 'extTabLink',
    icon: 'local_library'
  }*/
];

@Injectable()
export class MenuItems {
  getAll(): Menu[] {
    return MENUITEMS;
  }

  add(menu: Menu) {
    MENUITEMS.push(menu);
  }
}
