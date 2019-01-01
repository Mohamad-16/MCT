import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { Observable } from 'rxjs/Rx';
import { CommonService } from './commonService'

@Injectable()

export class CalenderService {

    constructor(private http: Http) { }

    getCalenderList(data) {
        var respData = CommonService.authReq('web/api/calendar/event/list');
        return this.http.post(respData.url,data, { headers: respData.headers }).map(res => res.json());
    }
    createCalenderEvent(data) {
        var respData = CommonService.authReq('web/api/calendar/event');
        return this.http.post(respData.url,data, { headers: respData.headers }).map(res => res.json());
    }
    saveFile(fileDatas:File[]) {
        console.log('file datas',fileDatas);
        var respData = CommonService.uploadReq('file');
        var formData: any = new FormData();
        formData.append("file", fileDatas, fileDatas['name']);
        return this.http.post(respData.url, formData, { headers: respData.headers }).map(res => res.json())
    }   
    saveFileUser(fileDatas:File[]) {
        console.log('file datas',fileDatas);
        var respData = CommonService.uploadReq('file');
        var formData: any = new FormData();
        formData.append("file", fileDatas, fileDatas['name']);
        return this.http.post(respData.url+'?docType=USER', formData, { headers: respData.headers }).map(res => res.json())
    }   
}