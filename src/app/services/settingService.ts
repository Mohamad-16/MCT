import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { Observable, Subject } from 'rxjs/Rx';
import { CommonService } from './commonService';
import { ProgressHttp } from "angular-progress-http";

@Injectable()

export class SettingService {

    constructor(private http: Http, private httpWithProgress: ProgressHttp) { }

    private subject = new Subject();
    private progressSubject = new Subject();

    refreshClubName(): void {
        this.subject.next("Refresh Club Name");
    }
    refreshClubNameInHeader(): Observable<any> {
        return this.subject.asObservable();
    }
    getNotificationList(req) {
        var respData = CommonService.authReq('api/v1/user/notifications/' + req.page + '/' + req.limit);
        return this.http.get(respData.url, { headers: respData.headers }).map(res => res.json())
    }
    getLocationList() {
        let proObj = JSON.parse(localStorage.getItem('profile'))
        var respData = CommonService.authReq('web/api/v1/settings/locations/' + proObj.tId);
        return this.http.get(respData.url, { headers: respData.headers }).map(res => res.json())
    }
    getAppUserChart(data) {
        var respData = CommonService.authReq('web/api/v1/dashboard/appuser_chart');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json())
    }
    getAthletAgeChart(data) {
        var respData = CommonService.authReq('web/api/v1/dashboard/athlete_age_wise_chart');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json())

    }
    getOverAllStatistics(req) {
        // ?date = req.date & seasonId=req.seasonId & locationId=req.location'
        if (req.location && req.seasonId) {
            var respData = CommonService.authReq(`web/api/v1/dashboard/overall_statistics?date=${req.date}&seasonId=${req.seasonId}&locationId=${req.location}`);

        }
        else if (req.location && !req.seasonId) {
            var respData = CommonService.authReq(`web/api/v1/dashboard/overall_statistics?date=${req.date}&locationId=${req.location}`)

        }
        else if (!req.location && req.seasonId) {
            var respData = CommonService.authReq(`web/api/v1/dashboard/overall_statistics?date=${req.date}&seasonId=${req.seasonId}`)

        }
        else {
            var respData = CommonService.authReq(`web/api/v1/dashboard/overall_statistics?date=${req.date}`);

        }

        console.log("sasasasas", respData.url, respData.headers);

        return this.http.get(respData.url, { headers: respData.headers }).map(res => res.json())

    }
    getAthletAbsentList(data) {
        var respData = CommonService.authReq('mobile/api/v1/user/athlet/absent_request/list');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json())

    }
    getCoachAbsentList(reqObj) {
        var respData = CommonService.authReq('mobile/api/v1/user/coah/absent_request/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    getAttendanceList(reqObj) {
        var respData = CommonService.authReq('mobile/api/v1/attendance/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    getLocationWiseChart(data) {
        var respData = CommonService.authReq('web/api/v1/dashboard/enrolled_seat_left_chart');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json())

    }
    getDocumentList(obj) {
        obj["sort"] = ["+fileName"];
        var respData = CommonService.authReq('web/api/v1/settings/documents/list');
        return this.http.post(respData.url, obj, { headers: respData.headers }).map(res => res.json())
    }
    getLinksList(obj) {
        var respData = CommonService.authReq('web/api/v1/settings/links/list');
        return this.http.post(respData.url, obj, { headers: respData.headers }).map(res => res.json())
    }
    createLink(data) {
        var respData = CommonService.authReq('web/api/v1/settings/links');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json());
    }
    updateLink(data) {
        var respData = CommonService.authReq('web/api/v1/settings/links');
        return this.http.put(respData.url, data, { headers: respData.headers }).map(res => res.json());
    }
    createDocument(data) {
        var respData = CommonService.authReq('web/api/v1/settings/documents');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json())
    }
    updateDocument(data) {
        var respData = CommonService.authReq('web/api/v1/settings/documents');
        return this.http.put(respData.url, data, { headers: respData.headers }).map(res => res.json())
    }
    createMp3(data) {
        var respData = CommonService.authReq('web/api/v1/settings/music_file');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json())
    }
    locationCreate(data) {
        var respData = CommonService.authReq('web/api/v1/settings/locations');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json())
    }
    updateLocation(data) {
        var respData = CommonService.authReq('web/api/v1/settings/locations');
        return this.http.put(respData.url, data, { headers: respData.headers }).map(res => res.json())
    }
    pollClose(data) {
        var respData = CommonService.authReq('api/v1/polls/close/' + data);
        return this.http.put(respData.url, {}, { headers: respData.headers }).map(res => res.json())
    }
    createPoll(data) {
        var respData = CommonService.authReq('api/v1/polls');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json())
    }
    getAvgcount(data) {
        var respData = CommonService.authReq('web/api/v1/dashboard/avg_athlete_in_class');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json())

    }
    pollDelete(data) {
        var respData = CommonService.authReq('api/v1/polls/' + data);
        return this.http.delete(respData.url, { headers: respData.headers }).map(res => res.json())
    }
    updateMusicData(data) {
        var respData = CommonService.authReq('web/api/v1/settings/music_file');
        return this.http.put(respData.url, data, { headers: respData.headers }).map(res => res.json())
    }
    getMusicList(obj) {
        obj["sort"] = ["+fileName"];
        var respData = CommonService.authReq('web/api/v1/settings/music_file/list');
        return this.http.post(respData.url, obj, { headers: respData.headers }).map(res => res.json())
    }
    getSeasonDatesList(obj) {
        obj["sort"] = ["+startDate"];
        var respData = CommonService.authReq('api/v1/seasons/list');
        return this.http.post(respData.url, obj, { headers: respData.headers }).map(res => res.json())
    }
    createSeasonDates(obj) {
        var respData = CommonService.authReq('web/api/v1/seasons');
        return this.http.post(respData.url, obj, { headers: respData.headers }).map(res => res.json())
    }
    updateSeasonDates(obj, id) {
        var respData = CommonService.authReq('web/api/v1/seasons/' + id);
        return this.http.put(respData.url, obj, { headers: respData.headers }).map(res => res.json())
    }
    changeSeasonStatus(reqObj, id) {
        var respData = CommonService.authReq('web/api/v1/seasons/' + id);
        return this.http.put(respData.url, reqObj, { headers: respData.headers }).map(res => res.json())
    }
    getClubInformation() {
        var respData = CommonService.authReq('web/api/v1/settings/club_info');
        return this.http.get(respData.url, { headers: respData.headers }).map(res => res.json())
    }
    UpdateClubInfo(data) {
        var respData = CommonService.authReq('web/api/v1/settings/club_info');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json())
    }
    updateClubInfoPatch(data){
        let respData = CommonService.authReq('web/api/v1/settings/club_info')
        return this.http.patch(respData.url, data, {headers: respData.headers}).map(res => res.json())
    }
    getLinks(data) {
        var respData = CommonService.noAuthReq('account/login');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json())
    }
    getCalenderSetting() {
        var respData = CommonService.authReq('web/api/v1/settings/calender');
        return this.http.get(respData.url, { headers: respData.headers }).map(res => res.json())
    }
    calenderCreationSetting(data) {
        var respData = CommonService.authReq('web/api/v1/settings/calender');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json())

    }
    updateCalenderSetting(data) {
        var respData = CommonService.authReq('web/api/v1/settings/calender');
        return this.http.put(respData.url, data, { headers: respData.headers }).map(res => res.json())

    }

    subscribeForProgress(): Observable<any> {
        return this.progressSubject.asObservable();
    }
    saveFile(fileDatas: File[]) {
        //console.log('file datas', fileDatas);
        var respData = CommonService.uploadReq('file');
        var formData: any = new FormData();
        formData.append("file", fileDatas, fileDatas['name']);
        return this.httpWithProgress
            .withUploadProgressListener(progress => {
                //console.log(`Uploading ${progress.percentage}%`);
                this.progressSubject.next(progress.percentage)
            })
            .post(respData.url + '?docType=USER', formData, { headers: respData.headers }).map(res => res.json())
    }

    saveFilebasic(fileDatas: File[]) {
        //console.log('file datas', fileDatas);
        var respData = CommonService.uploadReqbasic('file');
        var formData: any = new FormData();
        formData.append("file", fileDatas, fileDatas['name']);
        return this.httpWithProgress
            .withUploadProgressListener(progress => {
                //console.log(`Uploading ${progress.percentage}%`);
                this.progressSubject.next(progress.percentage)
            }).post(respData.url + '?docType=USER', formData, { headers: respData.headers }).map(res => res.json())
    }
    deleteSettings(reqObj, url) {
        var respData = CommonService.authReq(url);
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    delete(url) {
        var respData = CommonService.authReq(url);
        return this.http.delete(respData.url, { headers: respData.headers }).map(res => res.json());
    }
    changeLocationStatus(reqObj, url) {
        var respData = CommonService.authReq(url);
        return this.http.put(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    changeLocationVisiblityStatus(reqObj, url) {
        var respData = CommonService.authReq(url);
        return this.http.put(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    getAtheletList(reqObj) {
        var respData = CommonService.authReq('web/api/v1/user/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    getInjuryReport(reqObj) {
        var respData = CommonService.authReq('api/v1/user/athlet/injuiry_report/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    createInjuryReport(reqObj) {
        var respData = CommonService.authReq('api/v1/user/athlet/injuiry_report');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    createAllergyReport(reqObj) {
        var respData = CommonService.authReq('web/api/v1/user/allergy');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    updateAllergyReport(reqObj, allergyReportId) {
        var respData = CommonService.authReq(`api/v1/user/allergy/${allergyReportId}`);
        return this.http.put(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    getAthletList(reqObj) {
        var respData = CommonService.authReq('mobile/api/v1/user/athlet/absent_request/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    getAllergiesList(reqObj) {
        var respData = CommonService.authReq('api/v1/user/allergy/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    getCoachList(reqObj) {
        var respData = CommonService.authReq('mobile/api/v1/user/coah/absent_request/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    approveorreject(reqObj) {
        var respData = CommonService.authReq('web/api/v1/user/approve_or_reject');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    respondToDeactivationRequest(reqObj) {
        var respData = CommonService.authReq('api/v1/user/deactivation/approveOrReject');
        //var respData = CommonService.authReq('web/api/v1/user/activate_deactivate');
        return this.http.put(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }

    activateDeactivateUser(reqObj) {
        //var respData = CommonService.authReq('api/v1/user/deactivation/approveOrReject');
        var respData = CommonService.authReq('web/api/v1/user/activate_deactivate');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    enableDisableReceptionist(reqObj) {
        var respData = CommonService.authReq('web/api/v1/user/receptionist/enable_or_disable');
        return this.http.patch(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    getDashCountList(reqObj) {
        var respData = CommonService.authReq('web/api/v1/dashboard/counts');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());

    }
    getFeedList(reqObj) {
        var respData = CommonService.authReq('api/v1/feed/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    getPollList(reqObj) {
        var respData = CommonService.authReq('api/v1/polls/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    getCommentList(id) {
        var respData = CommonService.authReq('api/v1/feed/comment/' + id);
        return this.http.get(respData.url, { headers: respData.headers }).map(res => res.json())
    }
    addComment(reqObj) {
        var respData = CommonService.authReq('api/v1/feed/comment');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    editComment(reqObj, commentId) {
        var respData = CommonService.authReq(`api/v1/feed/comment/${commentId}`);
        return this.http.put(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    saveFeed(reqObj) {
        var respData = CommonService.authReq('api/v1/feed');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());

    }
    editFeed(reqObj, feedId) {
        var respData = CommonService.authReq(`api/v1/feed/${feedId}`);
        return this.http.patch(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    deleteFeed(feedId) {
        var respData = CommonService.authReq(`api/v1/feed/${feedId}`);
        return this.http.delete(respData.url, { headers: respData.headers }).map(res => res.json())
    }
    react(payload, feedId, commentId = null) {
        console.log(feedId, commentId)
        let path = generateLikePath(feedId, commentId)
        var respData = CommonService.authReq(path);
        return this.http.post(respData.url, payload, { headers: respData.headers }).map(res => res.json());

    }
    getReactions(feedId, commentId = null) {
        let path = generateLikePath(feedId, commentId)
        var respData = CommonService.authReq(path);
        return this.http.get(respData.url, { headers: respData.headers }).map(res => res.json());
    }
    deleteComment(commentId) {
        var respData = CommonService.authReq(`api/v1/feed/comment/${commentId}`);
        return this.http.delete(respData.url, { headers: respData.headers }).map(res => res.json())
    }
    getMCTInfo() {
        var respData = CommonService.noAuthReq('web/api/v1/mct/settings');
        return this.http.get(respData.url, { headers: respData.headers }).map(res => res.json());
    }
    getCasualClassBookingList(reqObj) {
        var respData = CommonService.authReq('api/v1/calendar/casual_class/booking/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }

    approveOrRejectCasualClassBooking(reqObj) {
        var respData = CommonService.authReq('web/api/v1/calendar/casual_class/booking/approve_or_reject');
        return this.http.put(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }

    getScopeChangeRequests(reqObj) {
        var respData = CommonService.authReq('web/api/v1/user/scope_rquests');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }

    approveOrRejectScope(reqObj, requestID) {
        var respData = CommonService.authReq('web/api/v1/user/scope/approve_or_rej/' + requestID);
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    updateScopePrefTeamOrClass(reqObj) {
        var respData = CommonService.authReq('web/api/v1/user/scope/updatePrefClassOrTeam');
        return this.http.put(respData.url, reqObj, { headers: respData.headers }).map(res => res.json())
    }
   
    // Not implemented yet
    createReceptionist(reqObj) {
        var respData = CommonService.authReq('web/api/v1/user/receptionist');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }

    logout() {
        var respData = CommonService.authReq('api/v1/user/logout');
        return this.http.post(respData.url, null, { headers: respData.headers }).map(res => res.json());
    }
    getPreApprovalList(reqObj) {
        var respData = CommonService.authReq('api/v1/seasons/pre_approval_request/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    UpdatePreApprovalRequest(reqObj) {
        var respData = CommonService.authReq('api/v1/seasons/pre_approval_request');
        return this.http.put(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }
    getHistoryList(dataObj) {

        var respData = CommonService.authReq('api/v1/history/list');
        return this.http.post(respData.url, dataObj, { headers: respData.headers }).map(res => res.json())
    }

}
function generateLikePath(feedId, commentId = null) {
    let path = `api/feed/${feedId}`
    if (commentId) {
        path += `/comment/${commentId}`
    }
    path += '/reaction'
    return path
}