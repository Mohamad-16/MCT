import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { Observable } from 'rxjs/Rx';
import { CommonService } from './commonService'

@Injectable()

export class SettingService {

    constructor(private http: Http) { }

    getLocationList() {
        var respData = CommonService.authReq('web/api/settings/locations');
        return this.http.get(respData.url, { headers: respData.headers }).map(res => res.json())
    }
    getDocumentList(){
        var respData = CommonService.authReq('web/api/settings/locations');
        return this.http.get(respData.url, { headers: respData.headers }).map(res => res.json())
    }
    createDocument(data) {
        var respData = CommonService.authReq('web/api/settings/documents');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json())
    }
    locationCreate(data) {
        var respData = CommonService.authReq('web/api/settings/locations');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json())
    }
    updateLocation(data) {
        var respData = CommonService.authReq('web/api/settings/locations');
        return this.http.put(respData.url, data, { headers: respData.headers }).map(res => res.json())
    }
    getMusic(data) {
        var respData = CommonService.noAuthReq('account/login');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json())
    }
    getClubInformation() {
        var respData = CommonService.authReq('web/api/settings/club_info');
        return this.http.get(respData.url, { headers: respData.headers }).map(res => res.json())
    }
    UpdateClubInfo(data) {
        var respData = CommonService.authReq('web/api/settings/club_info');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json())
    }
    getLinks(data) {
        var respData = CommonService.noAuthReq('account/login');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json())
    }
    getCalenderSetting() {
        var respData = CommonService.authReq('web/api/settings/calender');
        return this.http.get(respData.url, { headers: respData.headers }).map(res => res.json())
    }
    calenderCreationSetting(data) {
        var respData = CommonService.authReq('web/api/settings/calender');
        return this.http.post(respData.url, data, { headers: respData.headers }).map(res => res.json())

    }
    updateCalenderSetting(data) {
        var respData = CommonService.authReq('web/api/settings/calender');
        return this.http.put(respData.url, data, { headers: respData.headers }).map(res => res.json())

    }
    saveFile(fileDatas:File[]) {
        console.log('file datas',fileDatas);
        var respData = CommonService.uploadReq('file');
        var formData: any = new FormData();
        formData.append("file", fileDatas, fileDatas['name']);
        return this.http.post(respData.url, formData, { headers: respData.headers }).map(res => res.json())
    }   
}