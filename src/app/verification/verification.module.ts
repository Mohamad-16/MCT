import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VerificationComponent } from './verification.component';
import { from } from 'rxjs/observable/from';
import { RouterModule } from '@angular/router';
import { VerificationRoutes } from './verification.routing.module';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(VerificationRoutes)
  ],
  declarations: [VerificationComponent]
})
export class VerificationModule { }
