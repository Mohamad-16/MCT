import { OnDestroy, ChangeDetectorRef, Pipe, PipeTransform } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/observable/interval';
import 'rxjs/add/operator/repeatWhen';
import 'rxjs/add/operator/startWith';
import 'rxjs/add/operator/takeWhile';
import * as moment from 'moment';
import { isUndefined } from "util";
@Pipe({
    name: 'timeForamter',
    pure: false
})
export class TimeFormatterPipe implements PipeTransform {
    private async: AsyncPipe;

    constructor(ref: ChangeDetectorRef) {
        this.async = new AsyncPipe(ref);
    }

    public transform(obj: any, format: string): any {
        if (obj == null || typeof obj == undefined || obj == '') {

        }
        else {
            // if(format == 'customDate1'){
            //     return moment(obj).format('DD MMM YYYY');
            //     //return moment(obj).format("ddd, hA");
            // }
            // else if(format == 'dashboard'){
            //     return moment(obj).format('dddd, DD MMM YYYY');
            // }
            // else if(format == 'onlyTime'){
            //     return moment(obj).format('HH : mm');
            // }
            // else if(format == 'dateTime'){
            //     return moment(obj).format('DD MMM YYYY HH : mm');
            // }
            //console.log('format' + format, obj, moment(obj).format('dd/MM/yyyy, hh:mm a'));

            return moment(obj).format('dd/MM/yyyy, hh:mm a');
        }
    }

    /*public transform(obj: any,format:string): any {
        if (obj == null) {
            return '';
        }
        if(format==null || format=='' || format==undefined ){
            this.dateFormat = 'DD/MM/YYYY hh:mm'
        }else{
            this.dateFormat = format
        }
        if (!(this.isDate(obj))) {
            throw new Error('TimeAgoPipe works only with Dates');
        }

        this.value = new Date(obj);

        if (!this.timer) {
            this.timer = this.getObservable();
        }

        return this.async.transform(this.timer);
    }
    isDate(data){
        var d = new Date(data);
        return !isNaN(d.valueOf());
    }
    public now(): Date {
        return new Date();
    }*/

    /*  public ngOnDestroy() {
          this.isDestroyed = true;
          // on next interval, will complete
      }
  
      private getObservable() {
          return Observable
              .of(1)
              .repeatWhen(notifications => {
                  // for each next raised by the source sequence, map it to the result of the returned observable
                  return notifications.flatMap((x, i) => {
                      const sleep = i < 60 ? 1000 : 30000;
                      return Observable.timer(sleep);
                  });
              })
              .takeWhile(_ => !this.isDestroyed)
              .map((x, i) => this.elapsed());
      }
  
      private elapsed(): string {
          let now = this.now().getTime();
  
          // time since message was sent in seconds
          let delta = (now - this.value.getTime()) / 1000;
  
          // format string
          if (delta < 60) { // sent in last minute
              return `${Math.floor(delta)}s ago`;
          } else if (delta < 3600) { // sent in last hour
              return `${Math.floor(delta / 60)}m ago`;
          } else if (delta < 86400) { // sent on last day
              return `${Math.floor(delta / 3600)}h ago`;
          } else { // sent more than one day ago
              return moment(this.value).format(this.dateFormat);
          }
      }*/
}