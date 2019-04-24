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
import { NewlocationModel } from '../shared/dialouges/new_location/newLocationDialogue';
import { AddAthleteModel } from '../shared/addAthlete/addAthleteDialouge';
import { AddCoachModel } from '../shared/addCoach/addCoachDialouge';
import { FileReaderEvent } from "../interface/fileReader.interface";
import { SettingService } from '../services/settingService'
import { CalenderService } from '../services/calenderService';
import { ErrorshowService } from '../services/error_show.service';
import { ToastsManager } from 'ng2-toastr';
import { environment } from '../../environments/environment';
import { error } from 'util';
import { find } from 'rxjs/operator/find';
@Component({
    selector: 'app-dashboard',
    templateUrl: './event_new.html',
    styleUrls: ['./event_new.scss']
})
export class Event_newComponent {
    selectedTypeis = false;
    selectedCapacityis = false;
    daysWeek: any = [];
    eventData: any;
    list_day: any;
    editLoader = false;
    locationError = false;
    floorError = false;
    // modified
    rootUrl: string = environment.apiHost;
    list_location: any;
    list_floor: any = [];
    //
    dateFormat = "DD-MM-YYYY";
    locationIds: any = [];
    floorIds: any = [];
    setCoverImage = false;
    setDocument = false;
    docFile: any;
    coverImage: any;
    docTypes: any = ['pdf', 'PDF', 'jpg', 'gif', 'bmp', 'png', 'jpeg'];
    coverImgTypes: any = ["jpg", "gif", "bmp", "png", "jpeg"];
    fileSizes: any = [10, 20];
    fileSizes2: any = [10, 20];
    myaccord_status: any;
    coverImg: any;
    param: any;
    errorMap: any;
    mytime: Date = new Date();
    myDate = moment(new Date()).format('LT');
    myDate1: any;
    myDateTo = moment(new Date()).add(1000000, 'milliseconds').format('LT');
    myDateTo1: any;
    staffAddandance: any;
    athletAttandance: any;
    arrowkeys: boolean = false;
    publish: boolean = false;
    staffAddanceView: any = [];
    athletAttandanceView: any = [];
    attendanceViewAvialable: boolean = false;
    typeValue: any = "Team";
    subTypes: any = [];
    subTypesValue: any;
    subValue: any;
    tempRemoveteam = [];
    tempRemoveAthl = [];
    tempREmoveStaf = [];
    editData = '';
    isCancelled: boolean = false;
    canPublish: boolean = false;
    selectedLocListArr: any = [];
    @ViewChild(NewTeamModel) newTeamModel: NewTeamModel;
    @ViewChild(NewlocationModel) newLocationModel: NewlocationModel;
    @ViewChild(AddAthleteModel) newAthleteModel: AddAthleteModel;
    @ViewChild(AddCoachModel) newCoachModel: AddCoachModel;
    constructor(
        public toastr: ToastsManager, 
        public ErrorshowService: ErrorshowService, 
        private CalenderService: CalenderService, 
        private SettingService: SettingService, 
        private location: Location, 
        private router: Router, 
        private route: ActivatedRoute, 
        public snackBar: MdSnackBar,
        // private newlocationModel: NewlocationModel
        ) {
        //console.log(moment().format('LT') );

        this.editLoader = true;
        this.eventData = {
            title: '',
            type: '',
            subType: '',
            capacity: '',
            dateInfo: {
                dates: [{
                    from: new Date(),
                    to: new Date(),
                }],
                days: []
            },
            daysOfWeek: [],
            location: [],
            description: '',
            toWear: '',
            documents: [],
            teams: [],
            staffs: [],
            athletes: [],
            venue: {
                lat: "",
                lon: "",
                addr: ""
            }
        }

        this.SettingService.getCalenderSetting().subscribe(
            data => {
                console.log('calender list category', data.result);
                this.subTypes = data.result;
                this.route.params.subscribe(params =>
                    this.param = params.id);


                if (this.param) {
                    // console.log('json parse',));
                    let income_data = JSON.parse(localStorage.getItem('currentEventData'));
                    console.log('locations list ffffff', this.list_location);
                    if (income_data.locations.length > 0) {
                        let findObj = _.findWhere(this.list_location, { _id: income_data.locations[0]._id });
                    }
                    // this.eventData =  JSON.parse(data);
                    this.coverImg = this.rootUrl + 'file/' + income_data.coverImageId + '?authorization=' + localStorage.getItem('authorization');
                    this.onTypeValue(income_data.type[0]._id, 'type');

                    income_data.daysOfWeek.forEach(element => {
                        this.daysWeek.push(element);
                    });

                    income_data.locations.forEach(element => {
                        this.locationIds.push(element._id);
                    });
                    income_data.floors.forEach(element => {
                        this.floorIds.push(element._id);
                    });


                    this.eventData = {
                        title: income_data.tittle,
                        type: income_data.type[0]._id,
                        // subType:  income_data.subType[0]._id,
                        capacity: income_data.classCapacity,
                        daysOfWeek: [],
                        location: [],
                        description: income_data.description,
                        toWear: income_data.whatToWear,
                        documents: [],
                        teams: income_data.teams,
                        staffs: income_data.staffs,
                        athletes: income_data.athletes,
                        publishFlag: income_data.publishFlag,
                        eventId: income_data._id,
                        documentAttachedIds: income_data.documentAttachedIds,
                        venue: income_data.venue.addr
                    }
                    this.isCancelled = income_data.cancellationDate ? true : false;

                    // this.CalenderService.
                    if (income_data.subType.length != 0) {
                        this.eventData['subType'] = income_data.subType[0]._id;
                    } else {
                        this.eventData['subType'] = '';
                    }
                    if (income_data.coverImageId) {
                        this.getImageUrl(income_data.coverImageId)
                    }
                    this.eventData['dateInfo'] = {
                        dates: []
                    };
                    income_data.dates.forEach(element => {
                        let obj = {
                            from: new Date(element.from),
                            to: new Date(element.to)
                        }
                        console.log('event data vhec', obj);
                        this.eventData.dateInfo.dates.push(obj);
                    });
                    this.eventData.venue = income_data.venue
                    this.editLoader = false;

                } else {
                    this.editLoader = false;
                    console.log('not param check');
                }
            },
            err => {
                this.editLoader = false;
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
            }
        )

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
                let income_data = JSON.parse(localStorage.getItem('currentEventData'));
                if (income_data && income_data.timeFrom && income_data.timeTo) {
                    this.myDate = income_data.timeFrom;
                    this.myDateTo = income_data.timeTo;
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
        this.coverImg = '';


        this.myaccord_status = [false, false, false, false];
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
        // console.log('this.newLocationModel', this. newTeamModel, this.newlocationModel);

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
        console.log('myDate result', this.myDate);
        if (this.showPicker === false) {
            this.showPicker = true;
        }
    }
    addDays(val) {
        // let indx = this.eventData['daysOfWeek'].findIndex(val);
        console.log('days of week check', val);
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
    onValueChange(val: any) {
        console.log(val);
        //  this.onChangeValue();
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
        // this.list_location = this.list_location;
    }
    addLocation(list, index) {
        console.log('location list', list);
        let indx = _.indexOf(this.locationIds, list.id);
        console.log('loaction ids indx', indx);
        if (indx != -1) {
            this.locationIds.splice(indx, 1);
            this.selectedLocListArr.splice(this.selectedLocListArr.findIndex(data => data.id == list.id), 1);
            console.log('this.list_location[index].floors', this.list_location[index].floors);
            
            this.list_location[index].floors.forEach(floor => this.list_floor.splice(this.list_floor.findIndex(data => data.id=floor.id), 1))
        } else {
            this.locationIds.push(list.id);
            this.list_floor = this.list_floor.concat(this.list_location[index].floors);
            this.selectedLocListArr.push(list)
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

    onValueChangeTo(val: any) {
        // this.onChangeValue();
        if (moment(val).format('LT') == "Invalid date") {
            this.myDateTo = "00:00 AM"
        } else {
            // this.myDateTo = moment(val).format('LT');
            // if(this.myDateTo == this.myDate){
            //     this.snackBar.open(MESSAGES.msg["ERR29"], '', {
            //         duration: 3000
            //     });
            //     this.myDateTo = moment(val).add(1,'h').format('LT');
            // }else{
            //     this.myDateTo = moment(val).format('LT');
            // }
            this.myDateTo = moment(val).format('LT');
            if (this.myDateTo1) {
                this.onChangeValue();
            } else {
                this.myDateTo1 = this.myDateTo;
            }
        }

    }

    // isValid(): boolean {
    //     // this function is only here to stop the datepipe from erroring if someone types in value
    //     return this.myDate && (typeof this.myDate !== 'string') && !isNaN(this.myDate);
    // }






    newCustomDate() {
        this.eventData.dateInfo.dates.push({
            from: new Date(),
            to: new Date(),
            optional: true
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
    removeDocSave(indx) {
        this.eventData.documentAttachedIds.splice(indx, 1);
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
    accord_addLocation(e) {
        e.stopPropagation();    
        this.newLocationModel.openExportModel();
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
        this.eventData.teams = res.selectedTeams;
        this.onChangeValue();
    }
    addNewAthlete(res) {
        console.log('response athlet', res);

        res.selectedData.forEach(element => {
            this.eventData.athletes.push(element);
        });
        this.onChangeValue();
    }
    addNewCoach(res) {
        console.log('response coach', res);

        res.selectedData.forEach(element => {
            this.eventData.staffs.push(element);
        });
        this.onChangeValue();
    }

    addNewLocation(res) {        
        this.eventData.athletLocations = res;
    }

    accordd_remoTeam(indx) {
        let findObj = this.eventData.teams[indx];
        this.tempRemoveteam.push(findObj._id);
        this.eventData.teams.splice(indx, 1);
        this.onChangeValue();
    }
    accordd_remoAthlete(indx) {
        let findObj = this.eventData.athletes[indx];
        console.log('find obb remove athlet', findObj);
        console.log('event data athlets', this.eventData.athletes);
        this.tempRemoveAthl.push(findObj._id);
        this.eventData.athletes.splice(indx, 1);
        this.onChangeValue();
    }
    accordd_remoStaff(indx) {
        let findObj = this.eventData.staffs[indx];
        this.tempREmoveStaf.push(findObj._id);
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
        if (this.param) {
            if (this.publish) {
                let pubObj = {
                    "eventId": this.eventData.eventId
                }
                this.CalenderService.publishFile(pubObj).subscribe(
                    data => {
                        this.editLoader = false;
                        this.ErrorshowService.showRespMesg(res);
                        this.location.back();
                    }, err => {
                        this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                    }
                )
            } else {
                this.editLoader = false;
                // this.toastr.success(res.statusMessage);
                this.location.back();
            }
        } else {
            this.editLoader = false;
            this.location.back();
        }
    }

    eventDraft(res) {
        this.publish = false;
        // this.snackBar.open(MESSAGES.msg["event_daft"],'', {
        //     duration: 1500
        // });
        // this.eventBack(res);
        this.finalSave();
    }

    eventSave(res) {
        this.finalSave();
    }

    eventPublisg(res) {
        this.publish = true;
        this.canPublish = true;
        // this.snackBar.open(MESSAGES.msg["event_publish"],'', {
        //     duration: 1500
        // });
        // this.eventBack(res);
        this.finalSave();
    }
    // finalSave() {
    //     console.log('athlets data',this.eventData.athletes);
    //     console.log('stafflist ',this.eventData.staffs);
    //     console.log('teaams',this.eventData.teams);
    //     console.log('remove athlets',this.tempRemoveAthl);
    //     console.log('remove staffs',this.tempREmoveStaf);
    //     console.log('remove teams',this.tempRemoveteam);
    // }
    checkAddress() {
        if (this.selectedTypeis) {
            if (this.eventData.venue.addr == "" || this.eventData.venue.addr == undefined) {
                return true;
            } else {
                return false;
            }
        } else {
            return false;
        }
    }
    checkCapacity() {
        if(!this.selectedCapacityis){
            if(this.eventData.capacity=="" || this.eventData.capacity == undefined) {
                return true;
            } else {
                return false;
            }
        } else {
            return true;
        }
    }
    finalSave = async function () {
        if (this.locationIds.length == 0) {
            this.locationError = true;
            return;
        } else if (this.checkAddress()) {
            alert("Please Enter Addresss");
            return;
        } else if(!this.selectedCapacityis && this.checkCapacity()) {
            return;
        }
        // else if(this.floorIds.length == 0) {
        //     this.locationError = false;
        //     this.floorError= true;
        // }
        else {
            this.locationError = false;
            this.floorError = false;
            this.editLoader = true;
            let teamId = [];
            let athlet = [];
            let coachId = [];
            let newAddteam = [];
            let newAddathlet = [];
            let newAddcoach = [];
            this.eventData.athletes.forEach(obj => {
                athlet.push(obj._id);
                if (obj.tId) {
                    newAddathlet.push(obj._id);
                }
            });
            this.eventData.teams.forEach(obj => {
                teamId.push(obj._id);
                if (obj.tId) {
                    newAddteam.push(obj._id);
                }
            });
            this.eventData.staffs.forEach(obj => {
                coachId.push(obj._id);
                if (obj.tId) {
                    newAddcoach.push(obj._id);
                }
            });

            var reqObj = {
                "coverImageId": "",
                "publishFlag": this.publish,
                "isLocationLevel": false,
                "basicInfo": {
                    "type": this.eventData.type,
                    "subType": this.eventData.subType,
                    "classCapacity": this.eventData.capacity,
                    "tittle": this.eventData.title
                },
                "daysOfWeek": this.daysWeek,
                "timeFrom": this.myDate,
                "timeTo": this.myDateTo,
                "locationIds": this.locationIds,
                "floorIds": this.floorIds,
                "description": this.eventData.description,
                "whatToWear": this.eventData.toWear,
                "documentAttachedIds": [],
                "venue": this.eventData.venue,
                "teamIds":
                    teamId
                ,
                "athletsIds":
                    athlet
                ,
                "staffIds":
                    coachId
            };
            if (this.selectedCapacityis) {
                delete reqObj.basicInfo.classCapacity;
            }
            console.log('reqObj', reqObj);
            this.formatDates(this.eventData.dateInfo.dates, (err, res) => {
                if (!err) {
                    reqObj['dates'] = res;
                }
            })
            console.log('reqObj', reqObj);

            if (this.selectedTypeis) {
                if (reqObj.venue.lat == "") {
                    delete reqObj.venue.lat;
                }
                if (reqObj.venue.lon == "") {
                    delete reqObj.venue.lon;
                }
            } else {
                delete reqObj.venue;
            }
            if (reqObj.basicInfo.subType == '' || reqObj.basicInfo.subType == undefined || reqObj.basicInfo.subType == null) {
                delete reqObj.basicInfo.subType;
            }
            if (this.setCoverImage && this.setDocument) {
                this.SettingService.saveFile(this.coverImage).subscribe(
                    dataimg => {
                        if (dataimg.statusCode == 200) {
                            reqObj['coverImageId'] = dataimg.fileKey;
                            var incr = 0;
                            this.eventData.documents.forEach((docObj, item, Array) => {
                                incr++;
                                this.SettingService.saveFile(docObj.docFile).subscribe(
                                    data => {
                                        reqObj['documentAttachedIds'].push(data.fileKey);
                                    },
                                    err => {
                                        this.editLoader = false;
                                        this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                                    },
                                )
                                if (Array.length == incr) {
                                    setTimeout(() => {
                                        if (this.param) {
                                            reqObj['eventId'] = this.eventData.eventId;
                                            this.CalenderService.updateCalenderEvent(reqObj).subscribe(
                                                data => {
                                                    // this.toastr.success(data.statusMessage);
                                                    if (!this.eventData.publishFlag) {
                                                        let teamObj = {
                                                            "eventId": this.eventData.eventId,
                                                            "teamIdsToAdd": newAddteam,
                                                            "teamIdsToRemove": this.tempRemoveteam
                                                        }
                                                        this.CalenderService.updateTeam(teamObj).subscribe(
                                                            data => {
                                                            }, error => {
                                                                this.editLoader = false;
                                                                this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                                            }
                                                        )
                                                        let coachObj = {
                                                            "eventId": this.eventData.eventId,
                                                            "coachIdsToAdd": newAddcoach,
                                                            "coachToRemove": this.tempREmoveStaf
                                                        }
                                                        this.CalenderService.updateCoach(coachObj).subscribe(
                                                            data => {
                                                            }, error => {
                                                                this.editLoader = false;
                                                                this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                                            }
                                                        )
                                                        let athletObj = {
                                                            "eventId": this.eventData.eventId,
                                                            "athleteIdsToAdd": newAddathlet,
                                                            "athleteIdsToRemove": this.tempRemoveAthl
                                                        }
                                                        this.CalenderService.updateAthlet(athletObj).subscribe(
                                                            data => {
                                                            }, error => {
                                                                this.editLoader = false;
                                                                this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                                            }
                                                        )
                                                        let dateObj = {
                                                            "eventId": this.eventData.eventId,
                                                            "daysOfWeek": this.daysWeek,
                                                            "timeFrom": this.myDate,
                                                            "timeTo": this.myDateTo,
                                                            "dates": this.eventData.dateInfo.dates,
                                                        }
                                                        this.CalenderService.updateDate(dateObj).subscribe(
                                                            data => {
                                                                this.editLoader = false;
                                                            }, error => {
                                                                this.editLoader = false;
                                                                this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                                            }
                                                        )
                                                        if (this.canPublish) {
                                                            this.eventBack(data);
                                                        } else {
                                                            this.ErrorshowService.showRespMesg(data);
                                                        }
                                                    } else {
                                                        this.editLoader = false;
                                                        this.ErrorshowService.showRespMesg(data);

                                                    }
                                                    setTimeout(() => {
                                                        this.editLoader = false;
                                                        // this.eventBack(data);
                                                        this.location.back();

                                                    }, 3000)
                                                },
                                                error => {
                                                    this.editLoader = false;
                                                    this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                                }
                                            )
                                        } else {
                                            this.CalenderService.createCalenderEvent(reqObj).subscribe(
                                                data => {
                                                    if (data.statusCode == 201) {
                                                        this.editLoader = false;
                                                        if (this.canPublish) {
                                                            this.ErrorshowService.showRespMesg(data);
                                                            this.eventBack(data);
                                                        } else {
                                                            this.ErrorshowService.showRespMesg(data);
                                                        }
                                                        //this.eventBack(data);
                                                        this.location.back();
                                                    }
                                                },
                                                error => {
                                                    this.editLoader = false;
                                                    this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                                }
                                            );
                                        }
                                    }, 5000);
                                }
                            });
                        }
                    },
                    err => {
                        this.editLoader = false;
                        let showerror = JSON.parse(err._body);
                        this.ErrorshowService.Showerror(showerror);
                    }
                );
            } else if (this.setCoverImage && !this.setDocument) {
                this.SettingService.saveFile(this.coverImage).subscribe(
                    data => {
                        if (data.statusCode == 200) {
                            reqObj['coverImageId'] = data.fileKey
                            setTimeout(() => {
                                if (this.param) {
                                    reqObj['eventId'] = this.eventData.eventId;
                                    delete reqObj['documentAttachedIds'];
                                    this.CalenderService.updateCalenderEvent(reqObj).subscribe(
                                        data => {
                                            // this.toastr.success(data.statusMessage);
                                            // this.eventBack(data);
                                            if (!this.eventData.publishFlag) {
                                                let teamObj = {
                                                    "eventId": this.eventData.eventId,
                                                    "teamIdsToAdd": newAddteam,
                                                    "teamIdsToRemove": this.tempRemoveteam
                                                }
                                                this.CalenderService.updateTeam(teamObj).subscribe(
                                                    data => {
                                                    }, error => {
                                                        this.editLoader = false;
                                                        this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                                    }
                                                )
                                                let coachObj = {
                                                    "eventId": this.eventData.eventId,
                                                    "coachIdsToAdd": newAddcoach,
                                                    "coachToRemove": this.tempREmoveStaf
                                                }
                                                this.CalenderService.updateCoach(coachObj).subscribe(
                                                    data => {
                                                    }, error => {
                                                        this.editLoader = false;
                                                        this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                                    }
                                                )
                                                let athletObj = {
                                                    "eventId": this.eventData.eventId,
                                                    "athleteIdsToAdd": newAddathlet,
                                                    "athleteIdsToRemove": this.tempRemoveAthl
                                                }
                                                this.CalenderService.updateAthlet(athletObj).subscribe(
                                                    data => {
                                                    }, error => {
                                                        this.editLoader = false;
                                                        this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                                    }
                                                )
                                                let dateObj = {
                                                    "eventId": this.eventData.eventId,
                                                    "daysOfWeek": this.daysWeek,
                                                    "timeFrom": this.myDate,
                                                    "timeTo": this.myDateTo,
                                                    "dates": this.eventData.dateInfo.dates,
                                                }
                                                this.CalenderService.updateDate(dateObj).subscribe(
                                                    data => {
                                                    }, error => {
                                                        this.editLoader = false;
                                                        this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                                    }
                                                )
                                                if (this.canPublish) {
                                                    this.eventBack(data);
                                                } else {
                                                    this.ErrorshowService.showRespMesg(data);
                                                }
                                            } else {
                                                this.ErrorshowService.showRespMesg(data);
                                            }
                                            setTimeout(() => {
                                                this.editLoader = false;
                                                //this.eventBack(data);
                                                this.location.back();

                                            }, 3000)

                                        },
                                        error => {
                                            this.editLoader = false;
                                            this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                        }
                                    )
                                } else {
                                    this.CalenderService.createCalenderEvent(reqObj).subscribe(
                                        data => {
                                            if (data.statusCode == 201) {
                                                this.editLoader = false;
                                                if (this.canPublish) {
                                                    this.ErrorshowService.showRespMesg(data);
                                                    this.eventBack(data);
                                                } else {
                                                    this.ErrorshowService.showRespMesg(data);
                                                }
                                                // this.eventBack(data);
                                                this.location.back();
                                            }
                                        },
                                        error => {
                                            this.editLoader = false;
                                            this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                        }
                                    );
                                }
                            }, 1500);
                        }
                    },
                    err => {
                        this.editLoader = false;
                        this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                    }
                )
            } else if (!this.setCoverImage && this.setDocument) {
                var incr = 0;
                this.eventData.documents.forEach((docObj, item, Array) => {
                    incr++;
                    this.SettingService.saveFile(docObj.docFile).subscribe(
                        data => {
                            reqObj['documentAttachedIds'].push(data.fileKey);
                        },
                        err => {
                            this.editLoader = false;
                            this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                        },
                    )
                    if (Array.length == incr) {
                        setTimeout(() => {
                            if (this.param) {
                                reqObj['eventId'] = this.eventData.eventId;
                                delete reqObj['coverImageId'];
                                this.CalenderService.updateCalenderEvent(reqObj).subscribe(
                                    data => {
                                        // this.toastr.success(data.statusMessage);
                                        // this.eventBack(data);
                                        if (!this.eventData.publishFlag) {
                                            let teamObj = {
                                                "eventId": this.eventData.eventId,
                                                "teamIdsToAdd": newAddteam,
                                                "teamIdsToRemove": this.tempRemoveteam
                                            }
                                            this.CalenderService.updateTeam(teamObj).subscribe(
                                                data => {
                                                }, error => {
                                                    this.editLoader = false;
                                                    this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                                }
                                            )
                                            let coachObj = {
                                                "eventId": this.eventData.eventId,
                                                "coachIdsToAdd": newAddcoach,
                                                "coachToRemove": this.tempREmoveStaf
                                            }
                                            this.CalenderService.updateCoach(coachObj).subscribe(
                                                data => {
                                                }, error => {
                                                    this.editLoader = false;
                                                    this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                                }
                                            )
                                            let athletObj = {
                                                "eventId": this.eventData.eventId,
                                                "athleteIdsToAdd": newAddathlet,
                                                "athleteIdsToRemove": this.tempRemoveAthl
                                            }
                                            this.CalenderService.updateAthlet(athletObj).subscribe(
                                                data => {
                                                }, error => {
                                                    this.editLoader = false
                                                    this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                                }
                                            )
                                            let dateObj = {
                                                "eventId": this.eventData.eventId,
                                                "daysOfWeek": this.daysWeek,
                                                "timeFrom": this.myDate,
                                                "timeTo": this.myDateTo,
                                                "dates": this.eventData.dateInfo.dates,
                                            }
                                            this.CalenderService.updateDate(dateObj).subscribe(
                                                data => {
                                                }, error => {
                                                    this.editLoader = false
                                                    this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                                }
                                            )
                                            if (this.canPublish) {
                                                this.ErrorshowService.showRespMesg(data);
                                                this.eventBack(data);
                                            } else {
                                                this.ErrorshowService.showRespMesg(data);
                                            }
                                        } else {
                                            this.ErrorshowService.showRespMesg(data);
                                        }
                                        setTimeout(() => {
                                            this.editLoader = false;
                                            // this.eventBack(data);
                                            this.location.back();

                                        }, 3000)
                                    },
                                    error => {
                                        this.editLoader = false;
                                        this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                    }
                                )
                            } else {
                                this.CalenderService.createCalenderEvent(reqObj).subscribe(
                                    data => {
                                        if (data.statusCode == 201) {
                                            this.editLoader = false;
                                            if (this.canPublish) {
                                                this.ErrorshowService.showRespMesg(data);
                                                this.eventBack(data);
                                            } else {
                                                this.ErrorshowService.showRespMesg(data);
                                            }
                                            // this.eventBack(data);
                                            this.location.back();
                                        }
                                    },
                                    error => {
                                        this.editLoader = false;
                                        this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                    }
                                );
                            }
                        }, 1500);
                    }
                });
            } else {
                delete reqObj['coverImageId'];
                delete reqObj['documentAttachedIds'];
                setTimeout(() => {
                    if (this.param) {
                        reqObj['eventId'] = this.eventData.eventId;
                        delete reqObj['coverImageId'];
                        this.CalenderService.updateCalenderEvent(reqObj).subscribe(
                            data => {
                                // this.toastr.success(data.statusMessage);
                                // this.eventBack(data);
                                if (!this.eventData.publishFlag) {
                                    let teamObj = {
                                        "eventId": this.eventData.eventId,
                                        "teamIdsToAdd": newAddteam,
                                        "teamIdsToRemove": this.tempRemoveteam
                                    }
                                    this.CalenderService.updateTeam(teamObj).subscribe(
                                        data => {
                                        }, error => {
                                            this.editLoader = false;
                                            this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                        }
                                    )
                                    let coachObj = {
                                        "eventId": this.eventData.eventId,
                                        "coachIdsToAdd": newAddcoach,
                                        "coachToRemove": this.tempREmoveStaf
                                    }
                                    this.CalenderService.updateCoach(coachObj).subscribe(
                                        data => {
                                        }, error => {
                                            this.editLoader = false;
                                            this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                        }
                                    )
                                    let athletObj = {
                                        "eventId": this.eventData.eventId,
                                        "athleteIdsToAdd": newAddathlet,
                                        "athleteIdsToRemove": this.tempRemoveAthl
                                    }
                                    this.CalenderService.updateAthlet(athletObj).subscribe(
                                        data => {
                                        }, error => {
                                            this.editLoader = false;
                                            this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                        }
                                    )
                                    let dateObj = {
                                        "eventId": this.eventData.eventId,
                                        "daysOfWeek": this.daysWeek,
                                        "timeFrom": this.myDate,
                                        "timeTo": this.myDateTo,
                                        "dates": this.eventData.dateInfo.dates,
                                    }
                                    this.CalenderService.updateDate(dateObj).subscribe(
                                        data => {
                                        }, error => {
                                            this.editLoader = false;
                                            this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                                        }
                                    )
                                    if (this.canPublish) {
                                        this.ErrorshowService.showRespMesg(data);
                                        this.eventBack(data);
                                    } else {
                                        this.ErrorshowService.showRespMesg(data);
                                    }
                                } else {
                                    this.ErrorshowService.showRespMesg(data);
                                }
                                setTimeout(() => {
                                    this.editLoader = false
                                    // this.eventBack(data);
                                    this.location.back();
                                }, 3000)
                            },
                            error => {
                                this.editLoader = false;
                                this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                            }
                        )
                    } else {
                        this.CalenderService.createCalenderEvent(reqObj).subscribe(
                            data => {
                                if (data.statusCode == 201) {
                                    this.editLoader = false;
                                    if (this.canPublish) {
                                        this.ErrorshowService.showRespMesg(data);
                                        this.eventBack(data);
                                    } else {
                                        this.ErrorshowService.showRespMesg(data);
                                    }
                                    // this.eventBack(data);
                                    this.location.back();
                                }
                            },
                            error => {
                                this.editLoader = false;
                                this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                            }
                        );
                    }
                }, 1500);
            }
        }
    }

    formatDates(dates, cb): any {
        let formattedDates = [];
        dates.forEach((date, i) => {
            let dateObj = {};
            if (date.from) {
                dateObj['from'] = moment(date.from).format("YYYY-MM-DD") + 'T00:00:00Z';
            }
            if (date.to) {
                dateObj['to'] = moment(date.to).format("YYYY-MM-DD") + 'T00:00:00Z';
            }
            formattedDates.push(dateObj);
            if (dates.length - 1 == i) {
                console.log('formatteddates', formattedDates);
                cb(null, formattedDates);
            }
        })

        //return cb(dates);
    }
    gotoAttendanceView(): void {
        this.router.navigate(['/attendanceView/' + 'E0001/' + '281117081217'])
    }
    getImageUrl(id) {
        this.coverImg = this.rootUrl + 'file/' + id + '?authorization=' + localStorage.getItem('authorization') + '&docType=USER';        
    }
    formImageUrl(id) {
        return this.rootUrl + 'file/' + id + '?authorization=' + localStorage.getItem('authorization') + '&docType=USER'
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
    onTypeValue(value, type?: any): void {
        if (type == 'type') {
            let findObj = _.findWhere(this.subTypes, { id: value });
            console.log('objject', findObj);
            if (findObj['name'] == 'Social Event' || findObj['name'] == 'Competitions') {
                this.selectedTypeis = true;
            } else {
                this.selectedTypeis = false;
            }
            if(findObj['name'] =='Social Event') {
                this.selectedCapacityis = true;
            } else {
                this.selectedCapacityis = false;
            }
        }
        console.log(value);
        this.subTypesValue = [];
        var values = value.toLowerCase();
        console.log('subtype values', this.subTypes[values]);
        let object = _.findWhere(this.subTypes, { id: value });
        this.subTypesValue = object['subCategories'];
    }
    onChangeValue(): void {
        this.publish = true;
    }
    selectDateFrom(event, i) {

        this.eventData.dateInfo.dates[i].from = event;
    }
    selectDateTo(event, i) {
        this.eventData.dateInfo.dates[i].to = event;
    }

    coverImg1(img): void {
        // console.log(img)
        if (img == "img") {
            this.coverImgTypes = ["jpg", "gif", "bmp", "png", "jpeg"];
        } else {
            this.coverImgTypes = ["pdf", "PDF"];
        }

    }
    getPdfDoc(pdfid) {
        let doc = this.rootUrl + 'file/' + pdfid + '?authorization=' + localStorage.getItem('authorization');
        console.log('doc name', doc);
        let fileName = doc.substring(doc.lastIndexOf('/') + 1);
        console.log('doccccccccc', fileName);

    }

    //cancel event
    deleteEvent() {
        console.log('this.eventData', this.eventData);

        if (this.eventData && this.eventData.eventId) {
            this.editLoader = true;
            this.CalenderService.deleteEvent(this.eventData.eventId).subscribe(
                data => {
                    this.editLoader = false;
                    this.ErrorshowService.showRespMesg(data);
                    this.eventCancel();
                }, error => {
                    this.editLoader = false;
                    this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                })
        }
    };
}
