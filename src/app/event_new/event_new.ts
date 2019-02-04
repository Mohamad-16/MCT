import { Component, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { MdSnackBar } from '@angular/material';
import { Location } from '@angular/common';
import * as $ from "jquery";
import * as moment from "moment";
import _date = moment.unitOfTime._date;
import { REGEX } from "../services/regx.service";
import { MESSAGES } from "../services/messages/messages.services";
import { MapService } from '../services/errMapServices/errMapService';
import * as _ from 'underscore';
import { NewTeamModel } from '../shared/newTeam/newTeamDialouge';
import { AddAthleteModel } from '../shared/addAthlete/addAthleteDialouge';
import { AddCoachModel } from '../shared/addCoach/addCoachDialouge';
import { FileReaderEvent } from "../interface/fileReader.interface";
import { SettingService } from '../services/settingService'
import { CalenderService } from '../services/calenderService';
import { ErrorshowService } from '../services/error_show.service';
import { ToastsManager } from 'ng2-toastr';
import { error } from 'util';
@Component({
    selector: 'app-dashboard',
    templateUrl: './event_new.html',
    styleUrls: ['./event_new.scss']
})
export class Event_newComponent {
    daysWeek: any = [];
    eventData: any;
    list_day: any;
    // modified
    list_location: any;
    list_floor: any = [];
    //
    locationIds: any = [];
    floorIds: any = [];
    setCoverImage = false;
    setDocument = false;
    docFile: any;
    coverImage: any;
    docTypes: any = ['pdf', 'PDF'];
    coverImgTypes: any = ["jpg", "gif", "bmp", "png", "jpeg"];
    fileSizes: any = [5, 20]
    myaccord_status: any;
    coverImg: any ='';
    param: any;
    errorMap: any;
    mytime: Date = new Date();
    myDate: any;
    myDate1: any;
    myDateTo: any;
    myDateTo1: any;
    staffAddandance: any;
    athletAttandance: any;
    arrowkeys: boolean = false;
    publish: boolean = false;
    staffAddanceView: any = [];
    athletAttandanceView: any = [];
    attendanceViewAvialable: boolean = false;
    typeValue: any = "Team";
    subTypes: any=[];
    subTypesValue: any;
    subValue: any;
    description: string;
    whatToWear: string;
    documentAttachedIds: any=[];
    imgKey: any = false;
    publishFlag: boolean = false;
    @ViewChild(NewTeamModel) newTeamModel: NewTeamModel;
    @ViewChild(AddAthleteModel) newAthleteModel: AddAthleteModel;
    @ViewChild(AddCoachModel) newCoachModel: AddCoachModel;
    constructor(public toastr: ToastsManager, public ErrorshowService: ErrorshowService, private CalenderService: CalenderService, private SettingService: SettingService, private location: Location, private router: Router, private route: ActivatedRoute, public snackBar: MdSnackBar) {
        //console.log(moment().format('LT') );
        this.eventData = {
            title: '',
            type: '',
            subType: '',
            capacity: '',
            dateInfo: {
                dates: [{}],
                days: []
            },
            daysOfWeek: [],
            location: [],
            description: '',
            whatToWear: '',
            documents: [],
            teams: [],
            staffs: [],
            athletes: []
        }
        this.SettingService.getCalenderSetting().subscribe(
            data => {
                console.log('calender list category', data.result);
                this.subTypes = data.result;
                if (this.param) {
                    this.onTypeValue(this.eventData.type);
                }
            },
            err => {
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
            }
        )
        this.route.params.subscribe(params =>
            this.param = params.id);
        if (this.param) {            // console.log('json parse',));
            let income_data = JSON.parse(localStorage.getItem('currentData'));
            console.log('income_data', income_data);
            this.eventData = {
                eventId: income_data._id,
                title: income_data.tittle,
                type: _.isArray(income_data.type)? income_data.type[0]._id: '',
                capacity: income_data.classCapacity,
                dateInfo: {
                    dates: income_data.dates.map((date) => {
                        return {from: new Date(date.from), to: new Date(date.to)}
                    })
                },
                description: income_data.description,
                whatToWear: income_data.whatToWear,
                documents: income_data.documents,
                teams: income_data.teams,
                staffs: income_data.staffs,
                athletes: income_data.athletes
            };
            console.log('this.eventData.teams',  this.eventData.teams);
            this.publishFlag = income_data.publishFlag;
            this.convertTime(income_data.timeFrom, income_data.timeTo);
            this.eventData.documents = income_data.documentAttachedIds? income_data.documentAttachedIds: [];
            this.coverImg = this.imgKey= income_data.coverImageId;    
            console.log('this.coverImgthis.coverImg',  this.coverImg);
                    
            if (_.isArray(income_data.subType) && income_data.subType[0]) {
                this.eventData.subType = income_data.subType[0]._id
            }
            income_data.daysOfWeek.forEach(day => this.addDays(day));  
            this.locationIds = _.pluck(income_data.locations, '_id');
            
            this.floorIds = _.pluck(income_data.floors,'_id');
            console.log('eventData', this.eventData);
            
            this.coverImg = this.CalenderService.getFile(this.coverImg);
            // this.CalenderService.
        } else {
            console.log('not param check');
        }
        // if(this.param.id){
        //     var lastDate = this.param.id.slice(this.param.id.length-8);
        //     lastDate = lastDate.slice(0,4)+ "-"+lastDate.slice(4,6)+"-"+lastDate.slice(6);
        //     lastDate =moment(new Date(lastDate));
        //     var date = moment(new Date());
        //     var diffDays = date.diff(lastDate, 'minutes');
        //     this.eventData.title = 'Walt Disney Dance Event';
        //      if(diffDays > 0){
        //          this.attendanceViewAvialable = true;
        //      }
        // }else{
        //     this.eventData.documents = [];
        //     this.eventData.teams = [];
        //     this.eventData.athletes = [];
        //     this.eventData.staffs = [];
        // }
        this.SettingService.getLocationList().subscribe(
            data => {
                this.list_location = data.result;
                if (this.param) {
                    this.list_floor = this.list_location.reduce((floors, loc) => {                        
                        return floors.concat(loc.floors)
                    }, []);
                }
            },
            error => {
                let showerror = JSON.parse(error._body);
                this.ErrorshowService.Showerror(showerror);
            }

        )

        

        this.errorMap = new MapService();

        $("html, body").animate({
            scrollTop: 0
        }, 600);
        // $('.brdr-rgt-black-l2').removeClass('text-color-9999ff');
        // $('.brdr-rgt-black-r5').addClass('text-color-9999ff');
        // //this.staffAddanceView = this.staffAddandance.absent;
        // $('.brdr-rgt-black-l1').removeClass('text-color-9999ff');
        // $('.brdr-rgt-black-r2').addClass('text-color-9999ff');
        //this.athletAttandanceView = this.athletAttandance.absent;
    }
    //convert time fromdb to ui
    convertTime(from, to) {
        let fromHour = +from.split(':')[0];
        let fromMin = +from.split(':')[1].split(' ')[0];
        if (from.split(':')[1].split(' ')[1]=='PM') {
            fromHour = fromHour+12
        }
        console.log(fromHour, fromMin);
        
        let toHour = +to.split(':')[0];
        let toMin = +to.split(':')[1].split(' ')[0];
        if (to.split(':')[1].split(' ')[1]=='PM') {
            toHour = toHour+12
        }
        setTimeout(() => {
            this.onValueChange(moment().set({hour: fromHour, minutes: fromMin}));
            this.onValueChangeTo(moment().set({hour: toHour, minutes: toMin}));
        }, 1000);
        //console.log('this.myDate, this.myDateTo', this.myDate, this.myDateTo);
    }

    ngOnInit() {
        setTimeout(() => {
            $('.mat-list-item').removeClass('open');  // remoce active class
            $('.Calendar_state').addClass('open');// add open class
            // $('.brdr-rgt-black-l2').removeClass('text-color-9999ff');
            // $('.brdr-rgt-black-r5').addClass('text-color-9999ff');
            // $('.brdr-rgt-black-l1').removeClass('text-color-9999ff');
            // $('.brdr-rgt-black-r2').addClass('text-color-9999ff');
            // $('.brdr-rgt-black-l2').removeClass('text-color-9999ff');
            // $('.brdr-rgt-black-r5').addClass('text-color-9999ff');
            // this.staffAddanceView = this.staffAddandance.absent;
            // $('.brdr-rgt-black-l1').removeClass('text-color-9999ff');
            // $('.brdr-rgt-black-r2').addClass('text-color-9999ff');
            // this.athletAttandanceView = this.athletAttandance.absent;

        }, 1000)
        this.errorMap = new MapService();

        this.list_day = [
            { day: 'Sun', value: 'SUN', active: true }, { day: 'Mon', value: 'MON', active: true }, { day: 'Tue', value: 'TUE', active: true },
            { day: 'Wed', value: 'WED', active: true }, { day: 'Thu', value: 'THU', active: true }, { day: 'Fri', value: 'FRI', active: true },
            { day: 'Sat', value: 'SAT', active: true }
        ];
        //modified
        //   this.list_location=[
        //       {name: 'Mornington Club',active:true,floors: []}, {name:'Bayswater Club', active:true, floors:[
        //           {name: 'Floor 1',active:true}, {name:'Floor 2', active:true},{name: 'Floor 3',active:true}
        //       ]}
        //   ]
        //this.list_floor=[]
        //this.coverImg = '';
      

        this.myaccord_status = [false, false, false];
        // this.subTypes = {
        //     "class": [
        //         { "name": "Tumbling" },
        //         { "name": "Flyer", "optional": true },
        //         { "name": "Stunt Class", "optional": true }
        //     ],
        //     "team": [
        //         { "name": "Award Nights" },
        //         { "name": "Dancing", "optional": true },
        //         { "name": "Stunt Class", "optional": true }
        //     ],
        //     "social event": [
        //         { "name": "Tumbling" },
        //         { "name": "Flyer", "optional": true },
        //         { "name": "Team Training", "optional": true },
        //         { "name": "Award Nights", "optional": true },
        //         { "name": "Dancing", "optional": true }
        //     ],
        //     "competetition": [
        //         { "name": "Tumbling" },
        //         { "name": "Flyer", "optional": true },
        //         { "name": "Team Training", "optional": true }
        //     ]
        // }
        // this.subTypesValue = this.subTypes['team']
    }
    /*  modified Hareesh */
    showPicker = false;
    showPickerTo = false
    // myDate = moment(new Date()).format('LT');
    showDate = false;
    showDateTo = false
    showTime = true;
    showTimeTo = true;
    showClear = false;
    showNow = false;
    closeButton: any = { show: false, label: 'Close Me!', cssClass: 'btn btn-sm btn-primary' };

    onTogglePicker() {
        if (this.showPicker === false) {
            this.showPicker = true;
        }
    }
    addDays(val) {
        // let indx = this.eventData['daysOfWeek'].findIndex(val);
        let indx = _.indexOf(this.daysWeek, val.toString());
        if (indx != -1) {
            this.daysWeek.splice(indx, 1);
        } else {
            this.daysWeek.push(val);
        }
    }
    checkDays(val) {
        let indx = _.indexOf(this.daysWeek, val);
        if (indx != -1) {
            return false;
        } else {
            return true;
        }
    }

    /*
     select the location
     */
    selectLocation(list, index) {
        console.log(list);
        console.log(index);
        for (let i = 0; i < this.list_location.length; i++) {
            console.log(this.list_location[i]);
            if (index == i) {
                this.list_location[i].active = false;
            } else {
                this.list_location[i].active = true;
            }
        }
        this.list_floor = this.list_location[index].floors;
        console.log
        // this.list_location = this.list_location;
    }
    addLocation(list, index) {
        console.log('add loc');
        
        let indx = _.indexOf(this.locationIds, list.id);
        if (indx != -1) {
            this.locationIds.splice(indx, 1);
            console.log('this.list_location[index].floors',  this.list_location[index].floors);
            
            this.list_location[index].floors.forEach(floor => {
                this.list_floor= _.filter(this.list_floor, flo => floor.id!=flo['id'])
            })
        } else {
            this.locationIds.push(list.id);
            this.list_floor = this.list_floor.concat(this.list_location[index].floors);
        }
    }
    addFloor(list) {
        console.log('floor list', list);
        let indx = _.indexOf(this.floorIds, list.id);
        console.log('floor ids indx', indx);
        if (indx != -1) {
            this.floorIds.splice(indx, 1);
        } else {
            this.floorIds.push(list.id);
        }
    }
    checkLocation(list) {
        let indx = _.indexOf(this.locationIds, list.id);
        if (indx != -1) {
            return false;
        } else {
            return true;
        }
    }
    checkFloor(list) {
        let indx = _.indexOf(this.floorIds, list.id);
        if (indx != -1) {
            return false;
        } else {
            return true;
        }
    }
    /*
      To time
     */
    onTogglePickerTo() {
        if (this.showPickerTo === false) {
            this.showPickerTo = true;
        }
    }
    onValueChange(val: any) {
        console.log('valvalval', val, typeof val);
        //  this.onChangeValue();
        if (val && typeof val!='string') {
            if (moment(val).format('LT') == "Invalid date") {
                this.myDate = "00:00 AM"
            } else {
                this.myDate = moment(val).format('LT');
                if (this.myDate1) {
                    this.onChangeValue();
                } else {
                    this.myDate1 = this.myDate;
                }            
            }   
        }
    }

    onValueChangeTo(val: any) {
        if (val && typeof val!='string') {
            if (moment(val).format('LT') == "Invalid date") {
                this.myDateTo = "00:00 AM"
            } else {
                this.myDateTo = moment(val).format('LT');
                if (this.myDateTo1) {
                    this.onChangeValue();
                } else {
                    this.myDateTo1 = this.myDateTo;
                }
            }   
        }
    }

    // isValid(): boolean {
    //     // this function is only here to stop the datepipe from erroring if someone types in value
    //     return this.myDate && (typeof this.myDate !== 'string') && !isNaN(this.myDate);
    // }





    formDatesForUi() {
        this.eventData.dateInfo.forEach(element => {
            
        });
    }
    newCustomDate() {        
        this.eventData.dateInfo.dates.push({
        });

        setTimeout(() => {
            this.setDatePickerIcon();
        }, 10);
    }

    removeCustomDate(indx) {
        this.eventData.dateInfo.dates.splice(indx, 1);
        this.onChangeValue();
    }

    removeDoc(indx) {
        this.eventData.documents.splice(indx, 1);
        this.onChangeValue();
    }

    uploadDoc(event: any, res) {
        var reader = new FileReader();
        reader.onload = (e: FileReaderEvent) => {
            this.setDocument = true;
            console.log(e);
        }
        reader.readAsDataURL(event.event.target.files[0]);
        this.eventData.documents.push({
            fileName: event.event.target.files[0].name,
            docFile: event.event.target.files[0]
        });
        // this.docFile = event.target.files[0];
        this.onChangeValue();
    }
    upload_coverImg(event: any, res) {
        console.log('res', res);
        var reader = new FileReader();
        reader.onload = (e: FileReaderEvent) => {
            this.setCoverImage = true;
            this.coverImg = e.target.result;
            this.onChangeValue();
        };
        reader.readAsDataURL(event.target.files[0]);
        this.coverImage = event.target.files[0];
    }


    accord_openClose(i) {
        this.myaccord_status[i] = !this.myaccord_status[i];
    }

    accord_addTeam(e) {
        e.stopPropagation();
        this.newTeamModel.openExportModel();
    }
    accord_addAthlete(e) {
        e.stopPropagation();
        this.newAthleteModel.openExportModel()
    }
    accord_addStaff(e) {
        e.stopPropagation();
        this.newCoachModel.openExportModel()
    }

    addNewTeam(res) {            
        this.eventData.teams = res;
        this.onChangeValue();
    }
    addNewAthlete(res) {
        this.eventData.athletes = res;
        this.onChangeValue();
    }
    addNewCoach(res) {
        this.eventData.staffs = res;
        this.onChangeValue();
    }

    accordd_remoTeam(indx) {
        this.eventData.teams.splice(indx, 1);
        this.onChangeValue();
    }
    accordd_remoAthlete(indx) {
        this.eventData.athletes.splice(indx, 1);
        this.onChangeValue();
    }
    accordd_remoStaff(indx) {
        this.eventData.staffs.splice(indx, 1);
        this.onChangeValue();
    }

    ngAfterViewInit() {
        this.setDatePickerIcon();
    }

    setDatePickerIcon() {
        setTimeout(() => {
            $('material-datepicker .datepicker .dtePicIconClr').remove();
            $('material-datepicker .datepicker').append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-10"></span>');
            $('.date-pick-pos').css("right", 0);
        }, 10)
    }
    eventCancel() {
        console.log("RES");
        this.location.back();
    }
    eventBack(res) {
        console.log(res);
        this.location.back();
    }

    eventDraft(res) {
        this.publish = false;
        // this.snackBar.open(MESSAGES.msg["event_daft"],'', {
        //     duration: 1500
        // });
        // this.eventBack(res);
        this.finalSave();
    }

    eventPublisg(res) {
        this.publish = true;
        // this.snackBar.open(MESSAGES.msg["event_publish"],'', {
        //     duration: 1500
        // });
        // this.eventBack(res);
        this.finalSave();
    }
    finalSave() {
        var reqObj = {
            "coverImageId": this.imgKey? this.imgKey:  this.coverImg,
            "publishFlag": this.publish,
            "basicInfo": {
                "type": this.eventData.type,
                "subType": this.eventData.subType,
                "classCapacity": this.eventData.capacity,
                "tittle": this.eventData.title
            },
            "daysOfWeek": this.daysWeek,
            "timeFrom": this.myDate,
            "timeTo": this.myDateTo,
            "dates": this.eventData.dateInfo.dates,
            "locationIds": this.locationIds,
            "floorIds": this.floorIds,
            "description": this.eventData.description,
            "whatToWear": this.eventData.whatToWear,
            "documentAttachedIds": this.documentAttachedIds,
            "teamIds": _.pluck(this.eventData.teams, '_id'),
            "athletsIds": _.pluck(this.eventData.athletes, '_id'),
            "staffIds": _.pluck(this.eventData.staffs, '_id')
        }
        console.log('reqObj',  reqObj,  this.documentAttachedIds);
        
        if(reqObj.basicInfo.subType =='' ||reqObj.basicInfo.subType==undefined || reqObj.basicInfo.subType==null){
            delete reqObj.basicInfo.subType;
        } 
        console.log(this.setCoverImage, this.setDocument);
        console.log(this.setCoverImage, !this.setDocument);
        console.log(!this.setCoverImage, this.setDocument);
        
        if (this.setCoverImage && this.setDocument) {
            this.CalenderService.saveFileUser(this.coverImage).subscribe(
                dataimg => {
                    if (dataimg.statusCode == 200) {
                        reqObj['coverImageId'] = dataimg.fileKey;
                        var incr = 0;
                        this.eventData.documents.forEach((docObj, item, Array) => {
                            incr++;
                            this.CalenderService.saveFileUser(docObj.docFile).subscribe(
                                data => {
                                    console.log(reqObj.documentAttachedIds, reqObj['documentAttachedIds'], data.fileKey);
                                    
                                    reqObj['documentAttachedIds'].push(data.fileKey);
                                },
                                err => {
                                    let showerror = JSON.parse(err._body);
                                    this.ErrorshowService.Showerror(showerror);
                                },
                            )
                            if (Array.length == incr) {
                                console.log('reqObj',  reqObj);
                                let method = this.param? 'updateCalenderEvent': 'createCalenderEvent';     
                                if (this.param) {
                                    reqObj["eventId"]= this.eventData.eventId
                                }                           
                                setTimeout(() => {
                                    this.CalenderService[method](reqObj).subscribe(
                                        data => {
                                            if (data.statusCode == 201) {
                                                this.toastr.success(data.statusMessage);
                                                this.eventBack(data);
                                            }
                                        },
                                        error => {
                                            let showerror = JSON.parse(error._body);
                                            this.ErrorshowService.Showerror(showerror);
                                        }
                                    );
                                }, 1500);
                            }
                        });
                    }
                },
                err => {
                    let showerror = JSON.parse(err._body);
                    this.ErrorshowService.Showerror(showerror);
                }
            );
        } else if (this.setCoverImage && !this.setDocument) {
            this.CalenderService.saveFileUser(this.coverImage).subscribe(
                data => {
                    if (data.statusCode == 200) {
                        reqObj['coverImageId'] = data.fileKey
                        let method = this.param? 'updateCalenderEvent': 'createCalenderEvent';                                
                            setTimeout(() => {
                                if (this.param) {
                                    reqObj["eventId"]= this.eventData.eventId
                                }
                                console.log('reqObj', reqObj);
                                
                                this.CalenderService[method](reqObj).subscribe(
                                data => {
                                    if (data.statusCode == 201) {
                                        this.toastr.success(data.statusMessage);
                                        this.eventBack(data);
                                    }
                                },
                                error => {
                                    let showerror = JSON.parse(error._body);
                                    this.ErrorshowService.Showerror(showerror);
                                }
                            );
                        }, 1500);
                    }
                },
                err => {
                    let showerror = JSON.parse(err._body);
                    this.ErrorshowService.Showerror(showerror);
                }
            )
        } else if (!this.setCoverImage && this.setDocument) {
            var incr = 0;
            this.eventData.documents.forEach((docObj, item, Array) => {
                incr++;
                this.CalenderService.saveFileUser(docObj.docFile).subscribe(
                    data => {
                        reqObj['documentAttachedIds'].push(data.fileKey);
                        console.log(reqObj.documentAttachedIds, reqObj['documentAttachedIds'], data.fileKey);

                    },
                    err => {
                        let showerror = JSON.parse(err._body);
                        this.ErrorshowService.Showerror(showerror);
                    },
                )
                if (Array.length == incr) {
                    let method = this.param? 'updateCalenderEvent': 'createCalenderEvent';                                
                    setTimeout(() => {
                        if (this.param) {
                            reqObj["eventId"]= this.eventData.eventId
                        } 
                        this.CalenderService[method](reqObj).subscribe(
                            data => {
                                if (data.statusCode == 201) {
                                    this.toastr.success(data.statusMessage);
                                    this.eventBack(data);
                                }
                            },
                            error => {
                                let showerror = JSON.parse(error._body);
                                this.ErrorshowService.Showerror(showerror);
                            }
                        );
                    }, 1500);
                }
            });
        } else {
            delete reqObj['coverImageId'];
            delete reqObj['documentAttachedIds'];
            // setTimeout(() => {
            //     this.CalenderService.createCalenderEvent(reqObj).subscribe(
            //         data => {
            //             if (data.statusCode == 201) {
            //                 this.toastr.success(data.statusMessage);
            //                 this.eventBack(data);
            //             }
            //         },
            //         error => {
            //             let showerror = JSON.parse(error._body);
            //             this.ErrorshowService.Showerror(showerror);
            //         }
            //     );
            // }, 1500);
        }
    }
    gotoAttendanceView(): void {
        this.router.navigate(['/attendanceView/' + 'E0001/' + '281117081217'])
    }
    validationOnSave(vCode) {
        // this.publish = false;
        if (vCode == 0) {

        }

        if (this.errorMap.isEmpty()) {
            return true;
        } else {
            return false;
        }
    }
    // absentListAthlet(value: string): void {
    //     if (value == "present") {
    //         $('.brdr-rgt-black-l1').removeClass('text-color-9999ff');
    //         $('.brdr-rgt-black-r1').addClass('text-color-9999ff');
    //         this.athletAttandanceView = this.athletAttandance.present;
    //     } else if (value == "absent") {
    //         $('.brdr-rgt-black-l1').removeClass('text-color-9999ff');
    //         $('.brdr-rgt-black-r2').addClass('text-color-9999ff');
    //         this.athletAttandanceView = this.athletAttandance.absent;
    //     } else {
    //         $('.brdr-rgt-black-l1').removeClass('text-color-9999ff');
    //         $('.brdr-rgt-black-r3').addClass('text-color-9999ff');
    //         this.athletAttandanceView = this.athletAttandance.maybe;
    //
    //     }
    // }
    // absentListStaff(value: string): void{
    //    if(value == "present"){
    //        $('.brdr-rgt-black-l2').removeClass('text-color-9999ff');
    //        $('.brdr-rgt-black-r4').addClass('text-color-9999ff');
    //
    //        this.staffAddanceView = this.staffAddandance.present;
    //    }else if(value == "absent"){
    //        $('.brdr-rgt-black-l2').removeClass('text-color-9999ff');
    //        $('.brdr-rgt-black-r5').addClass('text-color-9999ff');
    //
    //        this.staffAddanceView = this.staffAddandance.absent;
    //
    //    }else{
    //        $('.brdr-rgt-black-l2').removeClass('text-color-9999ff');
    //        $('.brdr-rgt-black-r6').addClass('text-color-9999ff');
    //        this.staffAddanceView = this.staffAddandance.maybe;
    //    }
    // }
    onTypeValue(value): void {
        console.log(value);
        this.subTypesValue = [];
        var values = value.toLowerCase();
        console.log('subtype values',this.subTypes, this.subTypes[values]);
        let object = _.findWhere(this.subTypes,{id:value});
        this.subTypesValue = object['subCategories'];
    }
    onChangeValue(): void {
        
        console.log("Hi", this.eventData.dateInfo);
        this.publish = true;
    }

    coverImg1(img): void {
        // console.log(img)
        if (img == "img") {
            this.coverImgTypes = ["jpg", "gif", "bmp", "png", "jpeg"];
        } else {
            this.coverImgTypes = ["pdf", "PDF"];
        }

    }
}
