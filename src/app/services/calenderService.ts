import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { Observable } from 'rxjs/Rx';
import 'rxjs/add/observable/fromPromise'
import { CommonService } from './commonService'

@Injectable()

export class CalenderService {

    constructor(private http: Http) { }

    getCalenderList(data) {
        var respData = CommonService.authReq('web/api/calendar/event/list');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json());
    }
    createCalenderEvent(data) {
        var respData = CommonService.authReq('web/api/calendar/event');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json());
    }
    updateCalenderEvent(data) {
        var respData = CommonService.authReq('web/api/calendar/event');
        return this.http.put(respData.url, data, { headers: respData.headers }).map(res => res.json());
    }
    updateTeam(data) {
        var respData = CommonService.authReq('web/api/calendar/event/team');
        return this.http.put(respData.url, data, { headers: respData.headers }).map(res => res.json());
    }
    updateCoach(data) {
        var respData = CommonService.authReq('web/api/calendar/event/coachs');
        return this.http.put(respData.url, data, { headers: respData.headers }).map(res => res.json());
    }
    updateAthlet(data) {
        var respData = CommonService.authReq('web/api/calendar/event/athlete');
        return this.http.put(respData.url, data, { headers: respData.headers }).map(res => res.json());
    }
    updateDate(data) {
        var respData = CommonService.authReq('web/api/calendar/event/dates');
        return this.http.put(respData.url, data, { headers: respData.headers }).map(res => res.json());
    }

    updateFloor(data) {
        var respData = CommonService.authReq('web/api/calendar/event/floors');
        return this.http.put(respData.url, data, { headers: respData.headers }).map(res => res.json());
    }

    publishFile(data) {
        var respData = CommonService.authReq('web/api/calendar/event/staus');
        return this.http.put(respData.url, data, { headers: respData.headers }).map(res => res.json());
    }


    getFile(fileId) {
        var respData = CommonService.authReq('file/' + fileId);
        return respData.url + '?docType=USER&authorization=' + localStorage.getItem('authorization');
    }
    saveFile(fileDatas: File[]) {
        console.log('file datas', fileDatas);
        var respData = CommonService.uploadReq('file');
        var formData: any = new FormData();
        formData.append("file", fileDatas, fileDatas['name']);
        return this.http.post(respData.url, formData, { headers: respData.headers }).map(res => res.json())
    }
    saveFileUser(fileDatas: File[]) {
        console.log('file datas', fileDatas);
        var respData = CommonService.uploadReq('file');
        var formData: any = new FormData();
        formData.append("file", fileDatas, fileDatas['name']);
        return this.http.post(respData.url + '?docType=USER', formData, { headers: respData.headers }).map(res => res.json());
    }
    deleteEvent(eventId) {
        var respData = CommonService.authReq('web/api/calendar/event/' + eventId);
        return this.http.delete(respData.url, { headers: respData.headers }).map(res => res.json())
    }
    cancelEvent(data) {
        var respData = CommonService.authReq('web/api/calendar/event/cancell');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json())
    }
}