import {Injectable} from '@angular/core';
import {Http, Response} from '@angular/http';
import {Observable} from 'rxjs/Rx';
import {CommonService} from './commonService'

@Injectable()

export class AccountService {

    constructor(private http:Http) { }

    loginService(data) {
        var respData = CommonService.noAuthReq('account/login');
        return this.http.post(respData.url, data, {headers: respData.headers}).map(res => res.json())

    }
}