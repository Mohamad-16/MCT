import { Component, OnInit, ViewChild } from "@angular/core";
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { Location } from '@angular/common';
import * as $ from "jquery";
import * as moment from 'moment';
import { SettingService } from '../services/settingService';
import { ErrorshowService } from '../services/error_show.service';

@Component({
    selector: 'AttendanceView',
    templateUrl: 'attendanceView.html',
    styleUrls: ['attendanceView.scss']
})
export class AttendanceView implements OnInit {
    selectedTabIndx: number = 0;
    rows: any = [];
    selected: any;
    openRightContainer: boolean;
    visibility: string;
    currentPage: number;
    cIndex: string;
    totalCount: number = 0;
    metaJsonfile: any = [];
    columnList: any;
    globalColumnList: any;
    viewValue: number = 0;
    leftIcon: boolean = false;
    rightIcon: boolean = false;
    firstDate: moment.Moment;
    lastDate: moment.Moment;
    rowsNumber: any = 0;
    editLoader: boolean = false;
    initialEvent: any = {
        page: 1
    }
    eventData: any;
    eventStartDate: moment.Moment;
    eventEndDate: moment.Moment;
    athletes: UserAttendance[];
    coaches: UserAttendance[];
    @ViewChild(NgxDatatableModule) datatable;

    constructor(private location: Location,
        private SettingService: SettingService,
        public ErrorshowService: ErrorshowService) {
        this.athletes = []
        this.coaches = []
        this.eventData = JSON.parse(localStorage.getItem('currentEventData'));
        this.eventData.athletes.forEach(athlete => {
            var user = new UserAttendance()
            user.id = athlete._id
            user.name = athlete.firstName + " " + athlete.lastName
            this.athletes.push(user)
        });
        this.eventData.staffs.forEach(coach => {
            var user = new UserAttendance()
            user.id = coach._id
            user.name = coach.firstName + " " + coach.lastName
            this.coaches.push(user)
        });


    }

    ngOnInit() {

        setTimeout(() => {
            $('.mat-list-item').removeClass('open');  // remoce active class
            $('.Calendar_state').addClass('open');// add open class

        }, 1000)


        /*
         This array of string are url of the Json files
         */
        this.metaJsonfile = [
            'assets/data/attendance/attendanceAthlete.json',
            'assets/data/attendance/attendanceCoach.json'
        ]

        this.globalColumnList = [
            {
                label: '#',
                key: 'setindex',
                //width : 30,
                //dynamicClass : 'width60px'
            },
            // {
            //     label: 'ID',
            //     key: 'id',
            //     width: 150,
            //     //dynamicClass : 'width60px'
            // },
            {
                label: 'Name',
                key: 'name',
                // Modified
                width: 450
            },
            {
                key: 'key1'
            },
            {
                key: 'key2'
            },
            {
                key: 'key3'
            },
            {
                key: 'key4'
            },
            {
                key: 'key5'
            },
            {
                key: 'key6'
            },
            {
                key: 'key7'
            }
        ]
        this.eventStartDate = moment(this.eventData.dates[0].from).clone()
        this.eventEndDate = moment(this.eventData.dates[0].to).clone()
        this.eventData.dates.forEach(dateRange => {
            if (moment(dateRange.from).isBefore(this.eventStartDate)) {
                this.eventStartDate = moment(dateRange.from)
            }

            if (moment(dateRange.to).isAfter(this.eventEndDate)) {
                this.eventEndDate = moment(dateRange.to)
            }
        });

        // this.firstDate = this.eventStartDate
        // this.lastDate = this.firstDate.add(7,'days')
        this.onChangeTab();

    }
    /*
      This function get data form Json files
      and set the footer page last number(show) of the in data
     */
    getInitialData(cb) {
        // const req = new XMLHttpRequest();
        // req.open('GET', this.metaJsonfile[this.selectedTabIndx]);
        // req.onload = () => {
        //     cb(JSON.parse(req.response));
        //     /* Edited by Hareesh */
        //     console.log(JSON.parse(req.response))
        //     if (JSON.parse(req.response).length > 10) {
        //         this.rowsNumber = 10;
        //     } else {
        //         this.rowsNumber = JSON.parse(req.response).length;
        //     }
        // };
        // req.send();
        var data: any
        if (this.selectedTabIndx == 0) {
            cb(this.athletes)
            data = this.athletes
        }
        else {
            cb(this.coaches)
            data = this.coaches
        }

        if (data.length > 10) {
            this.rowsNumber = 10;
        } else {
            this.rowsNumber = data.length;
        }
    }
    onChangeTab(): void {
        this.selected = [];
        this.openRightContainer = false;
        this.visibility = 'hidden';
        this.currentPage = 0;
        this.cIndex = '';
        this.viewValue = 0;
        this.getInitialData((data) => {
            console.log('data', data)
            var i = 1;
            this.rows = [];
            for (let obj of data) {
                obj['setindex'] = i;
                this.rows.push(obj);
                i++;
            }
            this.viewData(0);
            this.totalCount = this.rows.length;

        });

        setTimeout(() => {
            $(".datatable-header-inner").css({
                "background-color": "#ffffff"
            });
            $(".datatable-footer-inner").css({
                "background-color": "#ffffff"
            });
        }, 100)

        this.onActivate(this.initialEvent);
    }

    setDynamicClass(prm) {
        return prm;
    }
    onChange(event: any): void {
        this.currentPage = event.offset;
    }
    viewDetail(row): void {
        console.log(row);
    }
    eventBack(res) {
        console.log(res);
        this.location.back();
    }
    onActivate(event) {
        console.log('Activate Event', event);
        console.log(this.rows.length);
        if (event.page == 1 && this.rows.length >= 10) {
            this.rowsNumber = 10;
        } else if (event.page == 1 && this.rows.length < 10) {
            this.rowsNumber = this.rows.length;
        } else if (event.page == 1) {

        }
        else {
            console.log(this.rows.length - ((event.page - 1) * 10))
            if ((this.rows.length - ((event.page - 1) * 10)) >= 10 || (this.rows.length - (event.page * 10)) == 0) {
                this.rowsNumber = 10 * (Number(event.page))
            } else {
                this.rowsNumber = (10 * (Number(event.page) - 1)) + this.rows.length % 10;
            }
        }

    }

    viewData(viewNumber: number): void {
        this.viewValue = this.viewValue + viewNumber;
        if (viewNumber >= 0) {
            this.firstDate = this.eventStartDate.clone().add(this.viewValue, 'days')
        }
        else {
            this.firstDate = this.firstDate.subtract(7, "days")//this.eventStartDate.clone().subtract((this.viewValue % 6) * 7, 'days')
        }
        this.lastDate = this.firstDate.clone().add(6, 'days')

        if (this.viewValue == 0) {
            this.leftIcon = true;
        } else {
            this.leftIcon = false;
        }
        if (this.lastDate.isSameOrBefore(this.eventEndDate)) {
            this.rightIcon = false;
        } else {
            this.rightIcon = true;
        }

        for (let i = 0; i < 7; i++) {
            var dateColumn = this.firstDate.clone()
            this.globalColumnList[2 + i].label = dateColumn.add(i, 'days').format('DD/MM');
        }
        this.columnList = JSON.parse(JSON.stringify(this.globalColumnList));
        this.resetAttendanceDetails()
        this.getAttendanceDetails()
    }
    resetAttendanceDetails() {
        this.athletes.forEach(athlete => {
            athlete.key1 = "Attendance Not Marked"
            athlete.key2 = "Attendance Not Marked"
            athlete.key3 = "Attendance Not Marked"
            athlete.key4 = "Attendance Not Marked"
            athlete.key5 = "Attendance Not Marked"
            athlete.key6 = "Attendance Not Marked"
            athlete.key7 = "Attendance Not Marked"
        });
        this.coaches.forEach(coach => {
            coach.key1 = "Attendance Not Marked"
            coach.key2 = "Attendance Not Marked"
            coach.key3 = "Attendance Not Marked"
            coach.key4 = "Attendance Not Marked"
            coach.key5 = "Attendance Not Marked"
            coach.key6 = "Attendance Not Marked"
            coach.key7 = "Attendance Not Marked"
        });
    }
    getAttendanceDetails() {

        var attendanceListRequestObject = {
            "pagination": {
                "page": 0,
                "limit": 0
            },
            "filters": {
                "type": "BOTH",
                "valueFilters": [
                    {
                        "key": "event._id",
                        "value": this.eventData._id
                    },
                    {
                        "key": "user.scopes",
                        "value": this.selectedTabIndx == 0 ? "ATHLET" : "COACH"
                    }
                ],
                "rangeFilter": [
                    {
                        "key": "date",
                        "value": {
                            "from": this.firstDate.format("YYYY-MM-DD"),
                            "to": this.lastDate.format("YYYY-MM-DD")
                        }
                    }
                ]
            }
        }
        this.editLoader = true;
        this.SettingService.getAttendanceList(attendanceListRequestObject).subscribe(
            data => {
                this.processAttendanceData(data.result.data)
            }, err => {
                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            }
        )
    }

    processAttendanceData(attendanceData: any) {
        attendanceData.forEach(data => {
            var userID = data.user[0]._id

            var user: UserAttendance
            if (this.selectedTabIndx == 0) {
                user = this.athletes.find(athlete => athlete.id == userID)
            }
            else {
                user = this.coaches.find(coach => coach.id == userID)
            }

            if (!user) {
                console.log("No User Found")
            }
            else {
                var attendanceDate = moment(data.date)
                var difference = attendanceDate.diff(this.firstDate, 'days')
                var status = data.isPresent ? "Present" : "Absent"
                if (difference == 0) {
                    user.key1 = status
                }
                else if (difference == 1) {
                    user.key2 = status
                }
                else if (difference == 2) {
                    user.key3 = status
                }
                else if (difference == 3) {
                    user.key4 = status
                }
                else if (difference == 4) {
                    user.key5 = status
                }
                else if (difference == 5) {
                    user.key6 = status
                }
                else if (difference == 6) {
                    user.key7 = status
                }
            }
        });
        this.editLoader = false;
    }
}

class UserAttendance {
    id: string
    name: string
    key1: string = ""
    key2: string = ""
    key3: string = ""
    key4: string = ""
    key5: string = ""
    key6: string = ""
    key7: string = ""
}