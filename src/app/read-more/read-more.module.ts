import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReadMoreComponent } from './read-more.component';
import { SafePipe } from '../safe.pipe';
import { LinkifyPipe } from 'app/pipes/linkify.pipe';
@NgModule({
  imports: [
    CommonModule
  ],
  declarations: [ReadMoreComponent, SafePipe,LinkifyPipe],
  exports: [ReadMoreComponent, SafePipe]
})
export class ReadMoreModule {

}
