import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { Observable } from 'rxjs/Rx';
import { CommonService } from './commonService'

@Injectable()

export class AthleteService {

    constructor(private http: Http) {}
    upadateBasicInfo(obj) {
        var respData = CommonService.authReq('web/api/user/basic_profile');
        return this.http.put(respData.url,obj, { headers: respData.headers }).map(res => res.json())
    }

}