import {Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';

import {Observable} from 'rxjs/Rx';
import {CommonService} from './commonService'

@Injectable()

export class loginService {
    constructor(private http:HttpClient) { }
    checkLogin(data) {
        var respData = CommonService.noAuthReq('web/api/v1/admin/login');
        return this.http.post(respData.url, data, { headers: respData.headers }).pipe(map(res => res));;

    }
    changePasswod(data) {
        var respData = CommonService.authReq('api/v1/user/change_password');
        return this.http.post(respData.url, data, {headers: respData.headers}).pipe(map(res => res))

    }
    createTenant(data) {
        var respData = CommonService.noAuthReq('web/api/v1/admin/signup');
        return this.http.post(respData.url, data, {headers: respData.headers}).pipe(map(res => res))
    }
    forgotPassword(data) {
        var respData = CommonService.noAuthReq('api/v1/user/forgot_password');
        return this.http.post(respData.url, data, {headers: respData.headers}).pipe(map(res => res))
    }
    verfifyOtp(data) {
        var respData = CommonService.noAuthReq('web/api/v1/verify_admin_details');        
        return this.http.post(respData.url, data, {headers: respData.headers}).pipe(map(res => res))
    }
    resendVerification(data) {
        var respData = CommonService.noAuthReq('web/api/v1/resend_verfication');        
        return this.http.post(respData.url, data, {headers: respData.headers}).pipe(map(res => res))
    }
    logoutService() {
        // var respData = CommonService.noAuthReq('web/api/v1/admin/login');
        // return this.http.post(respData.url, data, {headers: respData.headers}).pipe(map(res => res))
        // return ({'statusCode:200' , 'message':'LogoutSuccessfully'});

    }
}