import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpEventType, HttpResponse } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Observable, Subject } from 'rxjs/Rx';
import { CommonService } from './commonService';
import { ProgressHttp } from "angular-progress-http";

@Injectable()

export class SettingService {

    constructor(private http: HttpClient, private httpWithProgress: ProgressHttp) { }

    private subject = new Subject();
    private progressSubject = new Subject();

    refreshClubName(): void {
        this.subject.next("Refresh Club Name");
    }
    refreshClubNameInHeader(): Observable<any> {
        return this.subject.asObservable();
    }
    getNotificationList() {
        var respData = CommonService.authReq('api/v1/user/notifications');
        return this.http.get(respData.url, { headers: respData.headers }).pipe(map(res => res))
    }
    getLocationList() {
        let proObj = JSON.parse(localStorage.getItem('profile'))
        var respData = CommonService.authReq('web/api/v1/settings/locations/' + proObj.tId);
        return this.http.get(respData.url, { headers: respData.headers }).pipe(map(res => res))
    }
    getAppUserChart(data) {
        var respData = CommonService.authReq('web/api/v1/dashboard/appuser_chart');
        return this.http.post(respData.url, data, { headers: respData.headers }).pipe(map(res => res))
    }
    getAthletAgeChart(data) {
        var respData = CommonService.authReq('web/api/v1/dashboard/athlete_age_wise_chart');
        return this.http.post(respData.url, data, { headers: respData.headers }).pipe(map(res => res))

    }
    getAthletAbsentList(data) {
        var respData = CommonService.authReq('mobile/api/v1/user/athlet/absent_request/list');
        return this.http.post(respData.url, data, { headers: respData.headers }).pipe(map(res => res))

    }
    getCoachAbsentList(reqObj) {
        var respData = CommonService.authReq('mobile/api/v1/user/coah/absent_request/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    getAttendanceList(reqObj) {
        var respData = CommonService.authReq('mobile/api/v1/attendance/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    getLocationWiseChart(data) {
        var respData = CommonService.authReq('web/api/v1/dashboard/enrolled_seat_left_chart');
        return this.http.post(respData.url, data, { headers: respData.headers }).pipe(map(res => res))

    }
    getDocumentList(obj) {
        obj["sort"] = ["+fileName"];
        var respData = CommonService.authReq('web/api/v1/settings/documents/list');
        return this.http.post(respData.url, obj, { headers: respData.headers }).pipe(map(res => res))
    }
    getLinksList(obj) {
        var respData = CommonService.authReq('web/api/v1/settings/links/list');
        return this.http.post(respData.url, obj, { headers: respData.headers }).pipe(map(res => res))
    }
    createLink(data) {
        var respData = CommonService.authReq('web/api/v1/settings/links');
        return this.http.post(respData.url, data, { headers: respData.headers }).pipe(map(res => res));
    }
    updateLink(data) {
        var respData = CommonService.authReq('web/api/v1/settings/links');
        return this.http.put(respData.url, data, { headers: respData.headers }).pipe(map(res => res));
    }
    createDocument(data) {
        var respData = CommonService.authReq('web/api/v1/settings/documents');
        return this.http.post(respData.url, data, { headers: respData.headers }).pipe(map(res => res))
    }
    updateDocument(data) {
        var respData = CommonService.authReq('web/api/v1/settings/documents');
        return this.http.put(respData.url, data, { headers: respData.headers }).pipe(map(res => res))
    }
    createMp3(data) {
        var respData = CommonService.authReq('web/api/v1/settings/music_file');
        return this.http.post(respData.url, data, { headers: respData.headers }).pipe(map(res => res))
    }
    locationCreate(data) {
        var respData = CommonService.authReq('web/api/v1/settings/locations');
        return this.http.post(respData.url, data, { headers: respData.headers }).pipe(map(res => res))
    }
    updateLocation(data) {
        var respData = CommonService.authReq('web/api/v1/settings/locations');
        return this.http.put(respData.url, data, { headers: respData.headers }).pipe(map(res => res))
    }
    pollClose(data) {
        var respData = CommonService.authReq('api/v1/polls/close/' + data);
        return this.http.put(respData.url, {}, { headers: respData.headers }).pipe(map(res => res))
    }
    createPoll(data) {
        var respData = CommonService.authReq('api/v1/polls');
        return this.http.post(respData.url, data, { headers: respData.headers }).pipe(map(res => res))
    }
    getAvgcount(data) {
        var respData = CommonService.authReq('web/api/v1/dashboard/avg_athlete_in_class');
        return this.http.post(respData.url, data, { headers: respData.headers }).pipe(map(res => res))

    }
    pollDelete(data) {
        var respData = CommonService.authReq('api/v1/polls/' + data);
        return this.http.delete(respData.url, { headers: respData.headers }).pipe(map(res => res))
    }
    updateMusicData(data) {
        var respData = CommonService.authReq('web/api/v1/settings/music_file');
        return this.http.put(respData.url, data, { headers: respData.headers }).pipe(map(res => res))
    }
    getMusicList(obj) {
        obj["sort"] = ["+fileName"];
        var respData = CommonService.authReq('web/api/v1/settings/music_file/list');
        return this.http.post(respData.url, obj, { headers: respData.headers }).pipe(map(res => res))
    }
    getSeasonDatesList(obj) {
        obj["sort"] = ["+startDate"];
        var respData = CommonService.authReq('api/v1/seasons/list');
        return this.http.post(respData.url, obj, { headers: respData.headers }).pipe(map(res => res))
    }
    createSeasonDates(obj) {
        var respData = CommonService.authReq('web/api/v1/seasons');
        return this.http.post(respData.url, obj, { headers: respData.headers }).pipe(map(res => res))
    }
    updateSeasonDates(obj, id) {
        var respData = CommonService.authReq('web/api/v1/seasons/' + id);
        return this.http.put(respData.url, obj, { headers: respData.headers }).pipe(map(res => res))
    }
    changeSeasonStatus(reqObj, id) {
        var respData = CommonService.authReq('web/api/v1/seasons/' + id);
        return this.http.put(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res))
    }
    getClubInformation() {
        var respData = CommonService.authReq('web/api/v1/settings/club_info');
        return this.http.get(respData.url, { headers: respData.headers }).pipe(map(res => res))
    }
    UpdateClubInfo(data) {
        var respData = CommonService.authReq('web/api/v1/settings/club_info');
        return this.http.post(respData.url, data, { headers: respData.headers }).pipe(map(res => res))
    }
    getLinks(data) {
        var respData = CommonService.noAuthReq('account/login');
        return this.http.post(respData.url, data, { headers: respData.headers }).pipe(map(res => res))
    }
    getCalenderSetting() {
        var respData = CommonService.authReq('web/api/v1/settings/calender');
        return this.http.get(respData.url, { headers: respData.headers }).pipe(map(res => res))
    }
    calenderCreationSetting(data) {
        var respData = CommonService.authReq('web/api/v1/settings/calender');
        return this.http.post(respData.url, data, { headers: respData.headers }).pipe(map(res => res))

    }
    updateCalenderSetting(data) {
        var respData = CommonService.authReq('web/api/v1/settings/calender');
        return this.http.put(respData.url, data, { headers: respData.headers }).pipe(map(res => res))

    }

    subscribeForProgress(): Observable<any> {
        return this.progressSubject.asObservable();
    }
    saveFile(fileDatas: File[]) {
        //console.log('file datas', fileDatas);
        var respData = CommonService.uploadReq('file');
        var formData: any = new FormData();
        formData.append("file", fileDatas, fileDatas['name']);
        return this.http
            // .withUploadProgressListener(progress => {
            //     //console.log(`Uploading ${progress.percentage}%`);
            //     this.progressSubject.next(progress.percentage)
            // })
            .post(respData.url + '?docType=USER', formData, { headers: respData.headers }).pipe(map(res => res))
    }

    saveFilebasic(fileDatas: File[]) {
        //console.log('file datas', fileDatas);
        var respData = CommonService.uploadReqbasic('file');
        var formData: any = new FormData();
        formData.append("file", fileDatas, fileDatas['name']);


        const req = new HttpRequest<any>('POST', respData.url + '?docType=USER', formData, {
            reportProgress: true,
            headers: respData.headers
        });

        return this.http.request(req).pipe(map(res => res))

        //   this.http.request(req).subscribe(event => {
        //     // Via this API, you get access to the raw event stream.
        //     // Look for upload progress events.
        //     if (event.type === HttpEventType.UploadProgress) {
        //       // This is an upload progress event. Compute and show the % done:
        //       const percentDone = Math.round(100 * event.loaded / event.total);
        //       console.log(`File is ${percentDone}% uploaded.`);
        //     } else if (event instanceof HttpResponse) {
        //       console.log('File is completely uploaded!');
        //     }
        //   });


        // return this.httpWithProgress
        //     .withUploadProgressListener(progress => {
        //         //console.log(`Uploading ${progress.percentage}%`);
        //         this.progressSubject.next(progress.percentage)
        //     }).post(respData.url + '?docType=USER', formData, { headers: respData.headers }).pipe(map(res => res))
    }
    deleteSettings(reqObj, url) {
        var respData = CommonService.authReq(url);
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    deleteLocation(url) {
        var respData = CommonService.authReq(url);
        return this.http.delete(respData.url, { headers: respData.headers }).pipe(map(res => res));
    }
    changeLocationStatus(reqObj, url) {
        var respData = CommonService.authReq(url);
        return this.http.put(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    getAtheletList(reqObj) {
        var respData = CommonService.authReq('web/api/v1/user/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    getInjuryReport(reqObj) {
        var respData = CommonService.authReq('api/v1/user/athlet/injuiry_report/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    createInjuryReport(reqObj) {
        var respData = CommonService.authReq('api/v1/user/athlet/injuiry_report');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    createAllergyReport(reqObj) {
        var respData = CommonService.authReq('web/api/v1/user/allergy');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    updateAllergyReport(reqObj, allergyReportId) {
        var respData = CommonService.authReq(`api/v1/user/allergy/${allergyReportId}`);
        return this.http.put(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    getAthletList(reqObj) {
        var respData = CommonService.authReq('mobile/api/v1/user/athlet/absent_request/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    getAllergiesList(reqObj) {
        var respData = CommonService.authReq('api/v1/user/allergy/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    getCoachList(reqObj) {
        var respData = CommonService.authReq('mobile/api/v1/user/coah/absent_request/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    approveorreject(reqObj) {
        var respData = CommonService.authReq('web/api/v1/user/approve_or_reject');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    respondToDeactivationRequest(reqObj) {
        var respData = CommonService.authReq('api/v1/user/deactivation/approveOrReject');
        //var respData = CommonService.authReq('web/api/v1/user/activate_deactivate');
        return this.http.put(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }

    activateDeactivateUser(reqObj) {
        //var respData = CommonService.authReq('api/v1/user/deactivation/approveOrReject');
        var respData = CommonService.authReq('web/api/v1/user/activate_deactivate');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }

    getDashCountList(reqObj) {
        var respData = CommonService.authReq('web/api/v1/dashboard/counts');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));

    }
    getFeedList(reqObj) {
        var respData = CommonService.authReq('api/v1/feed/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    getPollList(reqObj) {
        var respData = CommonService.authReq('api/v1/polls/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    getCommentList(id) {
        var respData = CommonService.authReq('api/v1/feed/comment/' + id);
        return this.http.get(respData.url, { headers: respData.headers }).pipe(map(res => res))
    }
    addComment(reqObj) {
        var respData = CommonService.authReq('api/v1/feed/comment');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    editComment(reqObj, commentId) {
        var respData = CommonService.authReq(`api/v1/feed/comment/${commentId}`);
        return this.http.put(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    saveFeed(reqObj) {
        var respData = CommonService.authReq('api/v1/feed');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));

    }
    editFeed(reqObj, feedId) {
        var respData = CommonService.authReq(`api/v1/feed/${feedId}`);
        return this.http.put(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    deleteFeed(feedId) {
        var respData = CommonService.authReq(`api/v1/feed/${feedId}`);
        return this.http.delete(respData.url, { headers: respData.headers }).pipe(map(res => res))
    }
    deleteComment(commentId) {
        var respData = CommonService.authReq(`api/v1/feed/comment/${commentId}`);
        return this.http.delete(respData.url, { headers: respData.headers }).pipe(map(res => res))
    }
    getMCTInfo() {
        var respData = CommonService.noAuthReq('web/api/v1/mct/settings');
        return this.http.get(respData.url, { headers: respData.headers }).pipe(map(res => res));
    }
    getCasualClassBookingList(reqObj) {
        var respData = CommonService.authReq('api/v1/calendar/casual_class/booking/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }

    approveOrRejectCasualClassBooking(reqObj) {
        var respData = CommonService.authReq('web/api/v1/calendar/casual_class/booking/approve_or_reject');
        return this.http.put(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }

    getScopeChangeRequests(reqObj) {
        var respData = CommonService.authReq('web/api/v1/user/scope_rquests');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }

    approveOrRejectScope(reqObj, requestID) {
        var respData = CommonService.authReq('web/api/v1/user/scope/approve_or_rej/' + requestID);
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }

    // Not implemented yet
    createReceptionist(reqObj) {
        var respData = CommonService.authReq('web/api/v1/user/receptionist');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }

    logout() {
        var respData = CommonService.authReq('api/v1/user/logout');
        return this.http.post(respData.url, null, { headers: respData.headers }).pipe(map(res => res));
    }
    getPreApprovalList(reqObj) {
        var respData = CommonService.authReq('api/v1/seasons/pre_approval_request/list');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }
    approveOrRejectSeasonPreApproval(reqObj) {
        var respData = CommonService.authReq('api/v1/seasons/pre_approval_request');
        return this.http.put(respData.url, reqObj, { headers: respData.headers }).pipe(map(res => res));
    }

}