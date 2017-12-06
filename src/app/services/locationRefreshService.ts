import {Injectable} from "@angular/core";
import { Observable} from "rxjs/Observable";
import { Subject} from "rxjs/Subject";

@Injectable()
export class LocationRefreshService{
    private subject = new Subject<any>();
    sendMessage(message): void {
        this.subject.next( message);
    }
    getRefresh(): Observable<any>{
        return this.subject.asObservable();
    }
}