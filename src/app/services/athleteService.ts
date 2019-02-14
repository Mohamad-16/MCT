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

    getTeamList(dataObj) {
        let proObj =  JSON.parse(localStorage.getItem('profile'))
        dataObj['tId'] = proObj.tId;
        var respData = CommonService.authReq('web/api/teams/list');
        return this.http.post(respData.url, dataObj, { headers: respData.headers }).map(res => res.json())
    }

    getCalenderList(data) {
        var respData = CommonService.authReq('web/api/calendar/event/list');
        return this.http.post(respData.url,data, { headers: respData.headers }).map(res => res.json());
    }

}