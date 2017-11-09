import {Injectable} from "@angular/core";
/*
 it is share the data between dashboard to setting(new location creation), Teams(new teams creation),
 classes(new Class creation), number value = 0 or 1
 */
@Injectable()
export class SharedDataService{
    navigateValue: number = 0;
    get(): number {
        return this.navigateValue;
    }
    set(val: number): void {
        this.navigateValue = val;
    }
}