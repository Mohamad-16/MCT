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
    @Input() fileSizes ?: any
    constructor(public snackBar: MdSnackBar){
    }

    liestenclick(){
        $('#file1Input').click();
    }

    changeListner(event){
      //  console.log('event changeee...', event);
        if(typeof this.filetypes != 'undefined' && this.filetypes.length > 0) {
            var ext = this.getExtension(event.target.files[0].name);
            var fileType = event.target.files[0].type;
            var fileSize = event.target.files[0].size / 1048576;
            console.log(ext);
            console.log(fileSize);
            console.log(fileType);
            console.log(this.fileSizes);
            console.log(event.target.files[0]);
            if(ext){
                if(this.filetypes.indexOf(ext.toLowerCase())==-1) {
                    this.snackBar.open(MESSAGES.msg["ERR14"], '', {
                        duration: 3000
                    });
                }else if(fileType.slice(0,5) == "image" && fileSize > this.fileSizes[0]){
                    this.snackBar.open(MESSAGES.msg["ERR16"],'', {
                        duration: 3000
                    });
                }else if(fileType.slice(0,5) == "video" && fileSize > this.fileSizes[1]){
                    this.snackBar.open(MESSAGES.msg["ERR28"],'', {
                        duration: 3000
                    });
                }
                else {
                    console.log("Fired 2 " + event);
                    this.emitfun.emit(event);
                }


            }
        }
        else {
            console.log("Fired 3" + event);
            this.emitfun.emit(event);
        }

    }

    getExtension(filename) {
        var parts = filename.split('.');
        return parts[parts.length - 1];
    }

}



