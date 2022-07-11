import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MdMenuModule } from '@angular/material';


import {CoreModule} from '../core.module';
import { PaymentComponent } from "./payment";
import { PaymentRoutes } from "./payment.routing";

@NgModule({
  imports: [
    CommonModule,
    CoreModule,
    RouterModule.forChild(PaymentRoutes),
    MdMenuModule
  ],
  declarations: [
    PaymentComponent
  ]
})
export class PaymentModule { }
