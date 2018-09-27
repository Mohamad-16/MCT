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
 <img src="../../../assets/images/loader-cheer.gif" height="175px">
 <h5>Please Wait...</h5>
</div>`,
    styleUrls: ['loader.less']

})
export class LoaderComponent {
    @Input() loaderStatus:boolean;
    constructor(){

    }

}