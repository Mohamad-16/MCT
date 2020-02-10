import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Observable, Subject } from 'rxjs/Rx';
import { CommonService } from './commonService'

@Injectable()

export class TeamService {

    private subject = new Subject();
    constructor(private http: HttpClient) { }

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
        return this.http.post(respData.url, dataObj, { headers: respData.headers }).pipe(map(res => res))
    }
    SaveTeam(dataObj) {
        var respData = CommonService.authReq('web/api/v1/teams');
        return this.http.post(respData.url, dataObj, { headers: respData.headers }).pipe(map(res => res))
    }
    getTeamDetail(id) {
        var respData = CommonService.authReq('web/api/v1/teams/' + id);
        return this.http.get(respData.url, { headers: respData.headers }).pipe(map(res => res))
    }
    updateDetail(obj) {
        var respData = CommonService.authReq('web/api/v1/teams');
        return this.http.put(respData.url, obj, { headers: respData.headers }).pipe(map(res => res))
    }

    addAthleteToTeam(reqObj) {
        var respData = CommonService.authReq('web/api/v1/teams/athlets');
        return this.http.patch(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res))
    }

    deleteAthleteFromTeam(reqObj) {
        var respData = CommonService.authReq('web/api/v1/teams/athlets/delete');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res))
    }

    addStaffToTeam(reqObj) {
        var respData = CommonService.authReq('web/api/v1/teams/coachs');
        return this.http.patch(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res))
    }

    deleteStaffFromTeam(reqObj) {
        var respData = CommonService.authReq('web/api/v1/teams/coachs/delete');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res))
    }

    deleteTeam(teamId) {
        var respData = CommonService.authReq('web/api/v1/teams/' + teamId);
        return this.http.delete(respData.url, { headers: respData.headers }).pipe(map(res => res))
    }

}