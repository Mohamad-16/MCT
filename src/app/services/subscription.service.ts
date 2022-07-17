import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { CommonService } from './commonService'

@Injectable()

export class SubscriptionService {

    constructor(private http: Http) { }
    createOrder(obj) {
        var respData = CommonService.authReq('web/api/subscription/create-order');
        return this.http.post(respData.url, obj, { headers: respData.headers }).map(res => res.json())
    }

    addSubscription(reqObj) {
        var respData = CommonService.authReq('web/api/subscription/add');
        return this.http.post(respData.url, reqObj, { headers: respData.headers }).map(res => res.json());
    }

    updateSubscription(dataObj) {
        var respData = CommonService.authReq('web/api/subscription/update');
        return this.http.post(respData.url, dataObj, { headers: respData.headers }).map(res => res.json())
    }

    getSubscriptionPlan() {
        var respData = CommonService.authReq('web/api/subscription-plan/list');
        return this.http.get(respData.url,  { headers: respData.headers }).map(res => res.json());
    }

    getSubscriptionHistory() {
        var respData = CommonService.authReq('web/api/subscription/list');
        return this.http.get(respData.url, { headers: respData.headers }).map(res => res.json());
    }

    getSubscriptionStatus() {
        var respData = CommonService.authReq('web/api/admin/subscription-status');
        return this.http.get(respData.url, { headers: respData.headers }).map(res => res.json());
    }

}