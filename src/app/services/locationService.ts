import {Injectable} from "@angular/core";
import { Observable} from "rxjs/Observable";
import { Subject} from "rxjs/Subject";

@Injectable()
export class LocationService{
    private subject = new Subject<any>();
    locationSave(message): void {
        message.action = "Save";
        this.subject.next( message);
    }
    locationEdit(message): void {
        message.action = "Edit";
        this.subject.next(message);
    }
    locationDelete(message): void {
        message.action = "Delete";
        this.subject.next( message);
    }
    locationDeleteAll(message): void {
        message.action = "DeleteAll";
        this.subject.next( message);
    }
    getResult(): Observable<any>{
        return this.subject.asObservable();
    }
}