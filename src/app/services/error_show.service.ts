import { Injectable, ViewContainerRef } from '@angular/core';
import { Http } from '@angular/http';
import { ToastsManager } from 'ng2-toastr/ng2-toastr';
import { Router } from '@angular/router';
import { loginService } from '../services/login.service';
import { MdDialogRef, MdDialog, MdDialogConfig } from '@angular/material';
import { RespMsgComponent } from '../shared/dialouges/resp-msg/resp-msg';
import { from } from 'rxjs/observable/from';
import { MessagingService } from './message.service';
import * as _ from "underscore"
@Injectable()
export class ErrorshowService {
    state: any;
    showerror: any;
    dialogRef: MdDialogRef<RespMsgComponent>;
    modelConfig: MdDialogConfig = {
        disableClose: false,
        height: '30%',
        width: '60%',
        position: {
            top: '',
            bottom: '',
            left: '',
            right: ''
        }
    }

    constructor(private router: Router,
        public http: Http,
        public toastr: ToastsManager,
        public loginService: loginService,
        public dialog: MdDialog,
        public messagingService: MessagingService) { }

    Showerror(errorObj) {

        this.showRespMesg(errorObj)

    }

    //show response messages in  dialog
    showRespMesg(resObj,modelConfig:MdDialogConfig={}) {
        if (resObj.statusCode == '401' && this.router.url === '/login' && !resObj.isLoginResponse) {
            return
        }
        this.dialogRef = this.dialog.open(RespMsgComponent,_.extend(_.clone(this.modelConfig),modelConfig))
        this.dialogRef.componentInstance.data = this.formResponse(resObj);
    }

    //form  response dialog data
    formResponse(data) {
        //console.log('data', data);

        let resObj = {};
        let amplitudeData = {};
        if (data.statusCode == '200') {
            resObj["header"] = "Success";
            resObj["message"] = data.result ? data.result : (data.statusMessage ? data.statusMessage : 'Success');
            amplitudeData['eventName'] = "SUCCESS_RES",
                amplitudeData['eventProperties'] = data;
        } else if (data.statusCode == '201') {
            resObj["header"] = "Success";
            resObj["message"] = data.result ? data.result : (data.statusMessage ? data.statusMessage : 'Success');
            amplitudeData['eventName'] = "SUCCESS_RES",
                amplitudeData['eventProperties'] = data;
        } else if (data.statusCode == '401') {
            resObj["header"] = "Error"
            if (this.router.url !== '/login') {
                resObj["message"] = "Session expired, Please login again"
            }
            else {
                resObj["message"] = (data.error && data.error.message) ? data.error.message : "Authorization expired, please login again and retry";
            }
            amplitudeData['eventName'] = "ERROE_RES",
                amplitudeData['eventProperties'] = data;
            localStorage.clear();
            this.messagingService.getPermission()
            this.router.navigate((['login']));
        }
        else if (Number(data.statusCode) >= 500 && Number(data.statusCode) < 600) {
            resObj["header"] = "Error";
            resObj["message"] = (data.error && data.error.message) ? data.error.message : "Server problem, can't connect with server";
            amplitudeData['eventName'] = "Server_Error",
                amplitudeData['eventProperties'] = data;
        }
        else {
            resObj["header"] = "Error"
            resObj["message"] = (data.error && data.error.message) ? data.error.message : data.statusMessage;
            amplitudeData['eventName'] = "ERROR_RES",
                amplitudeData['eventProperties'] = data;
        }
        this.logAmplitudeEvent(amplitudeData)
        return resObj;
    }

    showInformation(title, message) {
        this.dialogRef = this.dialog.open(RespMsgComponent, this.modelConfig)
        this.dialogRef.componentInstance.data = {
            header: title, message: message
        }
    }

    logAmplitudeEvent(amplitudeData) {
        amplitudeData['userProperties'] = {};
        if (localStorage.getItem('profile')) {
            amplitudeData['eventProperties']['userId'] = JSON.parse(localStorage.getItem('profile'))['id'];
            amplitudeData['userProperties']['User ID'] = JSON.parse(localStorage.getItem('profile'))['id'];
        }
        if (localStorage.getItem('clubName')) {
            amplitudeData['eventProperties']['clubName'] = localStorage.getItem('clubName');
        }
        //console.log('amplitudeData', amplitudeData);

        window['amplitude'].getInstance().logEvent(amplitudeData.eventName, amplitudeData.eventProperties)
    };

}