import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { CommonService } from './commonService'

@Injectable()

export class VerificationService {

    constructor(private http: Http) { }

    verifyEmail(data) {
        var respData = CommonService.noAuthReq('web/api/v1/verify_admin_details');
        return this.http.post(respData.url, data, {headers: respData.headers}).map(res => res.json())
    }
}