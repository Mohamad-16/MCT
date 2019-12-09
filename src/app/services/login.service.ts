import {Injectable} from '@angular/core';
import {Http, Response} from '@angular/http';
import 'rxjs/add/operator/map';

import {Observable} from 'rxjs/Rx';
import {CommonService} from './commonService'

@Injectable()

export class loginService {
    constructor(private http:Http) { }
    checkLogin(data) {
        var respData = CommonService.noAuthReq('web/api/v1/admin/login');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json());;

    }
    changePasswod(data) {
        var respData = CommonService.authReq('api/v1/user/change_password');
        return this.http.post(respData.url, data, {headers: respData.headers}).map(res => res.json())

    }
    createTenant(data) {
        var respData = CommonService.noAuthReq('web/api/v1/admin/signup');
        return this.http.post(respData.url, data, {headers: respData.headers}).map(res => res.json())
    }
    forgotPassword(data) {
        var respData = CommonService.noAuthReq('api/v1/user/forgot_password');
        return this.http.post(respData.url, data, {headers: respData.headers}).map(res => res.json())
    }
    verfifyOtp(data) {
        var respData = CommonService.noAuthReq('web/api/v1/verify_admin_details');        
        return this.http.post(respData.url, data, {headers: respData.headers}).map(res => res.json())
    }
    resendVerification(data) {
        var respData = CommonService.noAuthReq('web/api/v1/resend_verfication');        
        return this.http.post(respData.url, data, {headers: respData.headers}).map(res => res.json())
    }
    logoutService() {
        // var respData = CommonService.noAuthReq('web/api/v1/admin/login');
        // return this.http.post(respData.url, data, {headers: respData.headers}).map(res => res.json())
        // return ({'statusCode:200' , 'message':'LogoutSuccessfully'});

    }
}