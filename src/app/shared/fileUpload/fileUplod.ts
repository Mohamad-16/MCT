import { Component, EventEmitter, Output, Input, OnInit } from '@angular/core';
import { MESSAGES } from "../../services/messages/messages.services";
import { MdSnackBar } from '@angular/material';
import { ErrorshowService } from '../../services/error_show.service';
import * as $ from 'jquery';
import * as _ from 'underscore';

@Component({
    selector: "fileUpload1",
    templateUrl: "fileUpload.html",
    styleUrls: ["fileUpload.scss"]
})

export class fileUpload1 implements OnInit {



    file1: any;
    @Output() emitfun = new EventEmitter();
    @Input() filetypes?: any
    @Input() fileSizes?: any
    @Input() id?: string

    identifier: string

    constructor(public snackBar: MdSnackBar, public ErrorshowService: ErrorshowService, ) {
    }

    ngOnInit(): void {
        this.identifier = !_.isEmpty(this.id) ? this.id : "file1Input"
    }




    liestenclick() {
        console.log(this.identifier)
        $(`#${this.identifier}`).click();
    }

    changeListner(event) {
        //  console.log('event changeee...', event);
        console.log(this.filetypes);
        if (typeof this.filetypes != 'undefined' && this.filetypes.length > 0) {
            var ext = this.getExtension(event.target.files[0].name);
            var fileType = event.target.files[0].type;
            var fileSize = event.target.files[0].size / 1048576;
            console.log(ext);
            console.log(fileType);
            console.log("fileSize", fileSize);

            // console.log(ext);
            // console.log(fileSize);
            // console.log(fileType);
            // console.log(this.fileSizes);
            // console.log(event.target.files[0]);
            if (ext) {
                if (this.filetypes.indexOf(ext.toLowerCase()) == -1) {
                    console.log(this.filetypes);
                    this.ErrorshowService.showRespMesg({ statusCode: 400, statusMessage: MESSAGES.msg["ERR14"] })
                    // this.snackBar.open(MESSAGES.msg["ERR14"], '', {
                    //     duration: 3000,
                    //     extraClasses: ['blue-snackbar']
                    // });
                } else if (fileType.slice(0, 5) == "image" && fileSize > this.fileSizes[0]) {
                    this.ErrorshowService.showRespMesg({ statusCode: 400, statusMessage: MESSAGES.msg["ERR16"] })
                    // this.snackBar.open(MESSAGES.msg["ERR16"], '', {
                    //     duration: 3000,
                    //     extraClasses: ['blue-snackbar']
                    // });
                } else if (fileType.slice(0, 5) == "video" && fileSize > this.fileSizes[1]) {
                    this.ErrorshowService.showRespMesg({ statusCode: 400, statusMessage: MESSAGES.msg["ERR28"] })
                    // this.snackBar.open(MESSAGES.msg["ERR28"], '', {
                    //     duration: 3000,
                    //     extraClasses: ['blue-snackbar']
                    // });
                }
                // else if (fileType.slice(0, 5) == "audio" && fileSize > this.fileSizes[1]) {
                //     this.ErrorshowService.showRespMesg({ statusCode: 400, statusMessage: MESSAGES.msg["ERR28"] })

                // }
                else {
                    this.emitfun.emit(event);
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



