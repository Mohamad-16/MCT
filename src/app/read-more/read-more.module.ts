import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReadMoreComponent } from './read-more.component';
import { SafePipe } from '../safe.pipe';
@NgModule({
  imports: [
    CommonModule
  ],
  declarations: [ReadMoreComponent, SafePipe],
  exports: [ReadMoreComponent, SafePipe]
})
export class ReadMoreModule {

}
