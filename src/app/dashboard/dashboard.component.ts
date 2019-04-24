import { Component, ChangeDetectorRef, ViewChild, ElementRef } from '@angular/core';
import * as $ from "jquery";
import * as moment from "moment";
import { Router } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import _date = moment.unitOfTime._date;
import { AmazingTimePickerService } from 'amazing-time-picker';
import { REGEX } from "../services/regx.service";
import { MESSAGES } from "../services/messages/messages.services";
import { LocationRefreshService } from "../services/locationRefreshService";
import { MapService } from '../services/errMapServices/errMapService';
import { SharedDataService } from '../services/sharedDataService';
import * as _ from 'underscore';
import { IDropdownItem, IMultiselectConfig } from 'ng2-dropdown-multiselect';
import { FormControl } from '@angular/forms';
import { FileReaderEvent } from "../interface/fileReader.interface";
import { AbsenceReqModel, ApprovRejComponent } from "../shared/dialouges/adsence_approvNreject/approvRejectDialouge";
import { NewFamilyModel, NewFamilyModelDialoueComponet } from "../shared/newFamily/newFamilyDialouge";
import { setValueOnPath } from "@angular/platform-browser/src/browser/browser_adapter";
import index from "@angular/cli/lib/cli";
import { SettingService } from '../services/settingService';
import { ErrorshowService } from '../services/error_show.service';
import { ToastsManager } from 'ng2-toastr';
import { environment } from '../../environments/environment';
import { TeamService } from '../services/team.service';
import { CalenderService } from '../services/calenderService';
import { Observable } from 'rxjs';
import { Http } from '@angular/http'
import 'rxjs/Rx';
interface city {
    name: string,
    city: string
}
@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
    appChartisEmpty = false;
    ageChartisEmpty = false;
    feedEmpty = false;
    pollEmpty = false;
    rootUrl: string = environment.apiHost;
    classList = [];
    rows = [];
    feedLoader = false;
    pollLoader = false;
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
    frmdate: any;
    todate: any;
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
    location = '';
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
    tempFileKey: any = '';
    //dashboard
    data_dashboard: any = {
        userName: '',
        leaveReq: [],
        pendingApproval: [],
        events: [],
        deactiveReq: []
    };
    loginUser: any;
    charactersWithDisabled: any = [
        { value: '0', label: 'Aech' },
        { value: '1', label: 'Art3mis', disabled: true },
        { value: '2', label: 'Daito' },
        { value: '3', label: 'Parzival' },
        { value: '4', label: 'Shoto', disabled: true }
    ];

    locationCount = '';
    staffCount = '';
    eventCount = '';
    teamCount = '';
    public locations: IDropdownItem[];
    public options: any;
    public dropdownConfiguration: IMultiselectConfig;
    setValueDialogue: any;
    teamList: any;
    clubList: any;
    clubName = '';
    avgCountshow = 0;
    teamFeedshow: boolean = false;
    clubFeedShow: boolean = false;
    teampollshow: boolean = false;
    clubpollshow: boolean = false;
    clubImage: any;
    changeText: boolean = false;
    feedFilter = {
        "sort": ["-createdAt"],
        "filters": {
            "type": "VALUE",
            "valueFilters": [],
        },
        "pagination": {
            "page": 0,
            "limit": 10
        }
    }
    pollFilter = {
        "sort": ["-createdAt"],
        "filters": {
            "type": "VALUE",
            "valueFilters": [],
        },
        "pagination": {
            "page": 0,
            "limit": 0
        }
    }
    selectedFilter: any;
    selectedFilterPoll: any;
    selectedLocation: any = localStorage.getItem('locationName') ? localStorage.getItem('locationName') : "All Club";
    @ViewChild(AbsenceReqModel) absenceReqModel: AbsenceReqModel;
    @ViewChild(NewFamilyModel) newFamilyModel: NewFamilyModel;
    @ViewChild('emailRef') emailRef: ElementRef;

    constructor(private atp: AmazingTimePickerService, public CalenderService: CalenderService, public TeamService: TeamService, public toastr: ToastsManager, public ErrorshowService: ErrorshowService, private SettingService: SettingService, private sharedDataService: SharedDataService, private router: Router, private cd: ChangeDetectorRef, public locationRefreshService: LocationRefreshService) {
        this.clubName = localStorage.getItem('clubName');
        this.errorMap = new MapService();
        this.frmdate = new Date();
        this.todate = new Date();
        this.locations = [];
        let appChartreq = {
            "isAllLocation": this.selectedLocation == "All Club" ? true : false,
            "location": this.selectedLocation,
            "fromDate": moment(this.frmdate).subtract(1, 'M').format('YYYY-MM-DD'),
            "toDate": moment(this.frmdate).format('YYYY-MM-DD')
        }
        this.getAppUserChartData(appChartreq);
        this.SettingService.getLocationList().subscribe(
            data => {
                let i = 0;
                data.result.forEach(locationObj => {
                    let obj = {
                        id: locationObj.id,
                        label: locationObj.name,
                        selected: i == 0 ? true : false,
                        text: locationObj.name
                    }
                    if (i == 0) {
                        obj.selected = true;
                        this.getAthletesAvg(obj);
                        this.onChange([obj])
                    }
                    this.locations.push(obj);
                    i++;
                });
                console.log('location list', this.locations);
            },
            err => {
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

        this.subscription = this.locationRefreshService.getRefresh().subscribe(message => {
            console.log("Refresh");
        })
    }
    open() {
        const amazingTimePicker = this.atp.open();
        amazingTimePicker.afterClose().subscribe(time => {
            console.log(time);
        });
    }
    onChange($event) {
        console.log('event check', $event);
        let calReq = {
            "filters": {
                "type": "VALUE",
                "valueFilters": [
                    {
                        "key": "type.name",
                        "value": "Class"
                    },
                    {
                        "key": "type.name",
                        "value": "Team"
                    }
                ]
            }
        }
        $event.forEach(obj => {
            if (obj.selected) {
                let changeObj =
                {
                    "key": "locations._id",
                    "value": obj.id
                }
                this.location = obj.id;
                calReq.filters.valueFilters.push(changeObj);
            }
        });
        this.CalenderService.getCalenderList(calReq).subscribe(data => {
            data.result.forEach((element, idx) => {
                let Obj = {
                    "_id": element._id,
                    "tittle": element.tittle,
                    "type": "class"
                }
                if (idx == 0) {
                    this.changeClass(Obj._id)
                }
                this.classList.push(Obj);
            });
            // this.changeClass()
        }, err => {
            let showerror = JSON.parse(err._body);
            this.ErrorshowService.Showerror(showerror);
        })
        console.log('this.locations', this.locations);
    }
    getAthletesAvg(locObj) {
        let reqObjsend = {
            // "isAllLocation": this.selectedLocation=="All Club"? true: false,
        }
        //   if (!reqObjsend.isAllLocation) {
        //     reqObjsend['location']= this.selectedLocation
        //   } else if (reqObjsend.isAllLocation) {
        reqObjsend['location'] = locObj.id;
        reqObjsend['isAllLocation'] = false;
        //   }
        this.SettingService.getAvgcount(reqObjsend).subscribe(
            data => {
                this.avgCountshow = data.result.avg;
            }, err => {

            }
        )
    }
    changeClass(eventId) {
        let reqobj = {
            "classId": eventId
        }
        this.SettingService.getLocationWiseChart(reqobj).subscribe(data => {
            // this.locationWiseChartData.push(data.result.enrolled);
            // this.locationWiseChartData.push(data.result.seatLeft);
            let dataVal = [];
            dataVal.push(data.result.enrolled ? data.result.enrolled : 0);
            dataVal.push(data.result.seatLeft ? data.result.seatLeft : 0);
            console.log('this.locationWiseChartData', this.locationWiseChartData);

            this.locationWiseChartData = dataVal;
        }, err => {
            let showerror = JSON.parse(err._body);
            this.ErrorshowService.Showerror(showerror);
        });
    }
    getAppUserDataFilter() {
        let appChartreq = {

            "isAllLocation": this.selectedLocation == "All Club" ? true : false,
            "location": this.selectedLocation,
            "fromDate": moment(this.frmdate).format('YYYY-MM-DD'),
            "toDate": moment(this.todate).format('YYYY-MM-DD')
        }
        if (localStorage.getItem('locationName')) {
            let location = localStorage.getItem('locationName');
            if (location == 'All Club') {
                appChartreq['isAllLocation'] = true;
            } else {
                appChartreq['isAllLocation'] = false;
                appChartreq['location'] = location;
            }
        } else {

        }
        this.getAppUserChartData(appChartreq);
    }
    getAppUserChartData(req) {
        this.SettingService.getAppUserChart(req).subscribe(
            data => {
                this.appUsersChartLabels = data.result.fields;
                this.appUsersChartData = data.result.counts;
                console.log('appuse rcount', data.result.counts);
                console.log('check count', data.result.counts[0]);
                if (data.result.counts[0] == 0 && data.result.counts[1] == 0) {
                    this.appChartisEmpty = true;
                } else {
                    this.appChartisEmpty = false
                }
            },
            err => {
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
            }
        )
        this.SettingService.getAthletAgeChart(req).subscribe(
            data => {
                this.activNInactivChartLabels = data.result.fields;
                this.activNInactivChartData = data.result.counts;
                if (data.result.counts[0] == 0 && data.result.counts[1] == 0 && data.result.counts[2] == 0 && data.result.counts[3] == 0) {
                    this.ageChartisEmpty = true;
                } else {
                    this.ageChartisEmpty = false;
                }
            },
            err => {
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
            }
        )

    }
    getInitialData() {

        let req = {
            "isAllLocation": this.selectedLocation == "All Club" ? true : false,
            "location": this.selectedLocation
        };
        this.SettingService.getDashCountList(req).subscribe(data => {
            this.locationCount = data.result.locationCount;
            this.staffCount = data.result.staffCount;
            this.eventCount = data.result.eventCount;
            this.teamCount = data.result.teamCount;
        }, err => {
            let showerror = JSON.parse(err._body);
            this.ErrorshowService.Showerror(showerror);
        });
        let reqObj = {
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

        let pendinReq = {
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
                        "key": "isRegisterd",
                        "value": false
                    },
                    {
                        "key": "isDeleted",
                        "value": false
                    }
                ]
            }
        }
        this.SettingService.getAtheletList(pendinReq).subscribe(
            data => {
                this.data_dashboard.pendingApproval = data.result.data;
            },
            err => {
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
            }
        )
        this.CalenderService.getCalenderList(reqObj).subscribe(
            data => {
                data['result'].forEach((element, item, array) => {
                    let obj = {
                        id: element._id,
                        lname: element.tittle,
                        name: element.tittle,
                        location: element.locations[0].name,
                        // time: "21 Feb 2017 - 22 Feb 2019",
                        teams: element.locations[0].teams
                    }
                    this.data_dashboard.events.push(obj);
                });
                this.eventCount = data.result.length;
            },
            err => {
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
        this.loginUser = JSON.parse(localStorage.getItem('profile'));
        console.log('this.loginUser', this.loginUser);
        this.findTime();
        this.onChangeTab();
        // add Active class
        //this.teamsList();
        this.clubImage = this.getImageUrl(localStorage.getItem('clubImage'));
    }
    callSearchFunc(event) {
        clearTimeout(timeout);
        if (this.selectedTabIndx == 1) {
            this.feedLoader = true;
            this.feedFilter['searchKey'] = event.target.value;
            var timeout = setTimeout(() => {
                this.getFeedList(this.feedFilter);
            }, 1000)
        } else if (this.selectedTabIndx == 2) {
            this.pollLoader = true;
            this.pollFilter['searchKey'] = event.target.value;
            var timeout = setTimeout(() => {
                this.getPollList(this.pollFilter);
            }, 1000)
        }
    }
    getImageUrl(id) {
        return this.rootUrl + 'file/' + id + '?authorization=' + localStorage.getItem('authorization') + '&docType=USER'
    }
    getCommentList(id) {

    }
    // teamsList() {
    //     // const req = new XMLHttpRequest();
    //     // req.open('GET', 'assets/data/teamLists/teamLists.json');
    //     // req.onload = () => {
    //     //     // cb(JSON.parse(req.response));
    //     //     // if (JSON.parse(req.response).length > 10) {
    //     //     //     this.rowsNumber = 10;
    //     //     // } else {
    //     //     //     this.rowsNumber = JSON.parse(req.response).length;
    //     //     // }
    //     //     console.log(JSON.parse(req.response));
    //     //     this.teamList = JSON.parse(req.response)
    //     // };
    //     // req.send();
    //     let filter = {
    //         "sort": [
    //             "+name"
    //         ]
    //     };
    //     this.TeamService.getTeamList(filter).subscribe(
    //         data => {
    //             this.teamList = data.result.data
    //             this.teamList.forEach((team) => {
    //                 let Obj = {
    //                     "_id": team._id,
    //                     "tittle": team.name,
    //                     "type":"team"
    //                 }
    //                 this.classList.push(Obj);
    //             });
    //             console.log('this.classList', this.classList);

    //         },
    //         err => {
    //             let showerror = JSON.parse(err._body);
    //             this.ErrorshowService.Showerror(showerror);
    //         }
    //     )
    // };
    clubListFun() {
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
    selectFilter(value): void {
        //console.log(value);
        this.selectedFilter = value;
        if (value == "Team Feeds") {
            this.teamFeedshow = true;
            this.clubFeedShow = false;
            this.feedFilter.filters.valueFilters = [];
            let obj = {
                "key": "postTo",
                "value": "teams"
            }
            this.feedFilter.filters.valueFilters.push(obj);
        } else if (value == 'Club Feeds') {
            this.feedFilter.filters.valueFilters = [];
            let obj = {
                "key": "postTo",
                "value": "clubs"
            }
            this.feedFilter.filters.valueFilters.push(obj);
            this.teamFeedshow = false;
            this.clubFeedShow = true;
        } else {
            this.feedFilter.filters.valueFilters = [];
            let obj = {
                "key": "postTo",
                "value": "staff"
            }
            this.feedFilter.filters.valueFilters.push(obj);
            this.teamFeedshow = false;
            this.clubFeedShow = false;
        }
        if (value == 'All Feeds') {
            delete this.feedFilter.filters;
        }
        this.getFeedList(this.feedFilter);

    }
    //staff absence request view more
    viewMore(type, idx) {
        console.log('type,idx', type, idx);

        if (idx) {
            localStorage.setItem(type + 'TabIdx', idx);
        }
        this.router.navigate((['/' + type]));
    }
    selectFilterpoll(value): void {
        //console.log(value);
        this.selectedFilterPoll = value;
        if (value == "Team Polls") {
            this.teampollshow = true;
            this.clubpollshow = false;
            this.pollFilter.filters.valueFilters = [];
            let obj = {
                "key": "postTo",
                "value": "teams"
            }
            this.pollFilter.filters.valueFilters.push(obj);
        } else if (value == 'Club Polls') {
            this.feedFilter.filters.valueFilters = [];
            let obj = {
                "key": "postTo",
                "value": "locations"
            }
            this.pollFilter.filters.valueFilters.push(obj);
            this.teampollshow = false;
            this.clubpollshow = true;
        } else {
            this.pollFilter.filters.valueFilters = [];
            let obj = {
                "key": "postTo",
                "value": "staff"
            }
            this.pollFilter.filters.valueFilters.push(obj);
            if (value == 'All polls') {
                delete this.feedFilter.filters;
            }
            this.teampollshow = false;
            this.clubpollshow = false;
        }
    }
    selectChangeFilterValue(value) {
        if (this.feedFilter.filters.valueFilters.length > 1) {
            this.feedFilter.filters.valueFilters.pop();
        }
        if (this.selectedFilter == "Team Feeds") {
            let obj = {
                "key": "teams._id",
                "value": value
            }
            this.feedFilter.filters.valueFilters.push(obj);
        } else if (this.selectedFilter == 'Club Feeds') {
            let obj = {
                "key": "locations._id",
                "value": value
            }
            this.feedFilter.filters.valueFilters.push(obj);
        } else {
            let obj = {
                "key": "staff._id",
                "value": value
            }
            this.feedFilter.filters.valueFilters.push(obj);
        }
        if (this.feedFilter.filters.valueFilters[1].value == 'All') {
            delete this.feedFilter.filters.valueFilters[1];
        }
        this.getFeedList(this.feedFilter);
    }
    selectChangeFilterValuepoll(value) {
        if (this.pollFilter.filters.valueFilters.length > 1) {
            this.pollFilter.filters.valueFilters.pop();
        }
        if (this.selectedFilterPoll == "Team Polls") {
            let obj = {
                "key": "teams._id",
                "value": value
            }
            this.pollFilter.filters.valueFilters.push(obj);
        } else if (this.selectedFilterPoll == 'Club Polls') {
            let obj = {
                "key": "locations._id",
                "value": value
            }
            this.pollFilter.filters.valueFilters.push(obj);
        } else {
            let obj = {
                "key": "staff._id",
                "value": value
            }
            this.pollFilter.filters.valueFilters.push(obj);
            if (this.pollFilter.filters.valueFilters[1].value == 'All') {
                delete this.pollFilter.filters.valueFilters[1];
            }
        }
        this.getPollList(this.pollFilter);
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
            this.feedLoader = true;
            this.getFeedList(this.feedFilter);
        }
        else if (this.selectedTabIndx == 2) {
            this.pollLoader = true;
            this.getPollList(this.pollFilter);
        }
    }
    getFeedList(feedFilter) {
        this.feedLoader = true;
        this.SettingService.getFeedList(feedFilter).subscribe(
            data => {
                this.feedListDate = data.result.data;
                this.feedLoader = false;
                if (this.feedListDate.length == 0) {
                    this.feedEmpty = true;
                }
                this.feedListDate.forEach(dataObj => {
                    this.SettingService.getCommentList(dataObj._id).subscribe(
                        data => {
                            dataObj['commentLimit'] = 2;
                            dataObj['comments'] = data.result.data;
                            dataObj['viewMoreComments'] = false;
                            this.feedLoader = false;
                        }, err => {
                            this.feedLoader = false;
                            // let showerror = JSON.parse(err._body);
                            // this.ErrorshowService.Showerror(showerror); 
                        }
                    )
                });
            },
            err => {
                this.feedLoader = false;
                // let showerror = JSON.parse(err._body);
                // this.ErrorshowService.Showerror(showerror); 
            }
        )
    }
    onScroll() {
        console.log('scrolled!!');
        alert('scrolled');
    }
    getPollList(feedFilter) {

        this.SettingService.getPollList(feedFilter).subscribe(
            data => {
                this.pollListDate = data.result.data;
                this.pollLoader = false;
            },
            err => {
                this.pollLoader = false;

            }
        ) // let showerror = JSON.parse(err._body);
        // this.ErrorshowService.Showerror(showerror); 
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
    showMoreComment(listObj) {
        if (listObj.commentLimit == 2) {
            listObj.commentLimit = listObj.comments.length;
            listObj.viewMoreComments = true;
        } else {
            listObj.commentLimit = 2;
            listObj.viewMoreComments = false;
        }
    }
    addMyComment(ref: any) {
        // alert('yes its come');
        console.log('rreeefffee', ref);
        // var obj = ref.list1;
        // var indx = ref.feedIndex1;
        // var comment = ref.comment1;
        // if (ref.image1) {
        //     var image = ref.image1;
        // } else {
        //     image = "";
        // }

        // console.log(ref);
        // this.errorMap = new MapService();
        // //var regexp_empty = new RegExp(REGEX.replaceEmpty);
        // //this.userComment[indx] = this.userComment[indx] ? this.userComment[indx] : '';
        // //this.userComment[indx] = this.userComment[indx].replace(regexp_empty , '');

        // // if(!this.userComment[indx] || this.userComment[indx] == '' ) {
        // //     this.errorMap.put("commentBox"+indx,MESSAGES.msg["ERR17"]);
        // //     console.log("Fired");
        // // }
        // // else {
        // let cmtObj = {
        //     commenterName: localStorage.getItem('mct_userName'),
        //     // name: this.loginUser.name,
        //     // lname: this.loginUser.lname,
        //     mediakey: this.loginUser.mediakey,
        //     //content : this.userComment[indx],
        //     content: comment,
        //     image: image,
        //     cDate: new Date(),
        //     commentId: obj.feedId + obj.comments.length
        // }
        // console.log(cmtObj);
        // obj.comments.unshift(cmtObj);
        // this.userComment[indx] = '';
        //}
        if (ref.imageEvent) {
            this.CalenderService.saveFileUser(ref.imageEvent).subscribe(
                data => {
                    if (data.statusCode == 200) {
                        this.tempFileKey = data.fileKey;
                        let reqObj = {
                            "feedId": ref.list1._id,
                            "commentText": ref.comment1,
                            "photoIds": []
                        }
                        reqObj.photoIds.push(this.tempFileKey);
                        this.SettingService.addComment(reqObj).subscribe(
                            data => {
                                console.log('request object check here', reqObj);
                                let req = {
                                    "createdBy": [
                                        {
                                            "_id": this.loginUser.id,
                                            "profilePicId": this.loginUser.profileImage,
                                            "firstName": this.loginUser.name.firstName,
                                            "lastName": this.loginUser.name.lastName
                                        }
                                    ],
                                    "photoIds": [this.tempFileKey],
                                    "updatedAt": new Date(),
                                    "createdAt": new Date(),
                                    "commentText": ref.comment1
                                }
                                console.log('added request check', req);
                                ref.list1.commentsCount++;
                                ref.list1.comments.unshift(req);
                                this.toastr.success('Comment Added');
                            }, err => {
                                let showerror = JSON.parse(err._body);
                                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                            }
                        )
                    }

                }, err => {
                    let showerror = JSON.parse(err._body);
                    this.ErrorshowService.Showerror(showerror);
                }
            )
        } else {
            let reqObj = {
                "feedId": ref.list1._id,
                "commentText": ref.comment1
            }
            this.SettingService.addComment(reqObj).subscribe(
                data => {
                    let req = {
                        "createdBy": [
                            {
                                "_id": this.loginUser.id,
                                "profilePicId": this.loginUser.profileImage,
                                "firstName": this.loginUser.name.firstName,
                                "lastName": this.loginUser.name.lastName
                            }
                        ],
                        "photoIds": [],
                        "updatedAt": new Date(),
                        "createdAt": new Date(),
                        "commentText": ref.comment1
                    }
                    ref.list1.commentsCount++;
                    ref.list1.comments.unshift(req);
                    this.toastr.success('Comment Added');
                }, err => {
                    let showerror = JSON.parse(err._body);
                    this.ErrorshowService.Showerror(showerror);
                }
            )
        }


    }
    async uploadFiles(imgObj) {
        //    return new Promise((resolve,reject)=>{
        // this.CalenderService.saveFileUser(imgObj).subscribe(
        //     data=>{
        //         return data.fileKey;
        //     },err=>{
        //         let showerror = JSON.parse(err._body);
        //         this.ErrorshowService.Showerror(showerror);
        //     }
        // )
        //    })
    }

    async upadateFeed(res) {
        this.feedLoader = true;
        console.log('upadateFeed', res);
        var reqObj = {
            "feedDesc": res.content,
            "links": [],
            "photoIds": [],
            "videoIds": [],
            "postTo": res.feedOn,
            "isAllLocations": false,
            "isAllTeam": false,
            "locations": [],
            "teamIds": [],
            "staffs": []
        };
        for (let j = 0; j < res.links.length; j++) {
            reqObj.links.push(res.links[j].linkUrl);
        }
        for (let k = 0; k < res.sharedTo.length; k++) {
            console.log('team idss', res.sharedTo);
            if (res.feedOn == 'teams') {
                reqObj.teamIds.push(res.sharedTo[k]._id);
            } else if (res.feedOn == 'clubs') {
                reqObj.locations.push(res.sharedTo[k].id);
            } else {
                reqObj.staffs.push(res.sharedTo[k]._id)
            }
        }
        for (let i = 0; i < res.imagesEvent.length; i++) {
            var fileKey = await this.uploadMedia(res.imagesEvent[i]);
            if (res.imagesEvent[i].type === "image/jpeg" || res.imagesEvent[i].type === "image/png") {
                reqObj.photoIds.push(fileKey);
            } else {
                reqObj.videoIds.push(fileKey);
            }
        }
        console.log("All Files uploaded");
        this.SettingService.saveFeed(reqObj).subscribe(
            data => {
                this.ErrorshowService.showRespMesg(data);
                this.getFeedList(this.feedFilter);
            }, err => {
                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            }
        )
    }

    uploadMedia(media) {
        return new Promise((resolve, reject) => {
            try {
                this.CalenderService.saveFileUser(media).subscribe(
                    data => {
                        resolve(data.fileKey);
                        console.log("File uploaded");
                    }, err => {
                        reject(JSON.parse(err._body));
                        this.ErrorshowService.Showerror(JSON.parse(err._body));
                    }
                )
            } catch (e) {

            }
        });

    }

    isPollStarts(dte, dte1) {
        if (moment(new Date()).isSameOrAfter(dte) && moment(new Date()).isSameOrBefore(dte1)) {  // live pole
            return true
        }
        else {
            return false  // closed pole.
        }
    }
    isPollEnds(dte, dte1) {
        if (moment(new Date()).isSameOrBefore(dte1)) {  // live pole
            return false
        }
        else {
            return true  // closed pole.
        }
    }
    isPollYet(dte, dte1) {
        if (moment(new Date()).isBefore(dte)) {  // live pole
            return true
        }
        else {
            return false  // closed pole.
        }
    }

    pollMarkClose(obj) {
        // console.log('pollMarkRead', obj);
        this.SettingService.pollClose(obj._id).subscribe(
            data => {
                obj['toDate'] = moment();
                this.ErrorshowService.showRespMesg(data);
            }, err => {
                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            }
        )
    }

    pollEdit(obj) {
        console.log('pollEdit', obj);
    }

    callbackNewPoll(res) {
        this.pollLoader = true;
        console.log('callbackNewPoll', res);
        var reqObj = {
            "question": res.question,
            "choices": [],
            "isMultipleResponse": res.responseType == 2 ? 'true' : 'false',
            "postTo": res.pollOn,
            "isAllLocations": this.selectedLocation == "All Club" ? true : false,
            "isAllTeam": false,
            "locations": [],
            "teamIds": [],
            "fromDate": new Date(res.pollStarts),
            "toDate": new Date(res.pollEnds)
        }
        res.options.forEach(element => {
            element['vote'] = 0;
            reqObj.choices.push(element.name);
        });
        res.pollTo.forEach(element => {
            if (res.pollOn == 'teams') {
                reqObj.teamIds.push(element._id);
            } else if (res.pollOn == 'clubs') {
                reqObj.locations.push(element._id);
            }
        });
        // this.pollListDate.unshift(res);
        console.log('final request', reqObj);
        this.SettingService.createPoll(reqObj).subscribe(
            data => {
                // reqObj.choices = [];
                // console.log('success response here');
                // reqObj['createdBy'] = [];
                // let obj = {
                //     "_id": this.loginUser.id,
                //     "firstName": this.loginUser.name.firstName,
                //     "profilePicId": this.loginUser.profileImage,
                //     "lastName": this.loginUser.name.lastName
                // }

                // res.options.forEach(element => {
                //     reqObj.choices.push(element);
                // });
                // reqObj['createdBy'].push(obj)
                this.getPollList(this.pollFilter)
                //this.pollListDate.unshift(reqObj);
                this.ErrorshowService.showRespMesg(data);
            },
            err => {
                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                this.pollLoader = false;
            }
        )
    }


    callbackUpdatePoll(res) {
        this.pollListDate[res.updateIndex] = res;
    }

    setChartHeight() {
        $('.chart-location').css('height', $('.chart-overallstatic').height())
    }

    deletePoll(res) {
        console.log('response', res);
        this.SettingService.pollDelete(res._id).subscribe(
            data => {
                this.pollListDate.splice(res, 1);

            }, err => {
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
            }
        )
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
            "fDte": objValue.time.slice(0, 12).toString(),
            "toDte": objValue.time.slice(13, 25).toString(),
            "classes": Number(objValue.time.slice(27, 29)),
            "appliedDate": objValue.time.slice(0, 12).toString(),
            "notes": "",
            "coachRemark": "",
            "status": "pending"
        }
        if (setindex == 1) {
            this.setValueDialogue.status = "approved";
        }
        if (setindex == 2) {
            this.setValueDialogue.status = "rejected";
        }
        this.absenceReqModel.openExportModel(this.setValueDialogue, '');

    }

    userPendingRequest(objValue): void {
        console.log('obj', objValue);
        var url = '/atheleteDetail/' + objValue._id;
        localStorage.setItem('currentData', JSON.stringify(objValue));
        if (objValue.status == 'available') {
            //  url = '/atheleteDetail/'+obj.id+'/approved';
            url += '/approved';
        } else {
            //url = '/atheleteDetail/'+obj.id+'/unapproved';
            url += '/unapproved';
        }
        this.router.navigate(([url]));
    }



    deactivationRequest(objValue): void {
        console.log(objValue);
        var url = '/atheleteDetail/' + objValue.id + '/deReq';
        this.router.navigate(([url]));

    }
    upComingEvent(objValue: object): void {
        console.log(objValue);
        this.router.navigate((['eventDetail/' + 'E018']))
        //this.router.navigate(['eventDetail/'+objValue.id]);
    }
}
