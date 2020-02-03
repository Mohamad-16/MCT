import {Injectable} from "@angular/core";
import { Observable} from "rxjs/Observable";
import { Subject} from "rxjs/Subject";
@Injectable()
export class ChatRefreshService{
    private subject = new Subject<any>();
    sendMessage(message): void {
        //console.log(message);
        this.subject.next( message);
    }
    getRefresh(): Observable<any>{
        return this.subject.asObservable();
    }
}