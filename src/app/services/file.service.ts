import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonService } from './commonService'

@Injectable()

export class FileServices {

    constructor(private http: HttpClient) {}
    getFile(key,type) {
        var respData = CommonService.downloadImage('file/'+key+'?docType='+type);
        console.log('respData.url', respData.url);
        
        return this.http.get(respData.url, {headers: respData.headers});
    }
    getFileNotUser(key,type) {

    }
}