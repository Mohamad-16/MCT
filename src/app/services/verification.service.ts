import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { CommonService } from './commonService'

@Injectable()

export class VerificationService {

    constructor(private http: HttpClient) { }

    verifyEmail(data) {
        var respData = CommonService.noAuthReq('web/api/v1/verify_admin_details');
        return this.http.post(respData.url, data, {headers: respData.headers}).pipe(map(res => res))
    }
}