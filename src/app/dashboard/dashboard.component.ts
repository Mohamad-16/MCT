import { Component } from '@angular/core';
import * as $ from "jquery";
import * as moment from "moment";
import _date = moment.unitOfTime._date;
import {REGEX} from "../services/regx.service";
import {MESSAGES} from "../services/messages/messages.services";
import {MapService} from '../services/errMapServices/errMapService';
import * as _ from 'underscore';



@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {

  rows = [];
    errorMap : any;
  feedListDate : any;
  pollListDate : any;
  selectedTabIndx : number = 0;
  currentUrl : string = ''
  currentSession : string = '';
  currentDateTime : any;
    globalChartOptions: any = {
        responsive: true,
        legend: {
            display: false,
            position: 'bottom'
        }
    };

    appUsersChartColors: any[] = [{
        backgroundColor: ['#7ee4d6', '#fcbbc1', '#a7adff']
    }];
    appUsersChartLabels: string[] = ['Athletes', 'Coaches', 'Receptionist'];
    activNInactivChartLabels: string[] = ['ACTIVE', 'INACTIVE'];
    activNInactivChartColors: any[] = [{
        backgroundColor: ['#f9da49', '#66d2f1']
    }];
    locationWiseChartLabels: string[] = ['ATHLETES ENROLLED', 'SEATS LEFT '];
    locationWiseChartColors: any[] = [{
        backgroundColor: ['#7ed367', '#a793f1']
    }];
    appUsersChartData: number[] = [120, 23, 2];
    activNInactivChartData: number[] = [120, 23];
    locationWiseChartData: number[] = [88, 40];
    doughnutChartType = 'doughnut';
    doughnutOptions: any = Object.assign({
        elements: {
            arc: {
                borderWidth: 0
            }
        }
    }, this.globalChartOptions);

    // feed starts
    userComment : any = [];
    // feed ends


  constructor() {
      this.errorMap = new MapService();
    this.fetch((data) => { this.rows = data; });
  }

  ngOnInit(){
      this.findTime();
      this.onChangeTab();
  }

  findTime(){
      this.currentDateTime = new Date();
      var today = new Date()
      var curHr = today.getHours();
        console.log('curHr' , curHr);
      if (curHr < 12) {
          this.currentSession = 'Good Morning'
      } else if (curHr < 18) {
          this.currentSession = 'Good Afternoon';
      } else {
          this.currentSession = 'Good Evening';
      }
  }


    onChangeTab(){
        $('material-datepicker .datepicker').append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-10"></span>');
    if(this.selectedTabIndx == 0) {

    } else if(this.selectedTabIndx == 1){
        this.currentUrl = "assets/data/dashboard/feedlist.json";
        this.fetch((data) => {
            for(var list of data){
                if(list.sharedTo.length > 0){
                    list['toTooltip'] =  _.pluck(list.sharedTo, 'name').toString();
                }
            }
            setTimeout(()=>{
                this.feedListDate = data;
            }, 100)
            console.log('feedListDate' , this.feedListDate);
        });

    }
    else if(this.selectedTabIndx == 2){
        this.currentUrl = "assets/data/dashboard/polllist.json";
        this.fetch((data) => {

            for(let obj of data){
               // obj.responceAudience = obj.responceAudience ? obj.responceAudience : 0;
                for(var opt of obj.options){
                    //opt.count = opt.count ? opt.count  : 0;
                    opt['percentage_calc'] = Math.round((opt.count/obj.responceAudience)*100)+'%'
                }
            }

            setTimeout(()=>{
                this.pollListDate = data;
            }, 100)
            console.log('pollListDate' , this.pollListDate);
        });
    }
  }

  // project table
  fetch(cb) {
    const req = new XMLHttpRequest();
    req.open('GET', this.currentUrl);
    req.onload = () => {
      cb(JSON.parse(req.response));
    };

    if(this.currentUrl) {
        req.send();
    }

  }

    addMyComment(obj , indx){
        this.errorMap = new MapService();
        var regexp_empty = new RegExp(REGEX.replaceEmpty);
        this.userComment[indx] = this.userComment[indx] ? this.userComment[indx] : '';
        this.userComment[indx] = this.userComment[indx].replace(regexp_empty , '');
        if(!this.userComment[indx] || this.userComment[indx] == '' ) {
            this.errorMap.put("commentBox"+indx,MESSAGES.msg["ERR17"]);
        }
        else {
            let cmtObj = {
                commenterName : localStorage.getItem('mct_userName'),
                content : this.userComment[indx],
                cDate : new Date(),
                commentId : obj.feedId + obj.comments.length
            }
            obj.comments.unshift(cmtObj);
            this.userComment[indx] = '';
        }
    }

    upadateFeed(res){
        console.log('upadateFeed' , res);
        // settingup the tooltip.
        if(res.sharedTo.length > 0){
            res['toTooltip'] =  _.pluck(res.sharedTo, 'name').toString();
        }
        this.feedListDate.unshift(res);
    }

    isPollEnds(dte){
        if(moment(new Date()).isBefore(dte)){  // live pole
                return false
        }
        else {
            return true  // closed pole.
        }
    }

    pollMarkClose(obj){
        console.log('pollMarkRead' , obj);
        obj['pollEnds'] = moment();
    }

    pollEdit(obj){
        console.log('pollEdit' , obj);
    }

    callbackNewPoll(res){
        console.log('callbackNewPoll', res);
        this.pollListDate.unshift(res);
    }
    callbackUpdatePoll(res){
        this.pollListDate[res.updateIndex] = res;
    }


    ngAfterViewInit(){
      $('material-datepicker .datepicker').append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-10"></span>');
  }
}
