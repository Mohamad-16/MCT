import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { Observable, Subject } from 'rxjs/Rx';
import { CommonService } from './commonService'

@Injectable()

export class TeamService {

    private subject = new Subject();
    constructor(private http: Http) { }

    refreshTeamList(): void {
        this.subject.next("Refresh Chat");
    }

    refreshChatList(): Observable<any> {
        return this.subject.asObservable();
    }

    getTeamList(dataObj) {
        let proObj = JSON.parse(localStorage.getItem('profile'))
        dataObj['tId'] = proObj.tId;
        var respData = CommonService.authReq('web/api/v1/teams/list');
        return this.http.post(respData.url, dataObj, { headers: respData.headers }).map(res => res.json())
    }
    SaveTeam(dataObj) {
        var respData = CommonService.authReq('web/api/v1/teams');
        return this.http.post(respData.url, dataObj, { headers: respData.headers }).map(res => res.json())
    }
    getTeamDetail(id) {
        var respData = CommonService.authReq('web/api/v1/teams/' + id);
        return this.http.get(respData.url, { headers: respData.headers }).map(res => res.json())
    }
    updateDetail(obj) {
        var respData = CommonService.authReq('web/api/v1/teams');
        return this.http.put(respData.url, obj, { headers: respData.headers }).map(res => res.json())
    }

    addAthleteToTeam(reqObj) {
        var respData = CommonService.authReq('web/api/v1/teams/athlets');
        return this.http.patch(respData.url, reqObj, { headers: respData.headers }).map(res => res.json())
    }

    deleteAthleteFromTeam(reqObj) {
        var respData = CommonService.authReq('web/api/v1/teams/athlets/delete');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json())
    }

    addStaffToTeam(reqObj) {
        var respData = CommonService.authReq('web/api/v1/teams/coachs');
        return this.http.patch(respData.url, reqObj, { headers: respData.headers }).map(res => res.json())
    }

    deleteStaffFromTeam(reqObj) {
        var respData = CommonService.authReq('web/api/v1/teams/coachs/delete');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json())
    }

    deleteTeam(teamId) {
        var respData = CommonService.authReq('web/api/v1/teams/' + teamId);
        return this.http.delete(respData.url, { headers: respData.headers }).map(res => res.json())
    }

}