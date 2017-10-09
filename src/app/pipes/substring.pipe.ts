import { OnDestroy, ChangeDetectorRef, Pipe, PipeTransform } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/observable/interval';
import 'rxjs/add/operator/repeatWhen';
import 'rxjs/add/operator/startWith';
import 'rxjs/add/operator/takeWhile';
import * as moment from 'moment';
import {isUndefined} from "util";
@Pipe({
    name: 'substringText',
    pure: false
})
export class SubstringPipe implements PipeTransform {

    public transform(str: any,frm:number , to: number): any {
        if(str == null || typeof str == undefined || str == ''){

        }
        else {
            return str.substring(frm, to);
        }
    }
}