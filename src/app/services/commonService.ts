import { HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment'

export class CommonService {
    static rootUrl: string = environment.apiHost;
    static cdnUrl: string = "";


    static noAuthReq(url: string) {
        var headers = new HttpHeaders();
        headers.append('Content-Type', 'application/json');
        headers.append('authorization', 'Basic bWN0YmFzaWMxMjM0OjEyMzQ1QG1jdA==');
        return {
            url: this.rootUrl + url,
            headers: headers
        }
    }

    static queryAuthReq(url: string) {
        var headers = new HttpHeaders();
        headers.append('Content-Type', 'application/json');
        return {
            url: this.rootUrl + url + "?authorization=" + localStorage.getItem('authorization'),
            headers: headers
        }
    }

    static authReq(url: string) {
        var headers = new HttpHeaders();
        //headers.append('Content-Type', 'application/json');
        headers.append('authorization', localStorage.getItem('authorization'));
        return {
            url: this.rootUrl + url,
            headers: headers
        }
    }
    static uploadReq(url: string) {
        var headers = new HttpHeaders();
        headers.append('authorization', localStorage.getItem('authorization'));
        return {
            url: this.rootUrl + url,
            headers: headers
        }
    }
    static uploadReqbasic(url: string) {
        var headers = new HttpHeaders();
        headers.append('authorization', 'Basic bWN0YmFzaWMxMjM0OjEyMzQ1QG1jdA==');
        return {
            url: this.rootUrl + url,
            headers: headers
        }
    }
    static downloadImage(url: string) {
        var headers = new HttpHeaders();
        headers.append('authorization', localStorage.getItem('authorization'));
        return {
            url: this.rootUrl + url,
            headers: headers
        }
    }

    static getTeamJid(teamID: string) {
        return teamID + "@" + environment.chatGroupDomain;
    }

    static getUserJid(userID: string) {
        return userID + "@" + environment.chatUserDomain
    }

    static getChatServerHost() {
        return environment.chatHost;
    }


}