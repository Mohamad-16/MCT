import { Component , EventEmitter , Output , Input } from '@angular/core';
import {MESSAGES} from "../../services/messages/messages.services";
import {MdSnackBar} from '@angular/material';
import * as $ from 'jquery';

@Component({
    selector : "fileUpload1",
    templateUrl : "fileUpload.html",
    styleUrls : ["fileUpload.scss"]
})

export class fileUpload1  {

    file1 : any;
    @Output() emitfun = new EventEmitter()
    @Input() filetypes ?: any

    constructor(public snackBar: MdSnackBar){

    }

    liestenclick(){
        $('#file1Input').click();
    }

    changeListner(event){
      //  console.log('event changeee...', event);
        if(typeof this.filetypes != 'undefined' && this.filetypes.length > 0) {
            var ext = this.getExtension(event.target.files[0].name);
            if(ext){
                if(this.filetypes.indexOf(ext)!=-1){
                    this.emitfun.emit(event);
                }else{
                    this.snackBar.open(MESSAGES.msg["delete_success"],'', {
                        duration: 1500
                    });
                }
            }
        }
        else {
            this.emitfun.emit(event);
        }

    }

    getExtension(filename) {
        var parts = filename.split('.');
        return parts[parts.length - 1];
    }

}



