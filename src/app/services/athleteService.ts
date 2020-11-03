import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { Observable } from 'rxjs/Rx';
import { CommonService } from './commonService'

@Injectable()

export class AthleteService {

    constructor(private http: Http) { }
    upadateBasicInfo(obj) {
        var respData = CommonService.authReq('web/api/v1/user/basic_profile');
        return this.http.put(respData.url, obj, { headers: respData.headers }).map(res => res.json())
    }

    addLocation(req, userId) {
        var respData = CommonService.authReq(`web/api/v1/user/${userId}/locations`)
        return this.http.patch(respData.url, req, { headers: respData.headers }).map(res => res.json())
    }

    getTeamList(dataObj) {
        let proObj = JSON.parse(localStorage.getItem('profile'))
        dataObj['tId'] = proObj.tId;
        var respData = CommonService.authReq('web/api/v1/teams/list');
        return this.http.post(respData.url, dataObj, { headers: respData.headers }).map(res => res.json())
    }
    // history
    getHistoryList(dataObj) {

        var respData = CommonService.authReq('api/v1/history/list');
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

    addAthleteToTeam(reqObj) {
        var respData = CommonService.authReq('web/api/v1/teams/athlets');
        return this.http.patch(respData.url, reqObj, { headers: respData.headers }).map(res => res.json())
    }

    updatePrefTeamOrClass(reqObj) {
        var respData = CommonService.authReq('web/api/v1/user/updatePrefClassOrTeam');
        return this.http.put(respData.url, reqObj, { headers: respData.headers }).map(res => res.json())
    }

    deleteAthleteFromTeam(reqObj) {
        var respData = CommonService.authReq('web/api/v1/teams/athlets/delete');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json())
    }
    getAttendanceList(reqObj) {
        var respData = CommonService.authReq('mobile/api/v1/attendance/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    addContact(reqObj) {
        var respData = CommonService.authReq('api/v1/user/contact');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    editContact(reqObj) {
        var respData = CommonService.authReq('api/v1/user/contact');
        return this.http.put(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    deleteContact(reqObj) {
        var respData = CommonService.authReq('api/v1/user/contact/delete');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }

    approveOrRejectAbsentRequest(obj, type) {
        let url = 'api/v1/user/' + type + '/absent_request/approve';
        if (type == 'coah') {
            url = 'web/' + url
        }
        var respData = CommonService.authReq(url);
        return this.http.put(respData.url, obj, { headers: respData.headers }).map(res => res.json())
    }

    getCasualClassBookingList(reqObj) {
        var respData = CommonService.authReq('api/v1/calendar/casual_class/booking/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }

    getAttendancePercentage(userId, eventId) {
        var respData = CommonService.authReq(`web/api/v1/user/attendance/percentage/${eventId}/${userId}`);
        return this.http.get(respData.url, { headers: respData.headers }).map(res => res.json());
    }
    getAthleteExportData(reqObj) {
        var respData = CommonService.authReq('web/api/v1/exports/users/atheletes');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    getTaggingUser(reqObj) {
        console.log("log", reqObj.feedId, reqObj.searchKey)
        var respData = CommonService.authReq(`api/v1/feed/${reqObj.feedId}/tag_users?searchKey=${reqObj.searchKey}`);
        return this.http.get(respData.url, { headers: respData.headers }).map(res => res.json());

    }
}
