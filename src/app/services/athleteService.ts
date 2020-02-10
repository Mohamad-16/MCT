import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { CommonService } from './commonService'

@Injectable()

export class AthleteService {

    constructor(private http: HttpClient) { }
    upadateBasicInfo(obj) {
        var respData = CommonService.authReq('web/api/v1/user/basic_profile');
        return this.http.put(respData.url, obj, { headers: respData.headers }).pipe(map(res => res))
    }

    addLocation(req, userId) {
        var respData = CommonService.authReq(`web/api/v1/user/${userId}/locations`)
        return this.http.patch(respData.url, req, { headers: respData.headers }).pipe(map(res => res))
    }

    getTeamList(dataObj) {
        let proObj = JSON.parse(localStorage.getItem('profile'))
        dataObj['tId'] = proObj.tId;
        var respData = CommonService.authReq('web/api/v1/teams/list');
        return this.http.post(respData.url, dataObj, { headers: respData.headers }).pipe(map(res => res))
    }

    getCalenderList(data) {
        var respData = CommonService.authReq('web/api/v1/calendar/event/list');
        return this.http.post(respData.url, data, { headers: respData.headers }).pipe(map(res => res));
    }

    getAthletList(reqObj) {
        var respData = CommonService.authReq('mobile/api/v1/user/athlet/absent_request/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }

    getInjuryReport(reqObj) {
        var respData = CommonService.authReq('api/v1/user/athlet/injuiry_report/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }

    addAthleteToTeam(reqObj) {
        var respData = CommonService.authReq('web/api/v1/teams/athlets');
        return this.http.patch(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res))
    }

    updatePrefTeamOrClass(reqObj) {
        var respData = CommonService.authReq('web/api/v1/user/updatePrefClassOrTeam');
        return this.http.put(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res))
    }

    deleteAthleteFromTeam(reqObj) {
        var respData = CommonService.authReq('web/api/v1/teams/athlets/delete');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res))
    }
    getAttendanceList(reqObj) {
        var respData = CommonService.authReq('mobile/api/v1/attendance/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    addContact(reqObj) {
        var respData = CommonService.authReq('api/v1/user/contact');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    editContact(reqObj) {
        var respData = CommonService.authReq('api/v1/user/contact');
        return this.http.put(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    deleteContact(reqObj) {
        var respData = CommonService.authReq('api/v1/user/contact/delete');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }

    approveOrRejectAbsentRequest(obj, type) {
        let url = 'api/v1/user/' + type + '/absent_request/approve';
        if (type == 'coah') {
            url = 'web/' + url
        }
        var respData = CommonService.authReq(url);
        return this.http.put(respData.url, obj, { headers: respData.headers }).pipe(map(res => res))
    }

    getCasualClassBookingList(reqObj) {
        var respData = CommonService.authReq('api/v1/calendar/casual_class/booking/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }

    getAttendancePercentage(userId, eventId) {
        var respData = CommonService.authReq(`web/api/v1/user/attendance/percentage/${eventId}/${userId}`);
        return this.http.get(respData.url, { headers: respData.headers }).pipe(map(res => res));
    }

}