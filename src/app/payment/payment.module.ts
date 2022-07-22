import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MdMenuModule, MdTooltipModule } from '@angular/material';


import {CoreModule} from '../core.module';
import { PaymentComponent } from "./payment";
import { PaymentRoutes } from "./payment.routing";
import {SubscriptionList, Subscription} from './subscriptionList/subscriptionlist'

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(PaymentRoutes),
    MdMenuModule,
    MdTooltipModule
  ],
  declarations: [
    PaymentComponent,
    SubscriptionList,
    Subscription
  ],
  entryComponents: [Subscription]
})
export class PaymentModule { }
