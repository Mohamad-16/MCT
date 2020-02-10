import { Component, EventEmitter, Output, Input } from '@angular/core';
import { MESSAGES } from "../../services/messages/messages.services";
import { MatSnackBar } from '@angular/material';
import { ErrorshowService } from '../../services/error_show.service';
import * as $ from 'jquery';
import * as _ from 'underscore';

@Component({
    selector: "fileUpload2",
    templateUrl: "fileUpload2.html",
    styleUrls: ["fileUpload.scss"]
})

export class fileUpload2 {
    /*
        In this component Used in same page second one time using and auto focus also needed in textarea component
    
         */
    file2: any;
    @Output() emitfunc = new EventEmitter();
    @Input() filetypes2?: any
    @Input() fileSizes2?: any
    @Input() indexValue?: any
    indexOf: any;
    aryvalues: any = [];
    localStore: any = localStorage;
    constructor(public snackBar: MatSnackBar, public ErrorshowService: ErrorshowService) {
    }
    liestenclick() {
        $('#file2Input').click();

        this.localStore.setItem("keyValue", this.indexValue);
    }

    changeListner(event) {


        var index = this.localStore.getItem("keyValue");
        if (typeof this.filetypes2 != 'undefined' && this.filetypes2.length > 0) {

            var ext = this.getExtension(event.target.files[0].name);
            var fileType = event.target.files[0].type;
            var fileSize = event.target.files[0].size / 1048576;
            //console.log(ext);
            //console.log(fileType);
            //console.log("fileSize", fileSize)
            if (ext) {
                //console.log(ext);
                if (this.filetypes2.indexOf(ext.toLowerCase()) == -1) {
                    this.ErrorshowService.showRespMesg({ statusCode: 400, statusMessage: MESSAGES.msg["ERR14"] })
                    // this.snackBar.open(MESSAGES.msg["ERR14"], '', {
                    //     duration: 3000,
                    //     extraClasses: ['blue-snackbar']
                    // });
                } else if (fileType.slice(0, 5) == "image" && fileSize > this.fileSizes2[0]) {
                    this.ErrorshowService.showRespMesg({ statusCode: 400, statusMessage: MESSAGES.msg["ERR16"] })
                    // this.snackBar.open(MESSAGES.msg["ERR16"], '', {
                    //     duration: 3000,
                    //     extraClasses: ['blue-snackbar']
                    // });
                } else if (fileType.slice(0, 5) == "video" && fileSize > this.fileSizes2[1]) {
                    this.ErrorshowService.showRespMesg({ statusCode: 400, statusMessage: MESSAGES.msg["ERR28"] })
                    // this.snackBar.open(MESSAGES.msg["ERR28"], '', {
                    //     duration: 3000,
                    //     extraClasses: ['blue-snackbar']
                    // });
                }
                else {
                    //console.log(4)
                    this.emitfunc.emit({ event, index, });
                    this.localStore.removeItem("keyValue");
                }
            }
        }
        else {
            this.emitfunc.emit({ event, index });
            this.localStore.removeItem("keyValue");
        }

    }

    getExtension(filename) {
        var parts = filename.split('.');
        return parts[parts.length - 1];
    }

}



