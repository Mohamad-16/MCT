import { Component , EventEmitter , Output , ElementRef } from '@angular/core';
import * as $ from 'jquery';

@Component({
    selector : "fileUpload1",
    templateUrl : "fileUpload.html",
    styleUrls : ["fileUpload.scss"]
})

export class fileUpload1  {

    file1 : any;
    @Output() emitfun = new EventEmitter()


    liestenclick(){
        $('#file1Input').click();
    }

    changeListner(event){
      //  console.log('event changeee...', event);
        this.emitfun.emit(event);
    }

}



