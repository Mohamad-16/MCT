import { Component, ChangeDetectorRef, ViewChild } from '@angular/core';
import * as $ from "jquery";
import * as moment from "moment";
import { Router } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import _date = moment.unitOfTime._date;
import {REGEX} from "../services/regx.service";
import {MESSAGES} from "../services/messages/messages.services";
import { LocationRefreshService} from "../services/locationRefreshService";
import {MapService} from '../services/errMapServices/errMapService';
import {SharedDataService} from '../services/sharedDataService';
import * as _ from 'underscore';
import { IDropdownItem, IMultiselectConfig } from 'ng2-dropdown-multiselect';
import {FormControl} from '@angular/forms';

import { AbsenceReqModel, ApprovRejComponent} from "../shared/dialouges/adsence_approvNreject/approvRejectDialouge";
import { NewFamilyModel, NewFamilyModelDialoueComponet } from "../shared/newFamily/newFamilyDialouge";
import {setValueOnPath} from "@angular/platform-browser/src/browser/browser_adapter";
import index from "@angular/cli/lib/cli";
import { SettingService } from '../services/settingService';
import { ErrorshowService } from '../services/error_show.service';
import { ToastsManager } from 'ng2-toastr';
import { environment } from '../../environments/environment';
import { TeamService } from '../services/team.service';
import { CalenderService} from '../services/calenderService';
interface city{
    name: string,
    city: string
}
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
    classList = [];
    rows = [];  
    errorMap: any;
    feedListDate: any = [];
    pollListDate: any = [];
    selectedTabIndx: number = 0;
    currentUrl: string = ''
    currentSession: string = '';
    currentDateTime: any;
    globalChartOptions: any = {
        responsive: true,
        legend: {
            display: false,
            position: 'bottom'
        }
    };
    frmdate:any;
    todate:any;
    subscription: Subscription;
    appUsersChartColors: any[] = [{
        backgroundColor: ['#7ee4d6', '#fcbbc1', '#a7adff']
    }];
    appUsersChartLabels: string[] = [];
    activNInactivChartLabels: string[] = [];
    activNInactivChartColors: any[] = [{
        backgroundColor: ['#a7adff', '#66d2f1', '#f9da49', '#f9ab57']
    }];
    locationWiseChartLabels: string[] = ['ENROLLED', 'SEATS LEFT '];
    locationWiseChartColors: any[] = [{
        backgroundColor: ['#7ed367', '#a793f1']
    }];
    appUsersChartData: number[] = [];
    activNInactivChartData: number[] = [];
    locationWiseChartData: number[] = [];
    doughnutChartType = 'doughnut';
    doughnutOptions: any = Object.assign({
        elements: {
            arc: {
                borderWidth: 0
            }
        }
    }, this.globalChartOptions);

    // feed starts
    userComment: any = [];
    // feed ends

    //dashboard
    data_dashboard: any = {
        userName: '',
        leaveReq: [
            // {
            //     id: "C4564",
            //     name: "Kenny",
            //     lname: "Sebastian",
            //     cDate: "10 mins ago",
            //     time: "28 Aug 2017 - 31 Aug 2017 ( 2 Classes )",
            //     mediakey: "../../assets/cheerTribeImages/progImg4.png"
            // },
            // {
            //     id: "C4565",
            //     name: "Nash",
            //     lname: "Bradshaw",
            //     cDate: "50 mins ago",
            //     time: "28 Aug 2017 - 31 Aug 2017 ( 2 Classes )",
            //     mediakey: "../../assets/cheerTribeImages/progImg5.png"
            // },
            // {
            //     id: "C4566",
            //     name: "Carly",
            //     lname: "Fisher",
            //     cDate: "2 day ago",
            //     time: "28 Aug 2017 - 31 Aug 2017 ( 2 Classes )",
            //     mediakey: "../../assets/cheerTribeImages/progImg6.png"
            // },
            // {
            //     id: "C4567",
            //     name: "Kirsten",
            //     lname: "Hudson",
            //     cDate: "2 day ago",
            //     time: "28 Aug 2017 - 31 Aug 2017 ( 2 Classes )",
            //     mediakey: "../../assets/cheerTribeImages/progImg7.png"
            // },
            // {
            //     id: "C4568",
            //     name: "Olivia",
            //     lname: "Hughes",
            //     cDate: "4 day ago",
            //     time: "28 Aug 2017 - 31 Aug 2017 ( 2 Classes )",
            //     mediakey: ""
            // }
        ],
        pendingApproval: [
            // {
            //     id: "A4574",
            //     name: "Kenny",
            //     lname: "Sebastian",
            //     cDate: "50 mins ago",
            //     time: "28 Aug 2017 - 31 Aug 2017",
            //     role: "Athlete",
            //     mediakey: "../../assets/cheerTribeImages/progImg4.png"
            // },
            // {
            //     id: "A4577",
            //     name: "Nash",
            //     lname: "Bradshaw",
            //     cDate: "2 day ago",
            //     time: "28 Aug 2017 - 31 Aug 2017",
            //     role: "Athlete",
            //     mediakey: "../../assets/cheerTribeImages/progImg5.png"
            // },
            // {
            //     id: "C4578",
            //     name: "Carly",
            //     lname: "Fisher",
            //     cDate: "4 day ago",
            //     time: "28 Aug 2017 - 31 Aug 2017",
            //     role: "Staff",
            //     mediakey: "../../assets/cheerTribeImages/progImg6.png"
            // },
            // {
            //     id: "A4579",
            //     name: "Kirsten",
            //     lname: "Hudson",
            //     cDate: "4 day ago",
            //     time: "28 Aug 2017 - 31 Aug 2017",
            //     role: "Athlete",
            //     mediakey: "../../assets/cheerTribeImages/progImg7.png"
            // },
        ],
        events: [
            // {
            //     id: "E4545",
            //     lname: "",
            //     name: "The 22nd Aussie got Talent Show",
            //     location: "Victoria Stadium, Melbourne",
            //     time: "21 Feb 2017 - 22 Feb 2017",
            //     teams: ["Melbourne rockers", "Cheer Sydney"]
            // }
        ],
        deactiveReq: [
            // {
            //     id: "A4578",
            //     lname: "Sebastian",
            //     name: "Kenny",
            //     cDate: "50 mins ago",
            //     role: "Athlete",
            //     mediakey: "../../assets/cheerTribeImages/progImg4.png"
            // },
            // {
            //     id: "A4589",
            //     lname: "Bradshaw",
            //     name: "Nash",
            //     cDate: "1 day ago",
            //     role: "Athlete",
            //     mediakey: "../../assets/cheerTribeImages/progImg5.png"
            // },
        ]
    };

    loginUser: any;
    charactersWithDisabled: any = [
        {value: '0', label: 'Aech'},
        {value: '1', label: 'Art3mis', disabled: true},
        {value: '2', label: 'Daito'},
        {value: '3', label: 'Parzival'},
        {value: '4', label: 'Shoto', disabled: true}
    ];
    locationCount='';
    staffCount='';
    eventCount='';
    teamCount='';
    public locations: IDropdownItem[];
    public options: any;
    public dropdownConfiguration: IMultiselectConfig;
    setValueDialogue: any;
    teamList : any;
    clubList : any;
    teamFeedshow: boolean = false;
    clubFeedShow: boolean = false;
    @ViewChild(AbsenceReqModel) absenceReqModel: AbsenceReqModel;
    @ViewChild(NewFamilyModel) newFamilyModel: NewFamilyModel;

    constructor(public CalenderService:CalenderService,public TeamService:TeamService,public toastr: ToastsManager, public ErrorshowService: ErrorshowService, private SettingService: SettingService,private sharedDataService: SharedDataService, private router : Router, private cd: ChangeDetectorRef, public locationRefreshService: LocationRefreshService) {
        this.errorMap = new MapService();
        this.frmdate = new Date();
        this.todate =  new Date();
        this.locations = [];
        let appChartreq = {
            "isAllLocation": true,
            "location": "string",
            "fromDate": moment(this.frmdate).format('YYYY-MM-DD'),
            "toDate": moment(this.frmdate).add(1,'M').format('YYYY-MM-DD')
        }
        this.getAppUserChartData(appChartreq);
        this.SettingService.getLocationList().subscribe(
            data=>{
                data.result.forEach(locationObj => {
                    let obj = {
                        id: locationObj.id,
                        label: locationObj.name,
                        selected: false,
                        text:locationObj.name
                    }
                    this.locations.push(obj);
                });
                console.log('location list',this.locations);
            },
            err=>{
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror); 
            }
        )
        this.fetch((data) => {
            this.rows = data;
        });
        this.getInitialData();
        /* modified Hareesh */

        /* modified Hareesh */
        this.options = {
            allSelected: false,
            showCheckAll: true,
            showUncheckAll: true,
            checkClasses: ['fa', 'fa-fw', 'fa-check'],
            uncheckClasses: ['fa', 'fa-fw', 'fa-times'],
            scrollingHeight: 200
        };

        this.subscription = this.locationRefreshService.getRefresh().subscribe(message=>{
            console.log("Refresh");
        })
    }
    onChange($event) {
        console.log('event check',$event);
        let calReq={
            "filters": {
              "type": "VALUE",
              "valueFilters": [
                {
                  "key": "type.name",
                  "value":"Class"
                }
              ]
            }
          }
          $event.forEach(obj => {
              if(obj.selected) {
                  let changeObj=
                    {
                        "key": "locations._id",
                        "value": obj.id
                    }
                    calReq.filters.valueFilters.push(changeObj);
              }
          });
        this.CalenderService.getCalenderList(calReq).subscribe(data=>{
            this.classList=[];
            data.result.forEach(element => {
                let Obj = {
                    "_id":element._id,
                    "tittle":element.tittle
                }
                this.classList.push(Obj);
            });
            // this.changeClass()
        },err=>{
            let showerror = JSON.parse(err._body);
            this.ErrorshowService.Showerror(showerror); 
        })
    }
    changeClass(event) {
        console.log('event value',event);
        let reqobj = {
            "classId": event.target.value.toString()
          }
        this.SettingService.getLocationWiseChart(reqobj).subscribe(data=>{
            // this.locationWiseChartData.push(data.result.enrolled);
            // this.locationWiseChartData.push(data.result.seatLeft);
            let dataVal = [];
            dataVal.push(data.result.enrolled);
            dataVal.push(data.result.seatLeft);
            this.locationWiseChartData=dataVal;
        },err=>{
            let showerror = JSON.parse(err._body);
            this.ErrorshowService.Showerror(showerror);
        })
    }
    getAppUserDataFilter() {
        let appChartreq = {
            "isAllLocation": true,
            "location": "string",
            "fromDate": moment(this.frmdate).format('YYYY-MM-DD'),
            "toDate": moment(this.frmdate).format('YYYY-MM-DD')
        }
        this.getAppUserChartData(appChartreq);
    }
    getAppUserChartData(req) {
        this.SettingService.getAppUserChart(req).subscribe(
            data=>{
                this.appUsersChartLabels = data.result.fields;
                this.appUsersChartData = data.result.counts;
            },
            err=>{
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror); 
            }
    )
        this.SettingService.getAthletAgeChart(req).subscribe(
            data=>{
                this.activNInactivChartLabels = data.result.fields;
                this.activNInactivChartData = data.result.counts;
            },
            err=>{
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror); 
            }
        )
    }
    getInitialData(){
      
        let req ={
            "isAllLocation": true,
            "location": "string"
          };
        this.SettingService.getDashCountList(req).subscribe(data=>{
            this.locationCount=data.result.locationCount;
            this.staffCount=data.result.staffCount;
            this.eventCount=data.result.eventCount;
            this.teamCount=data.result.teamCount;
        },err=>{
            let showerror = JSON.parse(err._body);
            this.ErrorshowService.Showerror(showerror); 
        });
        let reqObj ={
            "sort": [
              "+firstName"
            ],
            "pagination": {
              "page": 0,
              "limit": 100,
              "index": 0
            },
            "filters": {
              "type": "VALUE",
              "valueFilters": [
                {
                  "key": "scopes",
                  "value": "COACH"
                }
              ]
            }
          }
        let pendinReq ={
            "sort": [
              "+firstName"
            ],
            "pagination": {
              "page": 0,
              "limit": 5,
              "index": 0
            },
            "filters": {
              "type": "VALUE",
              "valueFilters": [
                {
                  "key": "scopes",
                  "value": "COACH"
                },
                {
                    "key": "isRegisterd",
                    "value": false
                }
              ]
            }
          }
             this.SettingService.getAtheletList(pendinReq).subscribe(
            data=>{
                this.data_dashboard.pendingApproval = data.result.data;
            },
            err=>{
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror); 
            }
        )
        this.CalenderService.getCalenderList(reqObj).subscribe(
            data=>{
                data['result'].forEach((element,item,array) => {
                     let obj=  {
                            id: element._id,
                            lname: element.tittle,
                            name: element.tittle,
                            location: element.locations[0].name,
                            time: "21 Feb 2017 - 22 Feb 2017",
                            teams: element.locations[0].teams
                        }
                    this.data_dashboard.events.push(obj);
                 });
                this.eventCount = data.result.length;
            },
            err=>{
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror); 
            }
        )
    }
    
    ngOnInit() {
        setTimeout(() => {
            $('.mat-list-item').removeClass('open');  // remoce active class
            $('.home_state').addClass('open');// add open class
        }, 100)
        //console.log($('.mat-list-item'));
        this.loginUser = JSON.parse(localStorage.getItem('myprofile'));
        console.log('this.loginUser', this.loginUser);
        this.findTime();
        this.onChangeTab();
        // add Active class
        this.teamsList();

    }

    teamsList(){
        const req = new XMLHttpRequest();
        req.open('GET', 'assets/data/teamLists/teamLists.json');
        req.onload = () => {
            // cb(JSON.parse(req.response));
            // if (JSON.parse(req.response).length > 10) {
            //     this.rowsNumber = 10;
            // } else {
            //     this.rowsNumber = JSON.parse(req.response).length;
            // }
            console.log(JSON.parse(req.response));
            this.teamList = JSON.parse(req.response)
        };
        req.send();
    }
    clubListFun(){
        const req = new XMLHttpRequest();
        req.open('GET', 'assets/data/teamLists/teamLists.json');
        req.onload = () => {
            // cb(JSON.parse(req.response));
            // if (JSON.parse(req.response).length > 10) {
            //     this.rowsNumber = 10;
            // } else {
            //     this.rowsNumber = JSON.parse(req.response).length;
            // }
            console.log(JSON.parse(req.response));
            this.clubList = JSON.parse(req.response)
        };
        req.send();
    }
    selectFilter(value): void{
        //console.log(value);
        if(value == "Team Feeds"){
            this.teamFeedshow = true;
            this.clubFeedShow = false;
        }else if (value == 'Club Feeds'){
            this.teamFeedshow = false;
            this.clubFeedShow = true;
        }else{
            this.teamFeedshow = false;
            this.clubFeedShow = false;
        }
    }
    findTime() {
        this.currentDateTime = new Date();
        var today = new Date()
        var curHr = today.getHours();
        console.log('curHr', curHr);
        if (curHr < 12) {
            this.currentSession = 'Good Morning'
        } else if (curHr < 18) {
            this.currentSession = 'Good Afternoon';
        } else {
            this.currentSession = 'Good Evening';
        }
    }


    onChangeTab() {
        setTimeout(() => {
            $('material-datepicker .datepicker').append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-10"></span>');
            this.setChartHeight();
        }, 10)
        if (this.selectedTabIndx == 0) {

        } else if (this.selectedTabIndx == 1) {
            this.currentUrl = "assets/data/dashboard/feedlist.json";
            this.fetch((data) => {
                for (var list of data) {
                    if (list.sharedTo.length > 0) {
                        list['toTooltip'] = _.pluck(list.sharedTo, 'name').toString();
                    }
                }
                setTimeout(() => {
                    this.feedListDate = data;
                }, 100)
                console.log('feedListDate', this.feedListDate);
            });

        }
        else if (this.selectedTabIndx == 2) {
            this.currentUrl = "assets/data/dashboard/polllist.json";
            this.fetch((data) => {

                for (let obj of data) {
                    // obj.responceAudience = obj.responceAudience ? obj.responceAudience : 0;
                    for (var opt of obj.options) {
                        //opt.count = opt.count ? opt.count  : 0;
                        opt['percentage_calc'] = Math.round((opt.count / obj.responceAudience) * 100) + '%'
                    }
                }

                setTimeout(() => {
                    this.pollListDate = data;
                }, 100)
                console.log('pollListDate', this.pollListDate);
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

        if (this.currentUrl) {
            req.send();
        }

    }

    addMyComment(ref: any) {
        var obj = ref.list1;
        var indx = ref.feedIndex1;
        var comment = ref.comment1;
        if (ref.image1) {
            var image = ref.image1;
        } else {
            image = "";
        }

        console.log(ref);
        this.errorMap = new MapService();
        //var regexp_empty = new RegExp(REGEX.replaceEmpty);
        //this.userComment[indx] = this.userComment[indx] ? this.userComment[indx] : '';
        //this.userComment[indx] = this.userComment[indx].replace(regexp_empty , '');

        // if(!this.userComment[indx] || this.userComment[indx] == '' ) {
        //     this.errorMap.put("commentBox"+indx,MESSAGES.msg["ERR17"]);
        //     console.log("Fired");
        // }
        // else {
        let cmtObj = {
            commenterName: localStorage.getItem('mct_userName'),
            name: this.loginUser.name,
            lname: this.loginUser.lname,
            mediakey: this.loginUser.mediakey,
            //content : this.userComment[indx],
            content: comment,
            image: image,
            cDate: new Date(),
            commentId: obj.feedId + obj.comments.length
        }
        console.log(cmtObj);
        obj.comments.unshift(cmtObj);
        this.userComment[indx] = '';
        //}
    }

    upadateFeed(res) {
        console.log('upadateFeed', res);
        // settingup the tooltip.
        if (res.sharedTo.length > 0) {
            res['toTooltip'] = _.pluck(res.sharedTo, 'name').toString();
        }
        this.feedListDate.unshift(res);
    }

    isPollEnds(dte) {
        if (moment(new Date()).isBefore(dte)) {  // live pole
            return false
        }
        else {
            return true  // closed pole.
        }
    }

    pollMarkClose(obj) {
        console.log('pollMarkRead', obj);
        obj['pollEnds'] = moment();
    }

    pollEdit(obj) {
        console.log('pollEdit', obj);
    }

    callbackNewPoll(res) {
        console.log('callbackNewPoll', res);
        this.pollListDate.unshift(res);
    }

    callbackUpdatePoll(res) {
        this.pollListDate[res.updateIndex] = res;
    }

    setChartHeight() {
        $('.chart-location').css('height', $('.chart-overallstatic').height())
    }

    deletePoll(res) {
        this.pollListDate.splice(res, 1);
    }

    deleteFeed(res) {
        this.feedListDate.splice(res, 1);
    }


    ngAfterViewInit() {
        $('material-datepicker .datepicker').append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-10"></span>');
        setTimeout(() => {
            this.setChartHeight()
        }, 10)
    }

    navigatePage(name: String) {
        console.log(name);
        // console.log($('md-list-item'));
        // console.log();
        // console.log($('md-list-item')[1]);
        // console.log($('md-list-item')[2]);
        // console.log($('md-list-item')[3]);
        // console.log($('md-list-item')[4]);
        // console.log();
        // if(name == "Location") {
        //     $('md-list-item:nth-child(1)').removeClass('open');
        //     $('md-list-item:nth-child(6)').addClass('open');
        // }else if(name == "Teams") {
        //     $('md-list-item:nth-child(1)').removeClass('open');
        //     $('md-list-item:nth-child(5)').addClass('open');
        // }
        this.sharedDataService.set(1);
    }

    /*
         event properties modification below two function
         It's handles the all feed in play and pause
     */
    playPause(event, feedInd): void {
        var eventClass = ".video-thumbnail-" + feedInd;
        console.log($(eventClass))
        if (event.paused) {
            $('video').each(function () {
                console.log(this);
                this.pause();
                this.currentTime = 0;
            });

            event.play();
            $(eventClass).removeClass('video-thumnail-hidden');
        } else {
            event.pause();
            $(eventClass).addClass('video-thumnail-hidden');
        }
    }

    hover(event, value, feedInd): void {
        var eventClass = ".video-thumbnail-" + feedInd;
        var eventId = "#myvideo-" + feedInd;
        if (event.paused) {
            $(eventClass).addClass('video-thumnail-hidden');
        } else {
            $(eventClass).removeClass('video-thumnail-hidden');
        }
        if (value == 'enter') {
            $(eventId).prop("controls", true);
        } else {
            $(eventId).prop("controls", false);
        }
        event.addEventListener('ended', myHandler, false);

        function myHandler(e) {
            if ($(eventClass).hasClass('video-thumnail-hidden')) {

            } else {
                $(eventClass).addClass('video-thumnail-hidden');
            }
        }
    }

    optionSelected: any;

    onSelect(event): void {
        console.log(event);
        console.log(this.optionSelected);
    }

    staffLeaveRequest(objValue, setindex): void {
        console.log(objValue);
        this.setValueDialogue = objValue;
        this.setValueDialogue = {
            "id": objValue.id.toString(),
            "name": objValue.name.toString(),
            "fDte": objValue.time.slice(0,12).toString(),
            "toDte": objValue.time.slice(13,25).toString(),
            "classes": Number(objValue.time.slice(27, 29)),
            "appliedDate": objValue.time.slice(0,12).toString(),
            "notes": "",
            "coachRemark":"",
            "status" : "pending"
        }
        if(setindex == 1){
            this.setValueDialogue.status = "approved";
        }
        if(setindex == 2){
            this.setValueDialogue.status = "rejected";
        }
        this.absenceReqModel.openExportModel(this.setValueDialogue);

    }

    userPendingRequest(objValue): void {
        console.log(objValue.lname);
         var url = '/atheleteDetail/'+objValue.id
        if(objValue.status == 'available'){
            //  url = '/atheleteDetail/'+obj.id+'/approved';
            url += '/approved';
        }else {
            //url = '/atheleteDetail/'+obj.id+'/unapproved';
            url += '/unapproved';
        }
        this.router.navigate(([url]));
    }



    deactivationRequest(objValue): void{
        console.log(objValue);
        var url = '/atheleteDetail/'+objValue.id+'/deReq';
        this.router.navigate(([url]));

    }
    upComingEvent(objValue: object): void {
        console.log(objValue);
        this.router.navigate((['eventDetail/'+ 'E018']))
        //this.router.navigate(['eventDetail/'+objValue.id]);
    }
}
