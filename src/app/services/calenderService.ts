import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { ProgressHttp } from "angular-progress-http";
import { Observable, Subject } from 'rxjs/Rx';
import 'rxjs/add/observable/fromPromise'
import { CommonService } from './commonService'
import * as _ from "underscore"

@Injectable()

export class CalenderService {

    constructor(private http: Http, private httpWithProgress: ProgressHttp) { }

    private progressSubject = new Subject();

    getCalenderList(data) {
        var respData = CommonService.authReq('web/api/v1/calendar/event/list');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json());
    }
    createCalenderEvent(data) {
        var respData = CommonService.authReq('web/api/v1/calendar/event');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json());
    }
    updateCalenderEvent(data) {
        var respData = CommonService.authReq('web/api/v1/calendar/event');
        return this.http.put(respData.url, data, { headers: respData.headers }).map(res => res.json());
    }
    updateTeam(data) {
        var respData = CommonService.authReq('web/api/v1/calendar/event/team');
        return this.http.put(respData.url, data, { headers: respData.headers }).map(res => res.json());
    }
    updateCoach(data) {
        var respData = CommonService.authReq('web/api/v1/calendar/event/coachs');
        return this.http.put(respData.url, data, { headers: respData.headers }).map(res => res.json());
    }
    updateAthlet(data) {
        var respData = CommonService.authReq('web/api/v1/calendar/event/athlete');
        return this.http.put(respData.url, data, { headers: respData.headers }).map(res => res.json());
    }
    updateDate(data) {
        var respData = CommonService.authReq('web/api/v1/calendar/event/dates');
        return this.http.put(respData.url, data, { headers: respData.headers }).map(res => res.json());
    }

    updateFloor(data) {
        var respData = CommonService.authReq('web/api/v1/calendar/event/floors');
        return this.http.put(respData.url, data, { headers: respData.headers }).map(res => res.json());
    }

    publishFile(data) {
        var respData = CommonService.authReq('web/api/v1/calendar/event/staus');
        return this.http.put(respData.url, data, { headers: respData.headers }).map(res => res.json());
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
        return this.httpWithProgress
            .withUploadProgressListener(progress => {
                //console.log(`Uploading ${progress.percentage}%`);
                this.progressSubject.next(progress.percentage)
            })
            .post(respData.url, formData, { headers: respData.headers }).map(res => res.json())
    }
    saveFileUser(fileDatas: File[]) {
        //console.log('file datas', fileDatas);
        var respData = CommonService.uploadReq('file');
        var formData: any = new FormData();
        formData.append("file", fileDatas, fileDatas['name']);
        return this.httpWithProgress
            .withUploadProgressListener(progress => {
                //console.log(`Uploading ${progress.percentage}%`);
                this.progressSubject.next(progress.percentage)
            })
            .post(respData.url + '?docType=USER', formData, { headers: respData.headers }).map(res => res.json());
    }
    deleteEvent(eventId) {
        // var respData = CommonService.authReq('web/api/v1/calendar/event/' + eventId);
        var respData = CommonService.authReq(`api/v1/calendar/event/${eventId}`);
        return this.http.delete(respData.url, { headers: respData.headers }).map(res => res.json())
    }
    cancelEvent(data) {

        var respData = CommonService.authReq('api/v1/calendar/event/cancel');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json())
    }
    unDoCancelEvent(data) {
        var respData = CommonService.authReq('api/v1/calendar/event/cancell');
        return this.http.patch(respData.url, data, { headers: respData.headers }).map(res => res.json())
    }
    getRSVPData(eventID: string, userID?: string) {
        var respData: any
        if (!_.isEmpty(userID)) {
            respData = CommonService.authReq(`web/api/v1/calendar/rsvp/${eventID}/${userID}`);
        }
        else {
            respData = CommonService.authReq(`web/api/v1/calendar/rsvp/${eventID}`);
        }

        return this.http.get(respData.url, { headers: respData.headers }).map(res => res.json())
    }
}