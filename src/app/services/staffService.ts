import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { Observable } from 'rxjs/Rx';
import { CommonService } from './commonService'

@Injectable()

export class StaffService {

    constructor(private http: Http) { }
    upadateBasicInfo(obj) {
        var respData = CommonService.authReq('web/api/v1/user/basic_profile');
        return this.http.put(respData.url, obj, { headers: respData.headers }).map(res => res.json())
    }

    getAttendanceList(reqObj) {
        var respData = CommonService.authReq('mobile/api/v1/attendance/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }

    getTeamList(dataObj) {
        let proObj = JSON.parse(localStorage.getItem('profile'))
        dataObj['tId'] = proObj.tId;
        var respData = CommonService.authReq('web/api/v1/teams/list');
        return this.http.post(respData.url, dataObj, { headers: respData.headers }).map(res => res.json())
    }

    getCalenderList(data) {
        var respData = CommonService.authReq('web/api/v1/calendar/event/list');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json());
    }

    getAthletList(reqObj) {
        var respData = CommonService.authReq('mobile/api/v1/user/athlet/absent_request/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }

    getInjuryReport(reqObj) {
        var respData = CommonService.authReq('api/v1/user/athlet/injuiry_report/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }

    addStaffToTeam(reqObj) {
        var respData = CommonService.authReq('web/api/v1/teams/coachs');
        return this.http.patch(respData.url, reqObj, { headers: respData.headers }).map(res => res.json())
    }

    deleteStaffFromTeam(reqObj) {
        var respData = CommonService.authReq('web/api/v1/teams/coachs/delete');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json())
    }

    getCoachList(reqObj) {
        var respData = CommonService.authReq('mobile/api/v1/user/coah/absent_request/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }

    getAttendancePercentage(userId, eventId) {
        var respData = CommonService.authReq(`web/api/v1/user/attendance/percentage/${eventId}/${userId}`);
        return this.http.get(respData.url, { headers: respData.headers }).map(res => res.json());
    }
    getHistoryList(dataObj) {

        var respData = CommonService.authReq('api/v1/history/list');
        return this.http.post(respData.url, dataObj, { headers: respData.headers }).map(res => res.json())
    }
    getCoachExportData(reqObj) {
        var respData = CommonService.authReq('web/api/v1/exports/users/coachs');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
}