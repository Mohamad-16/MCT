import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { Observable } from 'rxjs/Rx';
import { CommonService } from './commonService'

@Injectable()

export class FileServices {

    constructor(private http: Http) {}
    getFile(key,type) {
        var respData = CommonService.downloadImage('file/'+key+'?docType='+type);
        return this.http.get(respData.url, {headers: respData.headers , responseType:BLOB});
    }
    getFileNotUser(key,type) {

    }
}