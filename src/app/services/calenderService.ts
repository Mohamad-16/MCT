import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { ProgressHttp } from "angular-progress-http";
import { Observable, Subject } from 'rxjs/Rx';
import 'rxjs/add/observable/fromPromise'
import { CommonService } from './commonService'
import * as _ from "underscore"

@Injectable()

export class CalenderService {

    constructor(private http: HttpClient, private httpWithProgress: ProgressHttp) { }

    private progressSubject = new Subject();

    getCalenderList(data) {
        var respData = CommonService.authReq('web/api/v1/calendar/event/list');
        return this.http.post(respData.url, data, { headers: respData.headers }).pipe(map(res => res));
    }
    createCalenderEvent(data) {
        var respData = CommonService.authReq('web/api/v1/calendar/event');
        return this.http.post(respData.url, data, { headers: respData.headers }).pipe(map(res => res));
    }
    updateCalenderEvent(data) {
        var respData = CommonService.authReq('web/api/v1/calendar/event');
        return this.http.put(respData.url, data, { headers: respData.headers }).pipe(map(res => res));
    }
    updateTeam(data) {
        var respData = CommonService.authReq('web/api/v1/calendar/event/team');
        return this.http.put(respData.url, data, { headers: respData.headers }).pipe(map(res => res));
    }
    updateCoach(data) {
        var respData = CommonService.authReq('web/api/v1/calendar/event/coachs');
        return this.http.put(respData.url, data, { headers: respData.headers }).pipe(map(res => res));
    }
    updateAthlet(data) {
        var respData = CommonService.authReq('web/api/v1/calendar/event/athlete');
        return this.http.put(respData.url, data, { headers: respData.headers }).pipe(map(res => res));
    }
    updateDate(data) {
        var respData = CommonService.authReq('web/api/v1/calendar/event/dates');
        return this.http.put(respData.url, data, { headers: respData.headers }).pipe(map(res => res));
    }

    updateFloor(data) {
        var respData = CommonService.authReq('web/api/v1/calendar/event/floors');
        return this.http.put(respData.url, data, { headers: respData.headers }).pipe(map(res => res));
    }

    publishFile(data) {
        var respData = CommonService.authReq('web/api/v1/calendar/event/staus');
        return this.http.put(respData.url, data, { headers: respData.headers }).pipe(map(res => res));
    }


    getFile(fileId) {
        var respData = CommonService.authReq('file/' + fileId);
        return respData.url + '?docType=USER&authorization=' + localStorage.getItem('authorization');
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
            .post(respData.url, formData, { headers: respData.headers }).pipe(map(res => res))
    }
    saveFileUser(fileDatas: File[]) {
        //console.log('file datas', fileDatas);
        var respData = CommonService.uploadReq('file');
        var formData: any = new FormData();
        formData.append("file", fileDatas, fileDatas['name']);
        return this.http
            // .withUploadProgressListener(progress => {
            //     //console.log(`Uploading ${progress.percentage}%`);
            //     this.progressSubject.next(progress.percentage)
            // })
            .post(respData.url + '?docType=USER', formData, { headers: respData.headers }).pipe(map(res => res));
    }
    deleteEvent(eventId) {
        var respData = CommonService.authReq('web/api/v1/calendar/event/' + eventId);
        return this.http.delete(respData.url, { headers: respData.headers }).pipe(map(res => res))
    }
    cancelEvent(data) {
        var respData = CommonService.authReq('web/api/v1/calendar/event/cancell');
        return this.http.post(respData.url, data, { headers: respData.headers }).pipe(map(res => res))
    }
    getRSVPData(eventID: string, userID?: string) {
        var respData: any
        if (!_.isEmpty(userID)) {
            respData = CommonService.authReq(`web/api/v1/calendar/rsvp/${eventID}/${userID}`);
        }
        else {
            respData = CommonService.authReq(`web/api/v1/calendar/rsvp/${eventID}`);
        }

        return this.http.get(respData.url, { headers: respData.headers }).pipe(map(res => res))
    }
}