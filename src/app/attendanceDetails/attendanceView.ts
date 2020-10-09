import { Component, OnInit, ViewChild } from "@angular/core";
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { Location } from '@angular/common';
import * as $ from "jquery";
import * as moment from 'moment';
import { SettingService } from '../services/settingService';
import { ErrorshowService } from '../services/error_show.service';
import { CalenderService } from '../services/calenderService';
import { Router, ActivatedRoute } from '@angular/router';
import * as _ from 'underscore'
import { element } from "protractor";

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
    casualAthletes: UserAttendance[];
    athletes: UserAttendance[];
    coaches: UserAttendance[];
    currentUsers: UserAttendance[];
    columns: any[];
    header: string;
    @ViewChild(NgxDatatableModule) datatable;
    bookingDate: any;
    rangeEnd: Date;
    rangeStart: Date;
    currentRowLimit = 50;
    @ViewChild('myTable') myTable;
    eventID: any;
    eventDate: any;
    historyDataAthlete: any;
    athleteHistory: any = [];
    fullFormatColumnDates: any = [];
    historyDataCoach: any;
    staffHistory: any = [];
    attendanceTotalCount: any = 0;
    absentReqTotalCount: any = 0;

    constructor(private location: Location,
        private SettingService: SettingService,
        public ErrorshowService: ErrorshowService,
        private CalenderService: CalenderService,
        private route: ActivatedRoute) {
    }

    casualAthletesColumnList = [
        {
            label: '#',
            key: 'setindex',
            width: 50
        },
        {
            label: 'Name',
            key: 'name',
            width: 450
        },
        {
            label: 'Attendance',
            key: 'key1'
        }
    ]

    socialEventColumnList = [
        {
            label: '#',
            key: 'setindex',
            width: 50
        },
        {
            label: 'Name',
            key: 'name',
            width: 450
        },
        {
            label: 'Response',
            key: 'key1'
        }
    ]

    fullColumnList = [
        {
            label: '#',
            key: 'setindex',
            width: 50
        },
        {
            label: 'Name',
            key: 'name',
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

    async ngOnInit() {

        setTimeout(() => {
            $('.mat-list-item').removeClass('open');  // remoce active class
            $('.Calendar_state').addClass('open');// add open class

        }, 1000)

        this.athletes = []
        this.coaches = []
        this.route.params.subscribe(params => {
            this.eventID = params.eventId
        });
        this.route.queryParams.subscribe(params => {
            this.eventDate = params.date ? params.date : moment().startOf('day')
        });

        while (!this.eventData) {
            this.eventData = await this.getEventDetails(this.eventID)
        }
        //console.log("Event Details Done")

        this.globalColumnList = this.fullColumnList
        if (this.eventData.cancelledActiveDates) {
            this.eventData.cancelledDays = this.eventData.cancelledActiveDates.map((data) => { return moment(data).format("DD-MM-YYYY") })
        }
        else {
            this.eventData.cancelledDays = []
        }
        this.eventData.activeDays = this.eventData.activeDates.map((data) => { return moment(data).format("DD-MM-YYYY") })
            .sort((date1, date2) => { return moment(date1, 'DD-MM-YYYY').unix() - moment(date2, 'DD-MM-YYYY').unix() })
        //console.log("Active Dates Sorted ", this.eventData.activeDays)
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
        //console.log("***", this.athletes);

        this.eventStartDate = moment(this.eventData.dates[0].from.slice(0, 19), 'YYYY-MM-DDTHH:mm:ss')
        this.eventEndDate = moment(this.eventData.dates[0].to.slice(0, 19), 'YYYY-MM-DDTHH:mm:ss')
        this.eventData.dates.forEach(dateRange => {
            if (moment(dateRange.from.slice(0, 19), 'YYYY-MM-DDTHH:mm:ss').isBefore(this.eventStartDate)) {
                this.eventStartDate = moment(dateRange.from.slice(0, 19), 'YYYY-MM-DDTHH:mm:ss')
            }

            if (moment(dateRange.to.slice(0, 19), 'YYYY-MM-DDTHH:mm:ss').isAfter(this.eventEndDate)) {
                this.eventEndDate = moment(dateRange.to.slice(0, 19), 'YYYY-MM-DDTHH:mm:ss')
            }
        });
        var oneMonthBefore = new Date(this.eventData.dates[0].from)
        oneMonthBefore.setMonth(oneMonthBefore.getMonth() - 1);
        this.rangeStart = oneMonthBefore
        this.rangeEnd = new Date(this.eventData.dates[0].to)

        this.athleteHistory = await this.getUserEventHistory()

        // this.athleteHistory = []
        this.athleteHistory.forEach(athlete => {
            var userId = athlete.userId
            var user = new UserAttendance()
            user.id = athlete.userId
            user.name = athlete.firstName + " " + athlete.lastName;
            //console.log("event athletes", this.eventData.athletes);

            if (!this.eventData.athletes.find(obj => obj._id == userId)) {
                this.athletes.push(user)
            }


        });
        this.staffHistory.forEach(athlete => {
            var userId = athlete.userId
            var user = new UserAttendance()
            user.id = athlete.userId
            user.name = athlete.firstName + " " + athlete.lastName;
            if (!this.eventData.staffs.find(element => element._id == userId)) {
                this.coaches.push(user)
            }
        });
        this.onChangeTab();

    }

    getEventDetails(id: number) {
        this.editLoader = true
        var eventDetailReqObj = {
            "filters": {
                "type": "VALUE",
                "valueFilters": [
                    {
                        "key": "_id",
                        "value": id
                    }
                ]
            }
        };

        return new Promise((resolve, reject) => {
            try {
                this.CalenderService.getCalenderList(eventDetailReqObj).subscribe(
                    data => {
                        if (data && data.result.length > 0) {
                            this.editLoader = false;
                            //console.log("Event Detail API Hit Success")
                            resolve(data.result[0])
                        }
                        else {
                            this.editLoader = false;
                            reject(null)
                        }
                    },
                    error => {
                        this.editLoader = false;
                        reject(null)
                    },
                    () => {
                        this.editLoader = false;
                        reject(null)
                    }
                );
            }
            catch (e) {
                this.editLoader = false;
                reject(null)
            }
        });
    }
    /*
      This function get data form Json files
      and set the footer page last number(show) of the in data
     */
    async getInitialData(cb) {
        var data: any
        if (this.selectedTabIndx == 0) {
            cb(this.athletes)
            data = this.athletes
        }
        else if (this.selectedTabIndx == 1) {
            cb(this.coaches)
            data = this.coaches
        }
        else {
            this.bookingDate = moment(+this.eventDate).toDate()
            cb(await this.getBookingsForDate())
            data = this.casualAthletes
        }

        if (data.length > 10) {
            this.rowsNumber = 10;
        } else {
            this.rowsNumber = data.length;
        }
    }

    onRowLimitChange(value) {
        this.currentRowLimit = +value
        this.myTable.limit = this.currentRowLimit
        this.myTable.recalculate();

        this.onActivate(this.initialEvent);
        this.myTable.limit = this.currentRowLimit
        this.myTable.recalculate();
        this.myTable.offset = 0;
        //this.getInitialData(this.filterQuery);
    }

    getBookingsForDate() {
        var request = {
            "filters": {
                "type": "VALUE",
                "valueFilters": [
                    {
                        "key": "event._id",
                        "value": this.eventData._id
                    },
                    {
                        "key": "bookingDate",
                        "value": moment(this.bookingDate).format("YYYY-MM-DD")
                    },
                    {
                        "key": "isApproved",
                        "value": true
                    }
                ],
                "rangeFilter": [

                ]
            },
            "sort": [
                "+createdAt"
            ],
            "pagination": {
                "page": 0,
                "limit": 0
            }
        }

        return new Promise((resolve, reject) => {
            try {
                this.editLoader = true
                this.SettingService.getCasualClassBookingList(request).subscribe(
                    data => {
                        //console.log("getCasualClassBookingList", data.result.data);

                        this.casualAthletes = []
                        var i = 1;
                        data.result.data.forEach(bookingData => {
                            let athlete = bookingData.userId[0]
                            var user = new UserAttendance()
                            user['setindex'] = i
                            user.id = athlete._id
                            user.name = athlete.firstName + " " + athlete.lastName
                            user.key1 = bookingData.isPresent != null ? (bookingData.isPresent ? "Present" : (bookingData.isAttending ? "Absent (Absense Request Not Raised)" : "Absent (Absense Request Raised) | Reason : " + bookingData.absentReason)) :
                                (moment(bookingData.bookingDate).isBefore(moment()) ? (bookingData.isAttending ? "Attendance Not Marked" : "Didn't Attend | Reason : " + bookingData.absentReason) : (bookingData.isAttending ? "Attendance Not Marked" : "Not Attending (Absense Request Raised) | Reason : " + bookingData.absentReason))
                            this.casualAthletes.push(user)
                        });
                        this.rows = this.casualAthletes
                        resolve(this.casualAthletes);
                        this.editLoader = false;
                    },
                    err => {
                        let showerror = JSON.parse(err._body);
                        this.ErrorshowService.Showerror(showerror);
                        this.editLoader = false;
                    }
                )
            }
            catch (e) {
                //console.log("Absence Request Error : " + e);
            }
        });
    }

    onChangeTab(): void {
        this.selected = [];
        this.openRightContainer = false;
        this.visibility = 'hidden';
        this.currentPage = 0;
        this.cIndex = '';
        this.viewValue = 0;
        this.getInitialData((data) => {
            //console.log('data', data)
            var i = 1;
            this.rows = [];
            for (let obj of data) {
                obj['setindex'] = i;
                this.rows.push(obj);
                i++;
            }
            if (this.selectedTabIndx == 2) {
                this.globalColumnList = this.casualAthletesColumnList
                this.viewData(0);
            }
            else {
                this.globalColumnList = this.fullColumnList
                // if (moment().isBetween(this.eventStartDate, this.eventEndDate)) {
                //     this.goToToday()
                // }
                // else {
                this.viewData(0);
                // }
            }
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

    goToToday() {
        // var difference = moment(+this.eventDate).diff(this.eventStartDate, 'days')
        // if (this.viewValue != Math.trunc((difference / 7) * 7) || difference == 0) {
        //     this.viewValue = 0;
        //     this.viewData(Math.trunc(difference / 7) * 7)
        // }
    }

    setDynamicClass(prm) {
        return prm;
    }
    onChange(event: any): void {
        this.currentPage = event.offset;
    }
    viewDetail(row): void {
        //console.log(row);
    }
    eventBack(res) {
        //console.log(res);
        this.location.back();
    }
    onActivate(event) {
        //console.log('Activate Event', event);
        //console.log(this.rows.length);
        if (event.page == 1 && this.rows.length >= this.currentRowLimit) {
            this.rowsNumber = this.currentRowLimit;
        } else if (event.page == 1 && this.rows.length < this.currentRowLimit) {
            this.rowsNumber = this.rows.length;
        } else if (event.page == 1) {

        }
        else {
            //console.log(this.rows.length - ((event.page - 1) * this.currentRowLimit))
            if ((this.rows.length - ((event.page - 1) * this.currentRowLimit)) >= this.currentRowLimit || (this.rows.length - (event.page * this.currentRowLimit)) == 0) {
                this.rowsNumber = this.currentRowLimit * (Number(event.page))
            } else {
                this.rowsNumber = (this.currentRowLimit * (Number(event.page) - 1)) + this.rows.length % this.currentRowLimit;
            }
        }

    }

    getFirstDateForViewValue(viewValue: number) {
        if (viewValue < this.eventData.activeDays.length) {
            return moment(this.eventData.activeDays[viewValue], 'DD-MM-YYYY')
        }
    }

    getLastDateForViewValue(viewValue: number) {
        if ((viewValue + 6) < this.eventData.activeDays.length) {
            return moment(this.eventData.activeDays[viewValue + 6], 'DD-MM-YYYY')
        }
        else {
            return moment(this.eventData.activeDays[this.eventData.activeDays.length - 1], 'DD-MM-YYYY')
        }
    }

    async viewData(viewNumber: number): Promise<void> {
        this.viewValue = this.viewValue + viewNumber;

        if (this.selectedTabIndx != 2) {
            if (viewNumber >= 0) {
                this.firstDate = this.getFirstDateForViewValue(this.viewValue)//moment(this.eventStartDate).add(this.viewValue, 'days')
            }
            else {
                this.firstDate = this.getFirstDateForViewValue(this.viewValue)//this.firstDate.subtract(7, "days")
            }
            this.lastDate = this.getLastDateForViewValue(this.viewValue)//moment(this.firstDate).add(6, 'days')

            if (this.viewValue == 0) {
                this.leftIcon = true;
            } else {
                this.leftIcon = false;
            }
            if (this.lastDate.isSameOrAfter(this.eventEndDate) || this.lastDate.format('DD-MM-YYYY') === this.eventData.activeDays[this.eventData.activeDays.length - 1]) {
                this.rightIcon = true;
            } else {
                this.rightIcon = false;
            }

            // For Export
            //======
            if (this.eventData.type[0].name != "Social Event") {
                this.header = this.eventData.tittle + " - Attendance Report of " + (this.selectedTabIndx == 0 ? "Athletes" : "Coaches") + "\n"
                    + this.firstDate.format('DD MMM YYYY') + " - " + this.lastDate.format('DD MMM YYYY')
            }
            else {
                this.header = this.eventData.tittle + " - RSVP Report of " + (this.selectedTabIndx == 0 ? "Athletes" : "Coaches") + "\n"
                    + this.firstDate.format('DD MMM YYYY') + " - " + this.lastDate.format('DD MMM YYYY')
            }
            this.columns = []
            this.columns.push({ header: 'Name', dataKey: 'name' })
            //=======
            // this.globalColumnList = [
            //     {
            //         label: '#',
            //         key: 'setindex',
            //         width: 50
            //     },
            //     {
            //         label: 'Name',
            //         key: 'name',
            //         width: 450
            //     }
            // ]
            // let diff = this.lastDate.diff(this.firstDate, 'days') + 1
            // for (let i = 1; i <= diff; i++) {
            //     this.globalColumnList.push({
            //         key: `key${i}`
            //     })
            // }
            let columnDates = []
            for (let i = 0; i < this.globalColumnList.length - 2; i++) {
                var dateColumn = this.firstDate.clone()
                var columnDate = dateColumn.clone()
                while (!columnDate.isAfter(this.eventEndDate) &&
                    (columnDates.includes(columnDate.format("DD-MM-YYYY")) ||
                        !this.eventData.activeDays.includes(columnDate.format("DD-MM-YYYY")))) {
                    //console.log("On Loop")
                    columnDate = dateColumn.add(1, 'days')
                }
                columnDates.push(columnDate.format('DD-MM-YYYY'))
                if (!_.isEmpty(columnDate)) {
                    this.globalColumnList[2 + i].label = columnDate.format('DD/MM (ddd)');
                    // For Export
                    //=======
                    if (this.eventData.activeDays && this.eventData.activeDays.includes(columnDate.format("DD-MM-YYYY"))) {
                        this.columns.push({ header: columnDate.format('DD MMM (ddd)'), dataKey: 'key' + (i + 1) })
                    }
                    //=======
                }
            }

            this.columnList = JSON.parse(JSON.stringify(this.globalColumnList));
            this.fullFormatColumnDates = []
            this.columnList = this.columnList.filter((column) => {
                if (column.key != 'setindex' && column.key != 'name') {
                    var columnDate = moment(column.label, 'DD/MM (ddd)').format("DD-MM-YYYY")
                    this.fullFormatColumnDates.push(columnDate)
                    if (this.eventData.activeDays && !this.eventData.activeDays.includes(columnDate)) {
                        return false
                    }
                    return true
                }
                return true
            })
            this.resetAttendanceDetails()
            let temp = await this.resetAttendanceNotMarked()
            console.log("temp", temp);

            this.configureActiveDates()

            if (this.eventData.type[0].name != "Social Event") {
                this.getAttendanceDetails()
            }
            else {
                this.processRSVPData()
            }
        }
        else if (this.selectedTabIndx == 2) {
            this.columnList = JSON.parse(JSON.stringify(this.globalColumnList));
        }

    }

    resetAttendanceDetails() {

        this.athletes.forEach(athlete => {
            // var user: any = {};

            // user = this.athleteHistory.find(obj => (obj.userId == athlete.id))

            // if (user && user.createdAt[0]) {
            //     var userAddedAt = moment(user.createdAt[0]).format("DD/MM/YYYY")
            // }
            // if (user && user.removedAt) {
            //     var userRemovedAt = moment(user.removedAt).format("DD/MM/YYYY")
            // }
            // //console.log(athlete.name, userAddedAt, userRemovedAt)
            for (let i = 1; i <= this.columnList.length - 2; i++) {
                // IMPORTANT : this.columnList[0] is for serial number and this.columnList[1] is for user name so skip both of them
                var date = moment(this.columnList[i + 1].label, 'DD/MM (ddd)');
                // var fullFormatColumnDate = moment(this.fullFormatColumnDates[i - 1], 'DD/MM/YYYY')
                // if (user && userRemovedAt) {
                //     var canShowAttendance = fullFormatColumnDate.isSameOrAfter(moment(userAddedAt, 'DD/MM/YYYY')) && fullFormatColumnDate.isBefore(moment(userRemovedAt, 'DD/MM/YYYY'))

                // }
                // else if (user) {
                //     var canShowAttendance = fullFormatColumnDate.isSameOrAfter(moment(userAddedAt, 'DD/MM/YYYY'))

                // }
                // else {
                //     var canShowAttendance = true
                // }
                // athlete["key" + i] = this.eventData.type[0].name == "Social Event" ? "" : (this.eventData.type[0].name == "Competitions" ? "Present" : (date.isSameOrBefore(moment().startOf('day')) && canShowAttendance ? "Attendance Not Marked" : ""))
                athlete["key" + i] = this.eventData.type[0].name == "Social Event" ? "" : (this.eventData.type[0].name == "Competitions" ? "Present" : "")
            }

            // athlete["key" + i] = this.eventData.type[0].name == "Social Event" ? "" : (this.eventData.type[0].name == "Competitions" ? "Present" : (date.isSameOrBefore(moment().startOf('day')) ? "Attendance Not Marked" : ""))

        });
        this.coaches.forEach(coach => {
            // var user: any = {};
            // user = this.staffHistory.find(history => (history.userId == coach.id))

            // if (user) {
            //     var userAddedAt = moment(user.createdAt[0]).format("DD/MM/YYYY")

            // }

            // if (user && user.removedAt) {
            //     var userRemovedAt = moment(user.removedAt).format("DD/MM/YYYY")
            // }
            for (let i = 1; i <= this.columnList.length - 2; i++) {
                // IMPORTANT : this.columnList[0] is for serial number and this.columnList[1] is for user name so skip both of them

                var date = moment(this.columnList[i + 1].label, 'DD/MM (ddd)')

                // var fullFormatColumnDate = moment(this.fullFormatColumnDates[i - 1], 'DD/MM/YYYY')
                // if (user && userRemovedAt) {
                //     var canShowAttendance = fullFormatColumnDate.isSameOrAfter(moment(userAddedAt, 'DD/MM/YYYY')) && fullFormatColumnDate.isBefore(moment(userRemovedAt, 'DD/MM/YYYY'))

                // }
                // else if (user) {
                //     var canShowAttendance = fullFormatColumnDate.isSameOrAfter(moment(userAddedAt, 'DD/MM/YYYY'))

                // }
                // else {
                //     var canShowAttendance = true
                // }
                coach["key" + i] = this.eventData.type[0].name == "Social Event" ? "" : (this.eventData.type[0].name == "Competitions" ? "Present" : "")
                // coach["key" + i] = this.eventData.type[0].name == "Social Event" ? "" : (this.eventData.type[0].name == "Competitions" ? "Present" : (date.isSameOrBefore(moment().startOf('day')) && canShowAttendance ? "Attendance Not Marked" : ""))
            }
        });

    }

    async getAttendanceDetails() {

        this.editLoader = true;
        this.absentReqTotalCount = 0;
        this.attendanceTotalCount = 0;
        await this.getAttendanceList()
        await this.getAbsenceRequestList()
        if (this.selectedTabIndx == 0) {
            this.currentUsers = this.athletes
        }
        else {
            this.currentUsers = this.coaches
        }
        this.editLoader = false;
    }

    configureActiveDates() {

        var users: UserAttendance[]
        for (let i = 0; i < this.columnList.length - 2; i++) {
            // IMPORTANT : this.columnList[0] is for serial number and this.columnList[1] is for user name so skip both of them
            var date = moment(this.columnList[i + 2].label, 'DD/MM (ddd)').format("DD-MM-YYYY")
            if (this.eventData.activeDays && this.eventData.cancelledDays && (!this.eventData.activeDays.includes(date) || this.eventData.cancelledDays.includes(date))) {

                if (this.selectedTabIndx == 0) {
                    users = this.athletes
                }
                else {
                    users = this.coaches
                }
                var key = "key" + (i + 1)
                //console.log(key)
                users.forEach(user => {
                    user[key] = "Not Active"
                });
            }
        }

    }

    getAbsenceRequestList() {
        var absentRequestListRequest = {
            "pagination": {
                "page": 0,
                "limit": 200
            },
            "filters": {
                "type": "BOTH",
                "valueFilters": [
                    {
                        "key": "details.approvalDetails.event._id",
                        "value": this.eventData._id
                    },
                    {
                        "key": "details.approvalDetails.isApproved",
                        "value": true
                    }
                ],
                "rangeFilter": [
                    {
                        // "key": "date",
                        "key": "details.approvalDetails.date",
                        "value": {
                            "from": this.firstDate.format("YYYY-MM-DD"),
                            "to": this.lastDate.format("YYYY-MM-DD")
                        }
                    }
                ]
            }
        }
        var ApiToHit = [
            'getAthletAbsentList',
            'getCoachAbsentList',
        ]
        if (this.absentReqTotalCount && this.absentReqTotalCount > absentRequestListRequest.pagination.limit) {
            absentRequestListRequest.pagination.limit = this.absentReqTotalCount
        }
        return new Promise((resolve, reject) => {
            try {
                this.SettingService[ApiToHit[this.selectedTabIndx]](absentRequestListRequest).subscribe(
                    data => {
                        if (data.result.data.length != 0) {
                            console.log("Attendance", data.result.pageInfo[0].count);
                            this.absentReqTotalCount = data.result.pageInfo[0].count;
                            if (this.attendanceTotalCount > absentRequestListRequest.pagination.limit) {
                                this.getAbsenceRequestList()
                            }
                        }
                        this.processAbsenceRequestData(data.result.data)

                        resolve()
                    }, err => {
                        this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                        reject()
                    }
                )
            }
            catch (e) {
                //console.log("Attendance List Error " + e);
            }
        });
    }

    processAbsenceRequestData(absenceRequestData: any) {
        absenceRequestData.forEach(absenceRequest => {
            var fromDate = moment(absenceRequest.from)
            var toDate = moment(absenceRequest.to)

            if (!fromDate.isAfter(this.lastDate) && !toDate.isBefore(this.firstDate)) {
                var approvalDetails = []

                absenceRequest.details.forEach(detail => {
                    detail.approvalDetails.forEach(approvalDetail => {
                        if (approvalDetail.event[0]._id == this.eventData._id) {
                            approvalDetails.push(approvalDetail)
                        }
                    });
                });

                var totalCount = approvalDetails.length
                var approvedCount = 0
                var rejectedOrPendingCount = 0
                approvalDetails.forEach(approvalDetail => {
                    if (approvalDetail.isApproved) {
                        approvedCount++
                    }
                    else {
                        rejectedOrPendingCount++
                    }
                });

                var status = (approvedCount == totalCount) ? "Absent (Approved)" : ((rejectedOrPendingCount == totalCount) ? "Absent (Unapproved)" : "Absent (Partially Approved)")

                var user: UserAttendance
                if (this.selectedTabIndx == 0) {
                    user = this.athletes.find(athlete => athlete.id == absenceRequest.athlete[0]._id)
                }
                else {
                    user = this.coaches.find(coach => coach.id == absenceRequest.coach[0]._id)
                }

                if (!user) {
                    //console.log("No User Found")
                }
                else {
                    for (var date = fromDate; date.isSameOrBefore(toDate); date.add(1, 'days')) {
                        if (approvalDetails.map(detail => { return detail.date }).includes(date.format("YYYY-MM-DDT00:00:00.000") + "Z")) {
                            let firstDateIndex = this.eventData.activeDays.indexOf(this.firstDate.format('DD-MM-YYYY'))
                            let dateIndex = this.eventData.activeDays.indexOf(date.format('DD-MM-YYYY'))

                            if (dateIndex != -1) {
                                var difference = dateIndex - firstDateIndex// date.diff(this.firstDate, 'days')
                                user["key" + (difference + 1)] = user["key" + (difference + 1)] == "Present" ? (this.eventData.type[0].name == "Competitions" ? "Absent (Approved)" : user["key" + (difference + 1)]) : status
                            }
                        }
                    }
                }
            }
        });
    }

    getAttendanceList() {
        var attendanceListRequestObject = {
            "pagination": {
                "page": 0,
                "limit": 200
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
        if (this.attendanceTotalCount && this.attendanceTotalCount > attendanceListRequestObject.pagination.limit) {
            attendanceListRequestObject.pagination.limit = this.attendanceTotalCount;
        }
        return new Promise((resolve, reject) => {
            try {
                this.SettingService.getAttendanceList(attendanceListRequestObject).subscribe(
                    data => {
                        if (data.result.data.length != 0) {
                            console.log("Attendance", data.result.pageInfo[0].count);
                            this.attendanceTotalCount = data.result.pageInfo[0].count;
                            if (this.attendanceTotalCount > attendanceListRequestObject.pagination.limit) {
                                this.getAttendanceList()
                            }
                        }

                        this.processAttendanceData(data.result.data)
                        resolve()
                    }, err => {
                        this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                        reject()
                    }
                )
            }
            catch (e) {
                //console.log("Attendance List Error " + e);
            }
        });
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
                //console.log("No User Found")
            }
            else {
                var attendanceDate = moment(data.date)
                let firstDateIndex = this.eventData.activeDays.indexOf(this.firstDate.format('DD-MM-YYYY'))
                let attendanceDateIndex = this.eventData.activeDays.indexOf(attendanceDate.format('DD-MM-YYYY'))
                if (attendanceDateIndex != -1) {
                    var difference = attendanceDateIndex - firstDateIndex//attendanceDate.diff(this.firstDate, 'days')
                    var status = data.isPresent ? "Present" : "Absent (Unapproved)"
                    user["key" + (difference + 1)] = status
                }
            }
        });
    }

    getRSVPFor(eventID: string, userID?: string): Promise<any> {
        return new Promise((resolve, reject) => {
            try {
                this.CalenderService.getRSVPData(eventID, userID).subscribe(
                    data => {
                        if (data.result)
                            resolve(data.result)
                        else
                            resolve([])
                    },
                    err => {
                        //console.log("RSVP Data Error " + err);
                        resolve([])
                    }
                )
            }
            catch (e) {
                //console.log("RSVP Data Error " + e);
                resolve([])
            }
        });
    }

    async processRSVPData() {
        let rsvpDataForEvent = await this.getRSVPFor(this.eventID)
        rsvpDataForEvent.forEach(data => {
            var userID = data.user

            var user: UserAttendance
            if (this.selectedTabIndx == 0) {
                user = this.athletes.find(athlete => athlete.id == userID)
            }
            else {
                user = this.coaches.find(coach => coach.id == userID)
            }

            if (!user) {
                //console.log("No User Found")
            }
            else if (data.rsvp) {
                data.rsvp.forEach(rsvp => {
                    var rsvpDate = moment(rsvp.date)
                    let firstDateIndex = this.eventData.activeDays.indexOf(this.firstDate.format('DD-MM-YYYY'))
                    let rsvpDateIndex = this.eventData.activeDays.indexOf(rsvpDate.format('DD-MM-YYYY'))
                    if (rsvpDateIndex != -1) {
                        var difference = rsvpDateIndex - firstDateIndex//rsvpDate.diff(this.firstDate, 'days')
                        var status = rsvp.rsvp == 'accepted' ? "Yes" : (rsvp.rsvp == 'rejected' ? "No" : "Maybe")
                        user["key" + (difference + 1)] = status
                    }
                });

            }
        });
        if (this.selectedTabIndx == 0) {
            this.currentUsers = this.athletes
        }
        else {
            this.currentUsers = this.coaches
        }
    }
    getUserEventHistory() {
        var showLoader = true;
        if (showLoader) {
            this.editLoader = true;
        }

        let reqObj = {
            "sort": [
                "+firstName"
            ],
            "pagination": {
                "page": 0,
                "limit": 500,
                "index": 0
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": [
                    {
                        "key": "mainType",
                        "value": "CALENDER"
                    },
                    {
                        "key": "event._id",
                        "value": this.eventData._id
                    }
                    // {
                    //     "key": "subType",
                    //     "value": "USER_ADD"
                    // }
                ]
            }
        };
        var subType = ["USER_ADD", "USER_REMOVE"]
        for (var i = 0; i < subType.length; i++) {
            var obj = { key: "subType", value: subType[i] }
            reqObj.filters.valueFilters.push(obj)
        }
        // reqObj.filters.valueFilters.push
        return new Promise((resolve, reject) => {
            try {
                this.SettingService.getHistoryList(reqObj).subscribe(res => {
                    if (res && res.result && res.result.data && res.result.data[0]) {
                        this.editLoader = false
                        // console.log("history response == >", res.result.data);
                        // this.historyDataAthlete = res.result.data.filter((item) => (item.miscellaneous.scope == "ATHLET" || item.user[0].scopes.includes("ATHLET")))
                        // ***********
                        this.historyDataAthlete = res.result.data.filter((item) => {
                            if (item.miscellaneous.scope == "ATHLET") {
                                return true
                            } else if (Object.keys(item.miscellaneous).length == 0 && item.user[0].scopes.includes("ATHLET")) {
                                return true
                            }
                        })
                        let newObj;
                        newObj = this.historyDataAthlete.reduce((acc, item) => {

                            if (!acc[item.user[0]._id]) {
                                acc[item.user[0]._id] = {
                                    mainType: item.mainType,
                                    userId: item.user[0]._id,
                                    subType: [],
                                    firstName: item.user[0].firstName,
                                    lastName: item.user[0].lastName,
                                    userScopeAtEvent: [],
                                    createdAt: []
                                };
                            }
                            acc[item.user[0]._id].scopes = item.user[0].scopes;
                            acc[item.user[0]._id].createdAt.push(item.createdAt ? item.createdAt : item.updatedAt);
                            acc[item.user[0]._id].subType.push(item.subType);
                            acc[item.user[0]._id]['userScopeAtEvent'].push(item.miscellaneous.scope);
                            return acc;

                        }, {});
                        for (const key in newObj) {
                            this.athleteHistory.push(newObj[key]);
                        }
                        console.log("merged athleteHistory", this.athleteHistory);

                        // this.historyDataCoach = res.result.data.filter((item) => (item.miscellaneous.scope == "COACH" || item.user[0].scopes.includes("ATHLET")))
                        // ***********
                        this.historyDataCoach = res.result.data.filter((item) => {
                            if (item.miscellaneous.scope == "COACH") {
                                return true
                            } else if (!item.miscellaneous.scope && item.user[0].scopes.includes("COACH")) {
                                return true
                            }
                        });
                        let staffObj;
                        staffObj = this.historyDataCoach.reduce((acc, item) => {

                            if (!acc[item.user[0]._id]) {
                                acc[item.user[0]._id] = {
                                    mainType: item.mainType,
                                    userId: item.user[0]._id,
                                    subType: [],
                                    firstName: item.user[0].firstName,
                                    lastName: item.user[0].lastName,
                                    userScopeAtEvent: [],
                                    createdAt: []
                                };
                            }
                            acc[item.user[0]._id].scopes = item.user[0].scopes;
                            acc[item.user[0]._id].createdAt.push(item.createdAt);
                            acc[item.user[0]._id].subType.push(item.subType);
                            acc[item.user[0]._id]['userScopeAtEvent'].push(item.miscellaneous.scope);
                            return acc;
                        }, {});
                        for (const key in staffObj) {
                            this.staffHistory.push(staffObj[key]);
                        }
                        console.log("staff history", this.staffHistory);

                        this.athleteHistory.filter((obj) => {
                            if (obj.subType[obj.subType.length - 1] == "USER_REMOVE") {
                                obj.removedAt = obj.createdAt[obj.createdAt.length - 1]
                                // //console.log("removerAt", obj.removedAt);
                            }

                        })
                        this.staffHistory.filter((obj) => {
                            if (obj.subType[obj.subType.length - 1] == "USER_REMOVE") {
                                obj.removedAt = obj.createdAt[obj.createdAt.length - 1]
                                // //console.log("removerAt", obj.removedAt);
                            }

                        })

                        resolve(this.athleteHistory)
                        // ***********
                    }
                }, error => {
                    this.editLoader = false;
                    reject(null)
                },
                    () => {
                        this.editLoader = false;
                        reject(null)
                    }
                );
            }
            catch (e) {
                this.editLoader = false;
                reject(null)
            }
        });

    }
    resetAttendanceNotMarked() {
        return new Promise((resolve, reject) => {
            try {

                if (this.athletes.length != 0) {
                    for (let athlete of this.athletes) {
                        var user: any = {};
                        user = this.athleteHistory.find(obj => (obj.userId == athlete.id))

                        if (user) {
                            // if useradd = ["USER_ADD","USER_ADD","USER_REMOVE"]

                            if (user.subType[0] == "USER_ADD" && user.subType[1] == "USER_ADD") {
                                user.createdAt.splice(1, 1);
                                user.subType.splice(1, 1);
                            }
                            // 
                            if (user.subType[0] === "USER_REMOVE") {
                                console.log("Athlete", user.firstName, user.lastName, user.createdAt, user.subType);
                                user.createdAt.unshift(moment.utc(moment(this.eventStartDate)).format())
                                user.subType.unshift("USER_ADD")
                                console.log("Athlete", user.firstName, user.lastName, user.createdAt, user.subType);

                            }

                            for (let i = 1; i <= this.columnList.length - 2; i++) {
                                var date = moment(this.columnList[i + 1].label, 'DD/MM (ddd)');
                                var fullFormatColumnDate = moment(this.fullFormatColumnDates[i - 1], 'DD/MM/YYYY')

                                for (j = 0; j < user.createdAt.length;) {
                                    if (user.subType[user.subType.length - 1] == "USER_ADD") {
                                        var lastCreatedAt = moment(user.createdAt[user.createdAt.length - 1]).format("DD/MM/YYYY")

                                        if (fullFormatColumnDate.isSameOrAfter(moment(lastCreatedAt, 'DD/MM/YYYY')) && fullFormatColumnDate.isSameOrBefore(moment(new Date(), 'DD/MM/YYYY'))) {
                                            athlete["key" + i] = "Attendance Not Marked"
                                        }

                                    }
                                    var createdAtfirst = moment(user.createdAt[j]).format("DD/MM/YYYY")
                                    var createdAtnxt = moment(user.createdAt[j + 1]).format("DD/MM/YYYY")
                                    // if (user.lastName == "Beta") {
                                    //     console.log(j, fullFormatColumnDate, createdAtfirst, createdAtnxt);

                                    // }
                                    if (user.subType[0] == "USER_ADD" && fullFormatColumnDate.isSameOrAfter(moment(createdAtfirst, 'DD/MM/YYYY')) && fullFormatColumnDate.isSameOrBefore(moment(createdAtnxt, 'DD/MM/YYYY'))) {
                                        athlete["key" + i] = "Attendance Not Marked"
                                    }
                                    j = j + 2;
                                }
                            }
                        }
                        else {

                            for (let i = 1; i <= this.columnList.length - 2; i++) {
                                var date = moment(this.columnList[i + 1].label, 'DD/MM (ddd)');
                                var fullFormatColumnDate = moment(this.fullFormatColumnDates[i - 1], 'DD/MM/YYYY')
                                athlete["key" + i] = (date.isSameOrBefore(moment().startOf('day')) ? "Attendance Not Marked" : "")
                            }
                        }

                    }
                }

                if (this.coaches.length != 0) {
                    for (let coach of this.coaches) {
                        var user: any = {};
                        user = this.staffHistory.find(obj => (obj.userId == coach.id))
                        if (user) {
                            // if useradd = ["USER_ADD","USER_ADD","USER_REMOVE"]
                            if (user.subType[0] == "USER_ADD" && user.subType[1] == "USER_ADD") {
                                user.createdAt.splice(1, 1);
                                user.subType.splice(1, 1);
                            }
                            if (user.subType[0] === "USER_REMOVE") {
                                console.log("Coach", user.firstName, user.lastName, user.createdAt, user.subType);
                                user.createdAt.unshift(moment.utc(moment(this.eventStartDate)).format())
                                user.subType.unshift("USER_ADD")
                                console.log("Coach", user.firstName, user.lastName, user.createdAt, user.subType);
                            }
                            for (let i = 1; i <= this.columnList.length - 2; i++) {
                                var date = moment(this.columnList[i + 1].label, 'DD/MM (ddd)');
                                var fullFormatColumnDate = moment(this.fullFormatColumnDates[i - 1], 'DD/MM/YYYY')
                                var j = 0;
                                for (j = 0; j < user.createdAt.length;) {
                                    if (user.subType[user.subType.length - 1] == "USER_ADD") {
                                        var lastCreatedAt = moment(user.createdAt[user.createdAt.length - 1]).format("DD/MM/YYYY")

                                        if (fullFormatColumnDate.isSameOrAfter(moment(lastCreatedAt, 'DD/MM/YYYY')) && fullFormatColumnDate.isSameOrBefore(moment(new Date(), 'DD/MM/YYYY'))) {
                                            coach["key" + i] = "Attendance Not Marked"
                                        }

                                    }
                                    var createdAtfirst = moment(user.createdAt[j]).format("DD/MM/YYYY")
                                    var createdAtnxt = moment(user.createdAt[j + 1]).format("DD/MM/YYYY")
                                    if (user.subType[0] == "USER_ADD" && fullFormatColumnDate.isSameOrAfter(moment(createdAtfirst, 'DD/MM/YYYY')) && fullFormatColumnDate.isSameOrBefore(moment(createdAtnxt, 'DD/MM/YYYY'))) {
                                        coach["key" + i] = "Attendance Not Marked"
                                    }
                                    j = j + 2;
                                }
                            }
                        }
                        else {

                            for (let i = 1; i <= this.columnList.length - 2; i++) {
                                var date = moment(this.columnList[i + 1].label, 'DD/MM (ddd)');
                                var fullFormatColumnDate = moment(this.fullFormatColumnDates[i - 1], 'DD/MM/YYYY')
                                coach["key" + i] = (date.isSameOrBefore(moment().startOf('day')) ? "Attendance Not Marked" : "")
                            }
                        }

                    }
                }

                // console.log("3");
                resolve(1)
            }


            catch (e) {
                console.log("in catch", e);
                reject(0)
            }
        });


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