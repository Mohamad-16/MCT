import {Injectable, ViewContainerRef} from '@angular/core';
import {Http} from '@angular/http';
import { ToastsManager } from 'ng2-toastr/ng2-toastr';
import { Router } from '@angular/router';
import { loginService } from '../services/login.service';
import { MdDialogRef,MdDialog } from '@angular/material';
import { RespMsgComponent } from '../shared/dialouges/resp-msg/resp-msg';
import { from } from 'rxjs/observable/from';

@Injectable()
export class ErrorshowService {
    state: any;
    showerror:any;
    dialogRef: MdDialogRef<RespMsgComponent>;
    modelConfig: any = {
        disableClose: false,
        height: '30%',
        width: '30%',
        "min-height": '200px',
        position: {
            top: '',
            bottom: '',
            left: '',
            right: ''
        }
    }

    constructor( private router : Router,
        public http: Http,
        public toastr: ToastsManager, 
        public loginService: loginService,
        public dialog: MdDialog) {}

    Showerror(errorObj) {
        console.log('error mesage here',errorObj);
        if (errorObj.statusCode == '400') {
            this.toastr.error(errorObj.error.message, '');
        } else if (errorObj.statusCode == '401') {
            this.toastr.error(errorObj.error.message, '');
            this.router.navigate((['login']));
            // this.loginService.logoutService().subscribe({
            //         // data => { localStorage.clear(); setTimeout(()=>{this.state.go('appHome.home');},500);},
            //         // err => {
            //         //     localStorage.clear();
            //         //     setTimeout(()=>{
            //         //         this.state.go('appHome.home');
            //         //     },500);

            //         //     //this.showerror=JSON.parse(err._body);
            //         //     //this.Showerror(this.showerror.statusCode);
            //     }
            //);

        } else if (errorObj.statusCode == '400') {
            this.toastr.error(errorObj.error.message, '');
            this.router.navigate((['login']));
            // this.loginService.logoutService().subscribe(
            //         data => { localStorage.clear(); setTimeout(()=>{ this.state.go('appHome.home');},500);},
            //         err => {
            //             localStorage.clear();
            //         //this.showerror=JSON.parse(err._body);
            //             setTimeout(()=>{
            //                 this.state.go('appHome.home');
            //             },500);
            //         //this.Showerror(this.showerror.statusCode);
            //     }
            // );
        } else {
            // localStorage.clear();
            this.toastr.error(errorObj.error, '');
        }


    }

    //show response messages in  dialog
    showRespMesg(resObj) {
        this.dialogRef = this.dialog.open(RespMsgComponent, this.modelConfig)
        this.dialogRef.componentInstance.data = this.formResponse(resObj);
    }

    //form  response dialog data
    formResponse(data) {
        console.log('data', data);
        
        let resObj = {}
        if (data.statusCode=='200') {
            resObj["header"] = "Success...!";
            resObj["message"] = data.result? data.result: (data.statusMessage? data.statusMessage: 'Success...!');
        } else if (data.statusCode=='201') {
            resObj["header"] = "Success...!";
            resObj["message"] = data.result? data.result: (data.statusMessage? data.statusMessage: 'Success...!');
        } else if(data.statusCode=='401') {
            resObj["header"] = "Error...!"
            resObj["message"] = (data.error && data.error.message)?data.error.message: "Authorization expired, please login again and retry";
            localStorage.clear(); 
            setTimeout(()=>{this.state.go('appHome.home')});
        }else {
            resObj["header"] = "Error...!"
            resObj["message"] = (data.error && data.error.message)?data.error.message: data.statusMessage;
        }
        return resObj;
    }

}