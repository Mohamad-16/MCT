import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { from } from 'rxjs/observable/from';
import { VerificationComponent } from './verification.component';

export const VerificationRoutes: Routes = [
  {
    path: '',
    component: VerificationComponent
  }
];
