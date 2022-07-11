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
let MENUITEMS: Menu[] = [
  {
    state: 'home',
    name: 'Dashboard',
    info: 'Dashboard',
    type: 'link',
    icon: 'micondashboard',
    activeClass: true
  },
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
  {
    state: 'Payment',
    name: 'Payment',
    info: 'Payment set up',
    type: 'link',
    icon: 'miconpayment',
    activeClass: false
  }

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
