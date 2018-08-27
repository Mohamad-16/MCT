/**
 * Created by hmspl on 18/8/17.
 */
/**
 * Created by saravanan on 15/12/16.
 */
import {Component,Input} from '@angular/core';
declare var $:any;
@Component({
    selector: 'loader',
    template: `
               <div class="spinner" *ngIf="loaderStatus">
  <span class="ball-1"></span>
  <span class="ball-2"></span>
  <span class="ball-3"></span>
  <span class="ball-4"></span>
  <span class="ball-5"></span>
  <span class="ball-6"></span>
  <span class="ball-7"></span>
  <span class="ball-8"></span>
</div>`,
    styleUrls: ['loader.less']

})
export class LoaderComponent {
    @Input() loaderStatus:boolean;
    constructor(){

    }

}