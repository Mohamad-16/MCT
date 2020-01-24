import { Component, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, FormControl, ReactiveFormsModule } from '@angular/forms';
import { MapService } from '../services/errMapServices/errMapService';
import { loginService } from '../services/login.service';
import { SettingService } from '../services/settingService';
import { MESSAGES } from "../services/messages/messages.services";
import { REGEX } from "../services/regx.service";
import { ToastsManager } from 'ng2-toastr';
import { ErrorshowService } from '../services/error_show.service';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss']
})

export class LoginComponent {
    login: any;
    forgot: any;
    showLogin: boolean = true;
    loginLoder = false;
    errorMap: any;
    pass_resetDone: boolean = false;
    public form: FormGroup;
    rememberLogin = false;
    showLoader = false;
    list: any = {
        status: false
    }

    constructor(public SettingService: SettingService, public ErrorshowService: ErrorshowService, public toastr: ToastsManager, vcr: ViewContainerRef, private fb: FormBuilder, private router: Router, public loginService: loginService) {
        this.errorMap = new MapService();
        this.toastr.setRootViewContainerRef(vcr);
        this.logAmplitudeEvent('ADMIN_LOGIN')
    }

    ngOnInit() {
        this.login = {
            emailId: '',
            pwd: '',
            rememberLogin: false
        };

        this.forgot = {
            emailId: ''
        }

        this.form = this.fb.group({
            uname: [null, Validators.compose([Validators.required])], password: [null, Validators.compose([Validators.required])]
        });

        this.rememberLoginFunc();

        /* this.form = this.fb.group ( {
             uname: [null , Validators.compose ( [ Validators.required ] )] , password: [null , Validators.compose ( [ Validators.required ] )]
         } );*/
    }

    //log amplitude event 
    logAmplitudeEvent(eventName): void {
        let amplitudeData = {
            eventName: eventName,
            eventProperties: {}
        }
        this.ErrorshowService.logAmplitudeEvent(amplitudeData);
    };

    rememberLoginFunc() {
        console.log('rememberLoginFunc');
        let auth = localStorage.getItem('authorization');

        if (auth) {
            this.router.navigate(['/home']);
        }
        // var userObj = JSON.parse(localStorage.getItem('profile'));
        // console.log('userObj', userObj);
        // if (userObj && userObj.rememberLogin == 'yes') {
        //     this.login = {
        //         emailId: this.login.emailId,
        //         pwd: this.login.pwd,
        //         rememberLogin: true
        //     };
        //     this.loginFn();
        // }
    }

    generateUniqId() {
        let uuidLength = 32;
        let uuid = '';
        for (let i = 0; i < uuidLength; i++) {
            uuid = uuid + String.fromCharCode(97 + Math.floor(Math.random() * i));
            if (i == 7 || i == 15 || i == 23) {
                uuid = uuid + '-'
            }
        }
        return uuid;
    }

    loginFn() {

        if (this.validateLogin(0)) {
            this.loginLoder = true;
            let obj = {
                "email": this.login.emailId,
                "password": this.login.pwd,
                "device": {
                    "platform": "WEB",
                    "deviceId": localStorage.getItem('pushToken') ? localStorage.getItem('pushToken') : this.generateUniqId(),
                    "pushToken": localStorage.getItem('pushToken') ? localStorage.getItem('pushToken') : "UNKNOWN",
                    "os": 'ubuntu',
                    "version": 'unknown',
                    "deviceName": 'unknown'
                }
            }
            this.loginService.checkLogin(obj).subscribe(
                data => {
                    if (data.statusCode == '200') {
                        localStorage.setItem('authorization', data.result.jwtToken);
                        localStorage.setItem('profile', JSON.stringify(data.result));
                        this.SettingService.getClubInformation().subscribe(
                            datas => {
                                localStorage.setItem('clubName', datas.result.clubName);
                                this.SettingService.refreshClubName()
                            },
                            err => {

                            }
                        )
                        if (data.result.needToChangePassword) {
                            this.router.navigate(['/changePassword']);
                        } else {
                            this.router.navigate(['/home']);
                        }
                        this.loginLoder = false;
                    }
                },
                err => {
                    console.log('error', err._body);
                    let errorResponse = JSON.parse(err._body)
                    if (errorResponse.statusCode == 401 && errorResponse.error.message != "Invalid Credentials") {
                        errorResponse.error.message = "Your club has been deactivated. Please contact Admin for more details"
                    }
                    this.loginLoder = false;
                    errorResponse.isLoginResponse = true
                    this.ErrorshowService.showRespMesg(errorResponse);
                },
            );
        }
    }

    forgotFn() {
        console.log('pppp', this.validateForgot(0));
        if (this.validateForgot(0)) {
            
            let obj = {
                "email": this.forgot.emailId
            }
            this.loginService.forgotPassword(obj).subscribe(
                data => {
                    if (data.statusCode == '200') {
                        this.pass_resetDone = true;
                        this.ErrorshowService.showRespMesg(data);
                    }
                    this.pass_resetDone = true;
                },
                err => {
                    this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                },
            );
        }
    }



    validateLogin(validateCode: number) {
        if (validateCode == 0) {
            this.errorMap = new MapService();
        }
        if (validateCode == 0 || validateCode == 1) {
            if (this.login.emailId == undefined
                || this.login.emailId == null
                || this.login.emailId == "") {
                this.errorMap.put("emailId", MESSAGES.msg["ERR1"]);
            } else {
                var regexp = new RegExp(REGEX.email);
                if (!regexp.test(this.login.emailId)) {
                    this.errorMap.put("emailId", MESSAGES.msg["ERR2"]);
                } else {
                    this.errorMap.remove("emailId");
                }
            }
        }
        if (validateCode == 0 || validateCode == 2) {
            if (this.login.pwd == undefined
                || this.login.pwd == null
                || this.login.pwd == "") {
                this.errorMap.put("pwd", MESSAGES.msg["ERR3"]);
            } else {
                this.errorMap.remove("pwd");
            }
        }

        if (this.errorMap.isEmpty()) {
            return true;
        } else {
            return false;
        }
    }
    validateForgot(validateCode: number) {
        if (validateCode == 0) {
            this.errorMap = new MapService();
        }
        if (validateCode == 0 || validateCode == 1) {
            if (this.forgot.emailId == undefined
                || this.forgot.emailId == null
                || this.forgot.emailId == "") {
                this.errorMap.put("forgotEmail", MESSAGES.msg["ERR1"]);
            } else {
                var regexp = new RegExp(REGEX.email);
                if (!regexp.test(this.forgot.emailId)) {
                    this.errorMap.put("forgotEmail", MESSAGES.msg["ERR2"]);
                } else {
                    this.errorMap.remove("forgotEmail");
                }
            }
        }
        if (this.errorMap.isEmpty()) {
            return true;
        } else {
            return false;
        }
    }

    toggleLoginForgot() {
        this.errorMap = new MapService();
        this.showLogin = !this.showLogin;
    }

    donePassReset() {
        this.showLogin = true;
        this.pass_resetDone = false;
    }
}

