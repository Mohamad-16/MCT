import { Component, ViewChild, ElementRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { MdSnackBar } from '@angular/material';
import { Location } from '@angular/common';
import * as $ from "jquery";
import * as moment from "moment";
import { MapService } from '../services/errMapServices/errMapService';
import * as _ from 'underscore';
import { ConfirmBackModel } from '../shared/dialouges/newEventConfirmBack/confirmBackDialogue';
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
import { INgxMyDpOptions } from 'ngx-mydatepicker';
import { AmazingTimePickerService } from 'amazing-time-picker';
import { Observable } from 'rxjs/Observable';
import { } from "googlemaps";
import { Subscription } from 'rxjs';
import { EventCancelModel } from 'app/shared/eventCancel/eventCancel';
import { EventEmitter, Output } from '@angular/core';
@Component({
    selector: 'app-dashboard',
    templateUrl: './event_new.html',
    styleUrls: ['./event_new.scss']
})
export class Event_newComponent {
    @ViewChild('gmap') gmapElement: any;
    @ViewChild('addressText') addressText: ElementRef;
    @ViewChild('EventTitle') eventTitle: ElementRef;
    @ViewChild('EventType') eventType: ElementRef;
    @ViewChild('EventCapacity') eventCapacity: ElementRef;
    @ViewChild('EventLocation') eventLocation: ElementRef;
    @ViewChild('EventAddress') eventAddress: ElementRef;
    @ViewChild('EventMap') eventMap: ElementRef;
    @ViewChild('EventDescription') eventDescription: ElementRef;
    @ViewChild('EventWear') eventWear: ElementRef;
    @ViewChild('EventSeason') eventSeason: ElementRef;
    @ViewChild('EventDate') eventDates: ElementRef;
    @ViewChild('EventTime') eventTime: ElementRef;

    map: google.maps.Map;
    marker: google.maps.Marker
    geocoder: google.maps.Geocoder
    currentLocationSubscription: Subscription
    selectedTypeis = false;
    selectedTypeIsSocial = false;
    isParticipantDisplayed = false;
    selectedCapacityis = false;
    daysWeek: any = [];
    eventData: any;
    list_day: any;
    editLoader = false;
    locationError = false;
    addressError = false;
    capacityError = false;
    floorError = false;
    rootUrl: string = environment.apiHost;
    list_location: any;
    list_floor: any = [];
    dateFormat = "DD-MM-YYYY";
    locationIds: any = [];
    floorIds: any = [];
    setCoverImage = false;
    setDocument = false;
    docFile: any;
    coverImage: any;
    docTypes: any = ['jpg', 'jpeg', 'png', 'tif', 'tiff', 'gif', 'bmp', 'eps', 'raw', 'cr2', 'nef', 'orf', 'sr2'];
    coverImgTypes: any = ['jpg', 'jpeg', 'png', 'tif', 'tiff', 'gif', 'bmp', 'eps', 'raw', 'cr2', 'nef', 'orf', 'sr2'];
    fileSizes: any = [20, 400];
    fileSizes2: any = [20, 400];
    myaccord_status: any;
    coverImg: any;
    param: any;
    errorMap: any;
    timeFrom: any = moment().format("HH:mm")
    timeTo: any = moment().format("HH:mm")
    mytime: any = new Date();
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
    futureActiveDates: any = []
    eventDate: any;
    APIEventData: any;
    floorsOccupied = [];

    @ViewChild(NewTeamModel) newTeamModel: NewTeamModel;
    @ViewChild(NewlocationModel) newLocationModel: NewlocationModel;
    @ViewChild(AddAthleteModel) newAthleteModel: AddAthleteModel;
    @ViewChild(AddCoachModel) newCoachModel: AddCoachModel;
    @ViewChild(EventCancelModel) eventCancelModel: EventCancelModel;
    @ViewChild("EventPublish") eventPublishConfirmModel: ConfirmBackModel;
    @ViewChild("EventSaveAsDraft") eventSaveAsDraftConfirmModel: ConfirmBackModel;
    @ViewChild("EventUpdate") eventUpdateConfirmModel: ConfirmBackModel;
    @ViewChild("EventDelete") eventDeleteConfirmModel: ConfirmBackModel;

    EventDelete
    selectedTypeIsClass: boolean;
    selectedTypeIsTeam: boolean;
    seasonData: Array<any> = [];

    today = new Date()
    myOptions: INgxMyDpOptions = {
        // other options...
        dateFormat: 'dd-mm-yyyy',
        showTodayBtn: false,
        maxYear: 9999,
        disableDateRanges: [{ begin: { year: this.today.getFullYear(), month: this.today.getMonth() + 1, day: this.today.getDate() + 1 }, end: { year: 9999, month: 12, day: 31 } }],
    };
    teamSeason: boolean = false;
    teamTypeAvailable: boolean = false;
    selectedAthleteData: any;
    SimilarResult: any;
    SimilarAthlete: any;
    disSimilarAthlete: any;

    fromDateOptions: INgxMyDpOptions = {
        // other options...
        dateFormat: 'dd/mm/yyyy',
        showTodayBtn: true,
        maxYear: 9999,
        //disableDateRanges: [{ end: { year: this.today.getFullYear(), month: this.today.getMonth() + 1, day: this.today.getDate() + 1 }, begin: { year: 1970, month: 1, day: 1 } }],
    };

    toDateOptions: INgxMyDpOptions = {
        // other options...
        dateFormat: 'dd/mm/yyyy',
        showTodayBtn: true,
        maxYear: 9999,
        //disableDateRanges: [{ end: { year: this.today.getFullYear(), month: this.today.getMonth() + 1, day: this.today.getDate() + 1 }, begin: { year: 1970, month: 1, day: 1 } }],
    };
    selectedSeasonId: any;

    constructor(
        public toastr: ToastsManager,
        public ErrorshowService: ErrorshowService,
        private CalenderService: CalenderService,
        private SettingService: SettingService,
        private location: Location,
        private router: Router,
        private route: ActivatedRoute,
        public snackBar: MdSnackBar,
        private atp: AmazingTimePickerService
        // private newlocationModel: NewlocationModel
    ) {
        ////console.log(moment().format('LT') );

        this.editLoader = true;
        this.eventData = {
            coverImageId: '',
            title: '',
            type: '',
            subType: '',
            capacity: '',
            dateInfo: {
                dates: [{
                    from: new Date(),
                    to: new Date(),
                    fromModel: { jsdate: new Date() },
                    toModel: { jsdate: new Date() }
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
            },
            isStaffOnly: false,
            isACasualOnly: false,
            isCasual: false,
            season: ''
        }

        this.SettingService.getCalenderSetting().subscribe(
            data => {
                //console.log('calender list category', data.result);
                this.subTypes = data.result;
                //console.log("------------------subTypes", this.subTypes);
                if (this.subTypes.length > 0) {
                    this.eventData.type = this.subTypes[0].id
                    this.onTypeValue(this.subTypes[0].id, 'type')
                }

                this.route.params.subscribe(params => {
                    this.param = params.id
                });
                this.route.queryParams.subscribe(params => {
                    this.eventDate = params.date ? params.date : moment().startOf('day')
                });

                if (this.param) {
                    //console.log("parameter" + this.param);

                    this.logAmplitudeEvent('ADMIN_EVENT_UPDATE');
                    this.getEventDetails()

                } else {
                    this.editLoader = false;
                    this.logAmplitudeEvent('ADMIN_NEW_EVENT');
                    if (localStorage.getItem("TeamToAdd")) {
                        this.teamTypeAvailable = true;
                        let teamData = JSON.parse(localStorage.getItem('TeamToAdd'))
                        this.eventData.teams = [teamData];
                        //console.log("------------------subTypes", this.subTypes);

                        let teamTypeID = this.subTypes.filter((type) => {
                            return type.name === "Team"
                        }).map((team) => team.id)[0]
                        //console.log("teamTypeID----->", teamTypeID);

                        this.eventData.type = teamTypeID
                        this.onTypeValue(teamTypeID, 'type')
                        //console.log("***this.eventData.teams***", this.eventData.teams);
                    }

                    //console.log('not param check');
                }
            },
            err => {
                this.editLoader = false;
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
            }
        )
        this.getSeasonsList();
        this.SettingService.getLocationList().subscribe(
            data => {
                this.list_location = data.result;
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
    }


    getEventDetails() {
        this.editLoader = true
        var eventDetailReqObj = {
            "filters": {
                "type": "VALUE",
                "valueFilters": [
                    {
                        "key": "_id",
                        "value": this.param
                    }
                ]
            }
        };
        this.CalenderService.getCalenderList(eventDetailReqObj).subscribe(
            data => {
                if (data && data.result.length > 0) {
                    let income_data = data.result[0]
                    this.APIEventData = data.result[0]
                    //console.log('locations list ffffff', this.list_location);
                    if (income_data.locations.length > 0) {
                    }
                    // this.eventData =  JSON.parse(data);
                    if (income_data.coverImageId != "") {
                        this.coverImg = this.rootUrl + 'file/' + income_data.coverImageId + '?authorization=' + localStorage.getItem('authorization');
                    }
                    income_data.daysOfWeek.forEach(element => {
                        this.daysWeek.push(element);
                    });
                    if (this.daysWeek.length == 0) {
                        this.daysWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"]
                    }
                    income_data.locations.forEach(element => {
                        this.locationIds.push(element._id);
                    });
                    income_data.floors.forEach(element => {
                        this.floorIds.push(element._id);
                    });


                    this.eventData = {
                        coverImageId: income_data.coverImageId,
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
                        staffsCopy: income_data.staffs,
                        athletes: income_data.athletes,
                        athletesCopy: income_data.athletes,
                        publishFlag: income_data.publishFlag,
                        eventId: income_data._id,
                        documentAttachedIds: income_data.documentAttachedIds,
                        venue: income_data.venue.addr,
                        lat: income_data.venue.lat,
                        lon: income_data.venue.lon,
                        isStaffOnly: income_data.isStaffOnly ? income_data.isStaffOnly : false,
                        isACasualOnly: income_data.isOnlyCasualClass,
                        isCasual: income_data.isCasual ? (income_data.isOnlyCasualClass ? false : income_data.isCasual) : income_data.isCasual,

                        activeDates: income_data.activeDates,
                        cancelledActiveDates: income_data.cancelledActiveDates,
                        season: income_data.season
                    }
                    this.futureActiveDates = income_data.activeDates.filter(activeDate => {
                        return moment(activeDate).isSameOrAfter(moment())
                    })
                    this.onTypeValue(income_data.type[0]._id, 'type');
                    this.isCancelled = income_data.cancellationDate ? true : false;

                    if (income_data && income_data.timeFrom && income_data.timeTo) {
                        // this.myDate = income_data.timeFrom;
                        // this.myDateTo = income_data.timeTo;
                        this.timeFrom = moment(income_data.timeFrom, "hh:mm A").format("HH:mm");
                        this.timeTo = moment(income_data.timeTo, "hh:mm A").format("HH:mm");
                    }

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
                    income_data.dates.forEach((element, index) => {
                        let obj = {
                            from: new Date(element.from),
                            to: new Date(element.to),
                            fromModel: { jsdate: new Date(element.from) },
                            toModel: { jsdate: new Date(element.to) },
                            optional: index != 0
                        }

                        //console.log('event data vhec', obj);
                        this.eventData.dateInfo.dates.push(obj);
                    });

                    this.eventData.venue = income_data.venue
                    this.addFloorsList()
                    this.editLoader = false;
                    this.getSeasonsList();
                }
                else {
                    this.editLoader = false;
                    this.eventCancel()
                }
            },
            () => {
                this.editLoader = false;
                this.eventCancel()
            }
        );
    }

    // For getting current location
    getCurrentPosition(): Observable<Position> {
        return Observable.create((observer) => {
            navigator.geolocation.watchPosition((pos: Position) => {
                observer.next(pos);
            }),
                () => {
                    //console.log('Position is not available');
                },
            {
                enableHighAccuracy: true,
                timeout: 10000
            };
        });
    }

    placeMarkerAndPanTo(latLng, updateLocation = true) {
        if (this.marker) {
            this.marker.setMap(null)
        }
        this.marker = new google.maps.Marker({
            position: latLng,
            map: this.map,
            title: ''
        });
        //this.map.setZoom(15)
        this.map.panTo(latLng);

        if (updateLocation) {
            this.eventData.venue.lat = this.marker.getPosition().lat().toString()
            this.eventData.venue.lon = this.marker.getPosition().lng().toString()
            this.errorMap.remove("mapError")
        }
    }

    codeAddress(text) {
        //console.log("Address " + text)
        this.geocoder.geocode({ 'address': text }, (results, status) => {
            if (status.toString() == 'OK') {
                this.placeMarkerAndPanTo(results[0].geometry.location, true)
            }
            else {
                //console.log('Geocode was not successful for the following reason: ' + status);
            }
        });
    }

    configureMap(lat = 0.0, lon = 0.0, currentPosition = false) {
        var mapProp = {
            center: new google.maps.LatLng(lat, lon),
            zoom: 15,
            mapTypeId: google.maps.MapTypeId.ROADMAP
        };
        this.map = new google.maps.Map(this.gmapElement.nativeElement, mapProp);
        this.geocoder = new google.maps.Geocoder();
        this.placeMarkerAndPanTo(mapProp.center, false)
        this.map.addListener('click', (e) => {
            //console.log("Map Clicked")
            this.placeMarkerAndPanTo(e.latLng);
        });

        if (currentPosition) {
            navigator.geolocation.getCurrentPosition((position: Position) => {
                this.placeMarkerAndPanTo(new google.maps.LatLng(position.coords.latitude, position.coords.longitude), false)
                this.marker.setTitle("Your Current Location")
            }, () => {
                //console.log('Position is not available');
            }, { enableHighAccuracy: true, timeout: 10000 });
        }
    }

    ngOnInit() {
        this.selectedSeasonId = localStorage.getItem('selectedSeasonId')
        setTimeout(() => {
            $('.mat-list-item').removeClass('open');  // remoce active class
            $('.Calendar_state').addClass('open');// add open class
        }, 1000)
        this.errorMap = new MapService();
        this.list_day = [
            { day: 'Sun', value: 'SUN', active: true }, { day: 'Mon', value: 'MON', active: true }, { day: 'Tue', value: 'TUE', active: true },
            { day: 'Wed', value: 'WED', active: true }, { day: 'Thu', value: 'THU', active: true }, { day: 'Fri', value: 'FRI', active: true },
            { day: 'Sat', value: 'SAT', active: true }
        ];

        this.coverImg = '';


        this.myaccord_status = [false, false, false, false];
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
        //console.log('myDate result', this.myDate);
        if (this.showPicker === false) {
            this.showPicker = true;
        }
    }
    //log amplitude event 
    logAmplitudeEvent(eventName): void {
        let amplitudeData = {
            eventName: eventName,
            eventProperties: {}
        }
        this.ErrorshowService.logAmplitudeEvent(amplitudeData);
    };
    addDays(val) {
        // let indx = this.eventData['daysOfWeek'].findIndex(val);
        //console.log('days of week check', val);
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
        //console.log(val);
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

    openTimeFrom(timeFrom) {
        const amazingTimePicker = this.atp.open({
            time: timeFrom,
            changeToMinutes: true,
            arrowStyle: {
                background: '#9999ff',
            }
        });
        amazingTimePicker.afterClose().subscribe(time => {
            // this.selectedTime = time;
            this.timeFrom = time;
            //console.log(time)
        });
    }

    openTimeTo(timeTo) {
        const amazingTimePicker = this.atp.open({
            time: timeTo,
            changeToMinutes: true,

            arrowStyle: {
                background: '#9999ff',
            }
        });
        amazingTimePicker.afterClose().subscribe(time => {
            // this.selectedTime = time;
            this.timeTo = time;
            //console.log(time)
        });
    }

    getDisplayDispalyTime(hour24) {
        return moment(hour24, 'HH:mm').format('hh:mm A')
    }
    /*
     select the location
     */
    selectLocation(list, index) {
        //console.log(list);
        //console.log(index);
        for (let i = 0; i < this.list_location.length; i++) {
            //console.log(this.list_location[i]);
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
        // //console.log('location list', list);
        let indx = _.indexOf(this.locationIds, list.id);

        if (this.selectedTypeIsClass) {
            if (indx != -1) {
                this.locationIds.splice(indx, 1);
                this.selectedLocListArr = this.selectedLocListArr.filter(location => location.id != list.id);
                let curFloors = this.list_location[index].floors
                curFloors.forEach(
                    floor =>
                        this.list_floor = this.list_floor.filter(data => data.id != floor.id))
            } else {
                this.locationIds = [list.id];
                this.list_floor = this.list_location[index].floors
                this.selectedLocListArr = [list]
                this.floorIds = []
            }
        }
        else {
            if (indx != -1) {
                this.locationIds.splice(indx, 1);
                this.selectedLocListArr = this.selectedLocListArr.filter(location => location.id != list.id);
                let curFloors = this.list_location[index].floors
                curFloors.forEach(
                    floor =>
                        this.list_floor = this.list_floor.filter(data => data.id != floor.id))
            } else {
                this.locationIds.push(list.id);
                this.list_floor = this.list_floor.concat(this.list_location[index].floors);
                this.selectedLocListArr.push(list)
            }
        }
    }
    addFloor(list) {

        let indx = _.indexOf(this.floorIds, list.id);

        if (this.selectedTypeIsClass) {
            if (indx != -1) {
                this.floorIds = this.floorIds.filter(id => id != list.id);
            } else {
                this.floorIds = [list.id]
            }
        }
        else {
            if (indx != -1) {
                this.floorIds = this.floorIds.filter(id => id != list.id);
            } else {
                this.floorIds.push(list.id);
            }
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

    //while editing event
    addFloorsList() {
        if (this.list_location) {
            this.locationIds.forEach(eachLocId => {
                this.list_floor = this.list_floor.concat(this.list_location.find(loc => eachLocId === loc.id).floors);
            });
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
        let dateRangeCount = this.eventData.dateInfo.dates.length

        // Get end date from previous date range
        let lastDate = (dateRangeCount > 0) ? { jsdate: this.eventData.dateInfo.dates[dateRangeCount - 1].to } : { jsdate: new Date() }
        this.eventData.dateInfo.dates.push({
            from: lastDate.jsdate,
            to: lastDate.jsdate,
            fromModel: lastDate,
            toModel: lastDate,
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

    uploadDoc(event: any) {
        var reader = new FileReader();
        reader.onload = (e: FileReaderEvent) => {
            this.setDocument = true;
            //console.log(e);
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
        //console.log('res', res);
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
        this.newTeamModel.filterByType = this.selectedTypeIsTeam && this.eventData.subType != "" ? true : false;
        if (this.newTeamModel.filterByType) {
            this.newTeamModel.typeId = this.eventData.subType;
        }
        if (this.eventData.season) {
            this.newTeamModel.eventSeason = this.eventData.season
        }

        this.newTeamModel.openExportModel();
    }
    accord_addLocation(e) {
        e.stopPropagation();
        this.newLocationModel.openExportModel();
    }
    accord_addAthlete(e) {
        e.stopPropagation();
        if (this.eventData.season) {
            this.newAthleteModel.eventSeason = this.eventData.season
        }
        this.newAthleteModel.athleteCapacity = this.eventData.capacity
        this.newAthleteModel.openExportModel()
    }
    accord_addStaff(e) {
        e.stopPropagation();
        if (this.eventData.season) {
            this.newCoachModel.eventSeason = this.eventData.season
        }
        this.newCoachModel.openExportModel()
    }

    addNewTeam(res) {
        this.eventData.teams = res.selectedTeams;
        this.onChangeValue();
    }
    addNewAthlete(res) {
        // athletesCopy
        //console.log('response athlet', res);
        this.tempRemoveAthl = [];
        this.eventData.athletes = res.selectedData;
        if (this.eventData.athletesCopy) {
            this.eventData.athletesCopy.forEach(element => {
                if (res.selectedData.indexOf(element) < 0) {
                    this.tempRemoveAthl.push(element._id)
                }

            });
        }

        this.onChangeValue();
    }
    addNewCoach(res) {
        //console.log('response coach', res);
        this.tempREmoveStaf = [];
        this.eventData.staffs = res.selectedData;
        // res.selectedData.forEach(element => {
        //     this.eventData.staffs.push(element);
        // });
        if (this.eventData.staffsCopy) {
            this.eventData.staffsCopy.forEach(element => {
                if (res.selectedData.indexOf(element) < 0) {
                    this.tempREmoveStaf.push(element._id)
                }

            });
        }

        this.onChangeValue();
    }

    addNewLocation(res) {
        //console.log('ressss', res)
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

        //console.log('find obb remove athlet', findObj);
        //console.log('event data athlets', this.eventData.athletes);
        this.tempRemoveAthl.push(findObj._id);

        this.eventData.athletes.splice(indx, 1);
        this.onChangeValue();
    }
    accordd_remoAthletLoc(idx) {
        this.eventData.athletLocations.splice(idx, 1);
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
        // //console.log("Go Back Function");
        // this.router.navigate(['/Calendar'])
        localStorage.removeItem("TeamToAdd");
        this.location.back();
    }
    eventBack(res) {
        //console.log(res);
        if (this.param) {
            if (this.publish) {
                let pubObj = {
                    "eventId": this.eventData.eventId
                }
                this.CalenderService.publishFile(pubObj).subscribe(
                    data => {
                        this.editLoader = false;
                        data.result = "Successfully Published the Event"
                        this.ErrorshowService.showRespMesg(data);
                        this.eventCancel();
                    }, err => {
                        this.editLoader = false;
                        this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                    }
                )
            } else {
                this.editLoader = false;
                // this.toastr.success(res.statusMessage);
                this.eventCancel();
            }
        } else {
            this.editLoader = false;
            this.eventCancel();
        }
    }

    async saveAsDraft() {
        this.publish = false;
        if (this.validationOnSave()) {

            this.floorsOccupied = await this.checkForFloorUsage()

            var infoText = []
            if (this.floorsOccupied.length > 0) {
                this.floorsOccupied.forEach(floor => {
                    infoText.push("The Floor " + floor.name + " is already being used at " + floor.timeFrom + " - " + floor.timeTo)
                });
            }
            this.eventSaveAsDraftConfirmModel.additionalInfo = infoText
            this.eventSaveAsDraftConfirmModel.valueShowData = 1
            this.eventSaveAsDraftConfirmModel.openExportModel()
        }
    }

    async publishEvent() {
        this.publish = true;
        this.canPublish = true;
        if (this.validationOnSave()) {

            this.floorsOccupied = await this.checkForFloorUsage()

            var infoText = []
            if (this.floorsOccupied.length > 0) {
                this.floorsOccupied.forEach(floor => {
                    infoText.push("The Floor " + floor.name + " is already being used at " + floor.timeFrom + " - " + floor.timeTo)
                });
            }
            this.eventPublishConfirmModel.additionalInfo = infoText
            this.eventPublishConfirmModel.valueShowData = 2
            this.eventPublishConfirmModel.openExportModel()
        }
    }

    async updateEventDetails() {
        if (this.eventData.publishFlag) {
            this.publish = true;
        }
        if (this.validationOnSave()) {

            this.floorsOccupied = await this.checkForFloorUsage()

            var infoText = []
            if (this.floorsOccupied.length > 0) {
                this.floorsOccupied.forEach(floor => {
                    infoText.push("The Floor " + floor.name + " is already being used at " + floor.timeFrom + " - " + floor.timeTo)
                });
            }
            this.eventUpdateConfirmModel.additionalInfo = infoText
            this.eventUpdateConfirmModel.valueShowData = 5
            this.eventUpdateConfirmModel.openExportModel()
        }
    }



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
    checkMap() {
        if (this.selectedTypeis) {
            if (this.eventData.venue.lat == "" || this.eventData.venue.lat == undefined ||
                this.eventData.venue.lon == "" || this.eventData.venue.lat == undefined) {
                return true;
            } else {
                return false;
            }
        } else {
            return false;
        }
    }
    checkCapacity() {
        if (!this.selectedCapacityis) {
            if (this.eventData.capacity == "" || this.eventData.capacity == undefined) {
                return true;
            } else {
                return false;
            }
        } else {
            return true;
        }
    }

    validationOnSave() {

        this.errorMap = new MapService()

        var targetElement: any
        //console.log(this.eventData);

        if (!this.eventData.title || this.eventData.title == "") {
            this.errorMap.put("titleError", "Please enter the event title.")
            if (!targetElement) {
                targetElement = this.eventTitle.nativeElement
                targetElement.focus()
            }
        }
        else if (this.eventData.title.length < 3) {
            this.errorMap.put("titleError", "Title must contain at least 3 characters")
            if (!targetElement) {
                targetElement = this.eventTitle.nativeElement
                targetElement.focus()
            }
        }
        if (!this.eventData.type || this.eventData.type == "") {
            this.errorMap.put("typeError", "Please select the type of event.")
            if (!targetElement) {
                targetElement = this.eventType.nativeElement
                targetElement.focus()
            }
        }
        if (!this.selectedCapacityis && this.checkCapacity()) {
            //this.capacityError = true;
            this.errorMap.put("capacityError", "Please enter the capacity.")
            if (!targetElement) {
                targetElement = this.eventCapacity.nativeElement
                targetElement.focus()
            }
        }
        if (!this.eventData.season || this.eventData.season == "") {
            this.errorMap.put("eventSeasonReq", "Please select season dates.")
            if (!targetElement) {
                targetElement = this.eventSeason.nativeElement
                targetElement.focus()
            }
        }

        if (moment(this.timeTo, "HH:mm").isSameOrBefore(moment(this.timeFrom, "hh:mm A"))) {
            this.errorMap.put("timeError", "Please select valid time range")
            if (!targetElement) {
                targetElement = this.eventTime.nativeElement
            }
        }

        for (var date of this.eventData.dateInfo.dates) {
            if (moment(date.to).isBefore(moment(date.from))) {
                this.errorMap.put("dateError", "Please select valid date range(s)")
            }
            if (!targetElement) {
                targetElement = this.eventDates.nativeElement
            }
        }



        if (this.locationIds.length == 0) {
            this.errorMap.put("locationError", "Please select at least one location.")
            if (!targetElement) {
                targetElement = this.eventLocation.nativeElement
            }
        }
        if (!this.validateEventDatesWithSeason()) {
            this.errorMap.put("eventDateNotBwSeason", "Please select dates between season dates.")
            if (!targetElement) {
                targetElement = this.eventDates.nativeElement
            }
        }
        //  //console.log(this.selectedAthleteData.length , this.eventData.capacity,this.selectedAthleteData.length > this.eventData.capacity);
        // if(this.selectedAthleteData.length > this.eventData.capacity){


        //     this.errorMap.put( "Athelete can't be added more than capacity ")
        //     // if (!targetElement) {
        //     //     targetElement = this.eventDates.nativeElement
        //     // }
        // }
        if (this.checkAddress()) {
            //this.addressError = true
            this.errorMap.put("addressError", "Please enter the address.")
            if (!targetElement) {
                targetElement = this.eventAddress.nativeElement
                targetElement.focus()
            }
        }
        if (this.checkMap()) {
            this.errorMap.put("mapError", "Please mark the location in map")
            if (!targetElement) {
                targetElement = this.eventMap.nativeElement
            }
        }

        if (this.eventData.description == "" && this.publish) {
            this.errorMap.put("descriptionError", "Please enter the event description.")
            if (!targetElement) {
                targetElement = this.eventDescription.nativeElement
                targetElement.focus()
            }
        }
        if (this.eventData.toWear == "" && this.publish) {
            this.errorMap.put("wearError", "Please enter What to wear.")
            if (!targetElement) {
                targetElement = this.eventWear.nativeElement
                targetElement.focus()
            }
        }
        if (this.errorMap.isEmpty()) {
            return true;
        } else {
            targetElement.scrollIntoView({ behavior: "smooth", block: 'center' })
            return false;
        }
    }

    // Checks if the selected floor are being used already
    checkForFloorUsage(): Promise<any[]> {


        return new Promise((resolve, reject) => {
            try {

                if (this.floorIds.length > 0) {
                    var requestObject = {
                        "filters": {
                            "type": "BOTH",
                            "valueFilters": [{
                                key: "isActive",
                                value: true
                            }],
                            "rangeFilter": []
                        }

                    }

                    this.floorIds.forEach(floorID => {
                        requestObject.filters.valueFilters.push({
                            key: "floors._id",
                            value: floorID
                        })
                    });

                    var dates = []
                    this.formatDates(this.eventData.dateInfo.dates, (err, res) => {
                        if (!err) {
                            dates = res
                            res.forEach(date => {
                                requestObject.filters.rangeFilter.push({
                                    key: "activeDates",
                                    value: date
                                })
                            });
                        }
                    })

                    this.CalenderService.getCalenderList(requestObject).subscribe(
                        data => {

                            var floorIDsOccupied = []
                            var events = data.result
                            events.forEach(event => {
                                if (!this.param || (this.param && event._id != this.param)) {
                                    event.floors.forEach(floor => {
                                        if (this.floorIds.includes(floor._id)) {
                                            let floorOccupied = false
                                            event.activeDates.forEach(activeDate => {
                                                dates.forEach((dateRange) => {
                                                    if (this.enumerateDaysBetweenDates(moment(dateRange.from),
                                                        moment(dateRange.to),
                                                        this.containsAllWeekDays(this.daysWeek) ? [] : this.daysWeek).indexOf(activeDate) >= 0) {

                                                        if (this.dateRangeOverlaps(moment(this.timeFrom, "HH:mm").valueOf(),
                                                            moment(this.timeTo, "HH:mm").valueOf(),
                                                            moment(event.timeFrom, "hh:mm A").valueOf(),
                                                            moment(event.timeTo, "hh:mm A").valueOf())) {
                                                            floorOccupied = true
                                                        }

                                                    }
                                                })
                                            })
                                            if (floorOccupied) {
                                                floor['timeFrom'] = event.timeFrom
                                                floor['timeTo'] = event.timeTo
                                                floorIDsOccupied.push(floor)
                                            }
                                        }
                                    });
                                }
                            });
                            resolve(floorIDsOccupied);

                        },
                        error => {
                            //console.log(error);
                            resolve([])
                        }

                    )
                }
                else {
                    resolve([])
                }
            }
            catch (e) {
                //console.log(e);
                resolve([])
            }
        });
    }

    dateRangeOverlaps(a_start, a_end, b_start, b_end) {
        if (moment(b_start).isBetween(moment(a_start), moment(a_end), 'seconds', '[]') ||
            moment(b_end).isBetween(moment(a_start), moment(a_end), 'seconds', '[]') ||
            moment(a_start).isBetween(moment(b_start), moment(b_end), 'seconds', '[]') ||
            moment(a_end).isBetween(moment(b_start), moment(b_end), 'seconds', '[]')) {
            return true
        }
        return false;
    }

    enumerateDaysBetweenDates(startDate, endDate, days) {
        var dates = [];

        var currDate = moment(startDate).startOf('day');
        var lastDate = moment(endDate).startOf('day');

        do {
            if (days.length == 0 || (days.includes(currDate.clone().format('ddd').toUpperCase()))) {
                dates.push(currDate.clone().format("YYYY-MM-DDT00:00:00.000") + "Z");
            }
        }
        while (currDate.add(1, 'days').diff(lastDate) <= 0)
        return dates;
    };

    finalSave = async function () {

        if (this.validationOnSave()) {
            this.locationError = false;
            this.addressError = false;
            this.floorError = false;
            this.capacityError = false;
            this.editLoader = true;
            let teamId = [];
            let athlet = [];
            let coachId = [];
            let newAddteam = [];
            let newAddathlet = [];
            let newAddcoach = [];

            if (!this.eventData.isStaffOnly) {
                //We need not to send athlete for social event
                // if (this.selectedTypeIsSocial) {
                //     let athleteList = await this.getUsersFromSelectedLocations(true)
                //     athlet = athleteList.map((athlete) => {
                //         return athlete._id
                //     })
                // }
                // else {
                this.eventData.athletes.forEach(obj => {
                    athlet.push(obj._id);
                    if (obj.tId) {
                        newAddathlet.push(obj._id);
                    }
                });
                // }
            }
            if (!this.selectedTypeIsSocial) {
                this.eventData.teams.forEach(obj => {
                    teamId.push(obj._id);
                    if (obj.tId) {
                        newAddteam.push(obj._id);
                    }
                });
            }

            if (this.selectedTypeIsSocial) {
                // let coachList = await this.getUsersFromSelectedLocations(false)
                // coachId = coachList.map((staff) => {
                //     return staff._id
                // })
            }
            else {
                this.eventData.staffs.forEach(obj => {
                    coachId.push(obj._id);
                    if (obj.tId) {
                        newAddcoach.push(obj._id);
                    }
                });
            }

            var reqObj = {
                "coverImageId": "",
                "publishFlag": this.publish,
                "isLocationLevel": this.selectedTypeIsSocial ? true : false,
                "basicInfo": {
                    "type": this.eventData.type,
                    "subType": this.eventData.subType,
                    "classCapacity": this.eventData.capacity,
                    "tittle": this.eventData.title
                },
                "daysOfWeek": this.containsAllWeekDays(this.daysWeek) ? [] : this.daysWeek,
                "timeFrom": moment(this.timeFrom, "HH:mm").format("hh:mm A"),
                "timeTo": moment(this.timeTo, "HH:mm").format("hh:mm A"),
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
                    coachId,
                "isStaffOnly": this.eventData.isStaffOnly,
                "isACasualOnly": this.eventData.isACasualOnly,
                "isCasual": this.eventData.isCasual,
                "isOnlyCasualClass": this.eventData.isACasualOnly,
                "season": this.eventData.season

            };
            //console.log(this.selectedTypeIsSocial);

            if (this.selectedTypeIsSocial) {
                reqObj['locationsToAddUsers'] = this.locationIds
                reqObj.isLocationLevel = true
                delete reqObj.athletsIds;
                delete reqObj.staffIds
            }
            //console.log("reqobj('-')", reqObj);

            if (this.selectedCapacityis) {
                delete reqObj.basicInfo.classCapacity;
            }
            if (this.eventData.description == "" && !this.publish) {
                delete reqObj.description
            }
            if (this.eventData.toWear == "" && !this.publish) {
                delete reqObj.whatToWear
            }
            //console.log('reqObj', reqObj);
            this.formatDates(this.eventData.dateInfo.dates, (err, res) => {
                if (!err) {
                    reqObj['dates'] = res;
                }
            })
            //console.log('reqObj', reqObj);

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

            if (this.param) {
                reqObj['coverImageId'] = this.eventData.coverImageId ? this.eventData.coverImageId : ""
                reqObj['documentAttachedIds'] = this.eventData.documentAttachedIds ? this.eventData.documentAttachedIds : []
            }

            if (this.setCoverImage) {
                reqObj['coverImageId'] = await this.uploadFile(this.coverImage);
            }

            if (this.setDocument) {
                for (const doc of this.eventData.documents) {
                    var documentKey = await this.uploadFile(doc.docFile)
                    var document = {
                        id: documentKey,
                        fileName: doc.fileName
                    }
                    reqObj['documentAttachedIds'].push(document);
                }
            }

            if (this.eventData.athletLocations) {
                reqObj['isLocationLevel'] = true;
                reqObj['locationsToAddUsers'] = this.eventData.athletLocations.map(loc => loc['id'])
            }

            // if it is an edit
            if (this.param) {
                let oldFloorIds = _.pluck(this.APIEventData.floors, '_id');
                let updateFloor;
                //console.log(this.APIEventData.floors, this.floorIds, _.difference(oldFloorIds, this.floorIds));

                if (_.difference(oldFloorIds, this.floorIds).length > 0 || _.difference(this.floorIds, oldFloorIds).length > 0) {
                    updateFloor = {
                        floors: this.floorIds,
                        eventId: this.eventData.eventId
                    }
                }

                reqObj['eventId'] = this.eventData.eventId;
                this.updateEvent(reqObj, newAddteam, newAddcoach, newAddathlet, updateFloor)
            }
            // if it is a new event 
            else {
                this.createEvent(reqObj);
            }

        }
    }

    containsAllWeekDays(days): boolean {
        if (days.includes('SUN') && days.includes('MON') && days.includes('TUE') &&
            days.includes('WED') && days.includes('THU') && days.includes('FRI') && days.includes('SAT')) {
            return true
        }
        return false
    }

    getUsersFromSelectedLocations(isAthlete) {

        var requestObject = {
            "sort": [
                "+firstName"
            ],
            "filters": {
                "type": "VALUE",
                "valueFilters": [
                    {
                        "key": "scopes",
                        "value": isAthlete ? "ATHLET" : "COACH"
                    }
                ]
            },
            "pagination": {
                "page": 0,
                "limit": 0
            }
        }

        this.locationIds.forEach(locationID => {
            requestObject.filters.valueFilters.push({
                key: "prefLocationId._id",
                value: locationID
            })
        });

        return new Promise((resolve, reject) => {
            try {
                this.SettingService.getAtheletList(requestObject).subscribe(
                    data => {
                        resolve(data.result.data);
                        //console.log(isAthlete ? "Athletes Fetched" : "Staffs Fetched");
                    }, error => {
                        reject(JSON.parse(error._body));
                        this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                    }
                )
            }
            catch (e) {
                //console.log(isAthlete ? "Error fetching athletes " : "Error fetching staffs" + e);
            }
        });
    }

    uploadFile(file) {
        return new Promise((resolve, reject) => {
            try {
                this.CalenderService.saveFileUser(file).subscribe(
                    data => {
                        resolve(data.fileKey);
                        //console.log("File uploaded");
                    }, err => {
                        reject(JSON.parse(err._body));
                        this.editLoader = false;
                        this.ErrorshowService.Showerror(JSON.parse(err._body));
                    }
                )
            }
            catch (e) {
                //console.log("File upload error " + e);
            }
        });

    }

    updateTeam(teamObj) {
        return new Promise((resolve) => {
            try {
                this.CalenderService.updateTeam(teamObj).subscribe(
                    () => {
                        resolve();
                        //console.log("Teams updated");
                    }, error => {
                        resolve(JSON.parse(error._body));
                        this.editLoader = false;
                        this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                    }
                )
            }
            catch (e) {
                //console.log("Team update error " + e);
            }
        });
    }

    updateCoaches(coachObj) {
        return new Promise((resolve) => {
            try {
                this.CalenderService.updateCoach(coachObj).subscribe(
                    () => {
                        resolve();
                        //console.log("Coaches updated");
                    }, error => {
                        resolve(JSON.parse(error._body));
                        this.editLoader = false;
                        this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                    }
                )
            }
            catch (e) {
                //console.log("Coach update error " + e);
            }
        });
    }

    updateAthletes(athletObj) {
        return new Promise((resolve) => {
            try {
                this.CalenderService.updateAthlet(athletObj).subscribe(
                    () => {
                        resolve();
                        //console.log("Athletes Updated");
                    }, error => {
                        resolve(JSON.parse(error._body));
                        this.editLoader = false;
                        this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                    }
                )
            }
            catch (e) {
                //console.log("Athlete update error " + e);
            }
        });
    }

    updateEventBasicDetails(reqObj) {
        return new Promise((resolve, reject) => {
            try {
                this.CalenderService.updateCalenderEvent(reqObj).subscribe(
                    data => {
                        data.result = "Successfully Updated the Event. Please allow a few seconds for your request to be completed."
                        resolve(data);
                        //console.log("Event Basic Details Updated");
                    }, error => {
                        reject(JSON.parse(error._body));
                        this.editLoader = false;
                        this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                    }
                )
            }
            catch (e) {
                //console.log("Athlete update error " + e);
            }
        });
    }

    updateDate(dateObj) {
        return new Promise((resolve) => {
            try {
                this.CalenderService.updateDate(dateObj).subscribe(
                    () => {
                        resolve();
                    }, error => {
                        this.editLoader = false;
                        resolve(JSON.parse(error._body));
                        this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                    }
                )
            }
            catch (e) {
                //console.log("Athlete update error " + e);
            }
        });
    }

    updateFloor(floorObj) {
        return new Promise((resolve) => {
            try {
                this.CalenderService.updateFloor(floorObj).subscribe(
                    () => {
                        resolve();
                    }, error => {
                        this.editLoader = false;
                        resolve(JSON.parse(error._body));
                        this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                    }
                )
            }
            catch (e) {
                //console.log("Athlete update error " + e);
            }
        });
    }

    async updateEvent(reqObj, newAddteam, newAddcoach, newAddathlet, newFloor) {

        var promises = []
        if (newAddteam.length != 0 || this.tempRemoveteam.length != 0) {
            let teamObj = {
                "eventId": this.eventData.eventId,
                "teamIdsToAdd": newAddteam,
                "teamIdsToRemove": this.tempRemoveteam
            }
            promises.push(this.updateTeam(teamObj))
            //await this.updateTeam(teamObj)
        }

        if (newAddcoach.length != 0 || this.tempREmoveStaf.length != 0) {
            let coachObj = {
                "eventId": this.eventData.eventId,
                "coachIdsToAdd": newAddcoach,
                "coachToRemove": this.tempREmoveStaf
            }
            promises.push(this.updateCoaches(coachObj))
            //await this.updateCoaches(coachObj);
        }

        if (newAddathlet.length != 0 || this.tempRemoveAthl.length != 0) {
            let athletObj = {
                "eventId": this.eventData.eventId,
                "athleteIdsToAdd": newAddathlet,
                "athleteIdsToRemove": this.tempRemoveAthl
            }
            promises.push(this.updateAthletes(athletObj))
            //await this.updateAthletes(athletObj);
        }

        let dateObj = {
            "eventId": this.eventData.eventId,
            "daysOfWeek": this.containsAllWeekDays(this.daysWeek) ? [] : this.daysWeek,
            "timeFrom": moment(this.timeFrom, "HH:mm").format("hh:mm A"),
            "timeTo": moment(this.timeTo, "HH:mm").format("hh:mm A"),
        }

        //Update dates only if they are changed

        this.formatDates(this.eventData.dateInfo.dates, (err, res) => {
            if (!err) {
                dateObj['dates'] = res;
                var datesDiffer = !_.isEqual(this.APIEventData.dates, dateObj['dates'])
                if (datesDiffer || !_.isEqual(dateObj.daysOfWeek.sort(), this.APIEventData.daysOfWeek.sort()) || dateObj.timeFrom != this.APIEventData.timeFrom || dateObj.timeTo != this.APIEventData.timeTo) {
                    promises.push(this.updateDate(dateObj))
                }
            }
        })



        if (newFloor) {
            promises.push(this.updateFloor(newFloor))
        }

        await Promise.all(promises)
        //await this.updateDate(dateObj)
        var data = await this.updateEventBasicDetails(reqObj);
        if (this.canPublish) {
            this.eventBack(data);
        } else {
            this.editLoader = false;
            this.ErrorshowService.showRespMesg(data);
            this.eventCancel();
        }

    }

    createEvent(reqObj) {
        this.CalenderService.createCalenderEvent(reqObj).subscribe(
            data => {
                if (data.statusCode == 201) {
                    localStorage.removeItem("TeamToAdd")
                    this.editLoader = false;
                    if (this.canPublish) {
                        data.result = "Successfully created the event. Please allow a few seconds for your request to be completed."
                        this.ErrorshowService.showRespMesg(data);
                    } else {
                        data.result = "Successfully Drafted the Event. Please allow a few seconds for your request to be completed."
                        this.ErrorshowService.showRespMesg(data);
                    }
                    this.eventBack(data);
                }

                else {
                    this.ErrorshowService.showRespMesg(data);
                }
            },
            error => {
                this.editLoader = false;
                this.ErrorshowService.showRespMesg(JSON.parse(error._body));
            }
        );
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
                //console.log('formatteddates', formattedDates);
                cb(null, formattedDates);
            }
        })
    }
    gotoAttendanceView(): void {
        localStorage.setItem('currentEventData', JSON.stringify(this.APIEventData))
        this.router.navigate(['/attendanceView/' + this.param], { queryParams: { date: this.eventDate } })
    }
    getImageUrl(id) {
        this.coverImg = this.rootUrl + 'file/' + id + '?authorization=' + localStorage.getItem('authorization') + '&docType=USER';
    }
    formImageUrl(id) {
        return this.rootUrl + 'file/' + id + '?authorization=' + localStorage.getItem('authorization') + '&docType=USER'
    }

    configureGeocode() {
        Observable.fromEvent(this.addressText.nativeElement, 'keyup')
            // get value
            .map((evt: any) => evt.target.value)
            // emit after 1s of silence
            .debounceTime(1000)
            // emit only if data changes since the last emit       
            .distinctUntilChanged()
            // subscription
            .subscribe((text: string) => this.codeAddress(text));
    }

    onSubTypeSelect(typeId) {
        if (this.selectedTypeIsTeam && this.eventData.teams.length > 0 && !this.param) {
            this.eventData.teams = this.eventData.teams.filter((team) => {
                if (!_.isEmpty(team.typeId)) {
                    return team.typeId[0]._id === typeId
                }
                return false
            })
            // setTimeout(() => {
            //     this.ErrorshowService.showInformation("Alert", "Some teams you added before are removed as you changed the type. Add teams under the selected type.");
            // }, 500)

        }
    }
    numberOnly(event): boolean {
        const charCode = (event.which) ? event.which : event.keyCode;
        if (charCode > 31 && (charCode < 48 || charCode > 57)) {
            return false;
        }
        return true;

    }
    onTypeValue(value, type?: any): void {
        if (type == 'type') {
            let findObj = _.findWhere(this.subTypes, { id: value });
            //console.log('object', findObj);
            if (findObj['name'] == 'Class') {
                this.selectedTypeIsClass = true
                if (!this.param) {
                    this.locationIds = []
                    this.floorIds = []
                    this.selectedLocListArr = []
                    this.eventData.teams = []
                }
            }
            else {
                this.selectedTypeIsClass = false
                this.eventData.isCasual = false
                this.eventData.isOnlyCasualClass = false
            }

            if (findObj['name'] == 'Team') {
                this.selectedTypeIsTeam = true
            }
            else {
                this.selectedTypeIsTeam = false
            }
            if (findObj['name'] == 'Social Event' || findObj['name'] == 'Competitions') {

                if (findObj['name'] == 'Social Event') {
                    this.selectedTypeIsSocial = true
                }
                else {
                    this.selectedTypeIsSocial = false
                }
                this.selectedTypeis = true;
                if (this.param) {
                    setTimeout(() => {
                        this.configureMap(this.eventData.lat, this.eventData.lon)
                        this.configureGeocode()
                    }, 3000);
                }
                else {
                    setTimeout(() => {
                        this.configureMap(0.0, 0.0, true)
                        this.configureGeocode()
                    }, 3000);
                }

            } else {
                this.selectedTypeis = false;
                this.selectedTypeIsSocial = false
            }
            if (findObj['name'] == 'Social Event') {
                this.selectedCapacityis = true;
            } else {
                this.selectedCapacityis = false;
            }
        }
        //console.log(value);
        this.eventData.subType = ''
        this.subTypesValue = [];
        var values = value.toLowerCase();
        //console.log('subtype values', this.subTypes[values]);
        let object = _.findWhere(this.subTypes, { id: value });
        this.subTypesValue = object['subCategories'];
    }
    onSelectSeason(seasonId): void {
        let selectedSeason = this.seasonData.find(data => data._id == seasonId);
        // //console.log("selectedSeason>>>>>>>>",selectedSeason)
        //console.log("selectedSeason.startDate", selectedSeason.startDate)
        if (selectedSeason) {
            let seasonStartDate = new Date(selectedSeason.startDate)
            seasonStartDate.setDate(seasonStartDate.getDate() - 1)
            let seasonEndDate = new Date(selectedSeason.endDate)
            seasonEndDate.setDate(seasonEndDate.getDate() + 1)


            this.fromDateOptions = this.toDateOptions = {
                // other options...
                dateFormat: 'dd/mm/yyyy',
                showTodayBtn: true,
                maxYear: 9999,
                disableUntil: {
                    year: seasonStartDate.getFullYear(),
                    month: seasonStartDate.getMonth() + 1,
                    day: seasonStartDate.getDate()
                },
                disableSince: {
                    year: seasonEndDate.getFullYear(),
                    month: seasonEndDate.getMonth() + 1,
                    day: seasonEndDate.getDate(),
                }
            }
            //disableDateRanges: [{ end: { year: this.today.getFullYear(), month: this.today.getMonth() + 1, day: this.today.getDate() + 1 }, begin: { year: 1970, month: 1, day: 1 } }],
        }


        this.validateEventDatesWithSeason(true)
        //console.log(this.fromDateOptions)




        if (!_.isEmpty(selectedSeason) && selectedSeason.startDate != "") {
            //console.log("in to if")
            this.isParticipantDisplayed = true
        }
        else {
            //console.log("in to else")
            this.isParticipantDisplayed = false
        }

    }
    onChangeValue(): void {
        //this.publish = true;
    }
    selectDateFrom(event, i) {

        setTimeout(() => {
            // //console.log("From Date", this.eventData.dateInfo.dates[i])
            // //console.log("From Date", this.eventData.dateInfo.dates[i].fromModel.jsdate)
            this.eventData.dateInfo.dates[i].from = this.eventData.dateInfo.dates[i].fromModel.jsdate

            if (moment(this.eventData.dateInfo.dates[i].to).isBefore(moment(this.eventData.dateInfo.dates[i].from))) {
                this.eventData.dateInfo.dates[i].toModel = { jsdate: this.eventData.dateInfo.dates[i].fromModel.jsdate }
                this.eventData.dateInfo.dates[i].to = this.eventData.dateInfo.dates[i].from
            }
            // //console.log("From Date", this.eventData.dateInfo.dates[i].from)
        }, 500);

    }
    selectDateTo(event, i) {

        setTimeout(() => {
            // //console.log("To Date", this.eventData.dateInfo.dates[i])
            // //console.log("To Date", this.eventData.dateInfo.dates[i].toModel.jsdate)
            this.eventData.dateInfo.dates[i].to = this.eventData.dateInfo.dates[i].toModel.jsdate;

            if (moment(this.eventData.dateInfo.dates[i].from).isAfter(moment(this.eventData.dateInfo.dates[i].to))) {
                this.eventData.dateInfo.dates[i].fromModel = { jsdate: this.eventData.dateInfo.dates[i].toModel.jsdate }
                this.eventData.dateInfo.dates[i].from = this.eventData.dateInfo.dates[i].to
            }
            // //console.log("To Date", this.eventData.dateInfo.dates[i].to)
        }, 500);
    }

    coverImg1(img): void {
        // //console.log(img)
        if (img == "img") {
            this.coverImgTypes = ['jpg', 'jpeg', 'png', 'tif', 'tiff', 'gif', 'bmp', 'eps', 'raw', 'cr2', 'nef', 'orf', 'sr2'];
        } else {
            this.coverImgTypes = ["pdf", "PDF"];
        }

    }
    getPdfDoc(pdfid) {
        let doc = this.rootUrl + 'file/' + pdfid + '?authorization=' + localStorage.getItem('authorization');
        //console.log('doc name', doc);
        let fileName = doc.substring(doc.lastIndexOf('/') + 1);
        //console.log('doccccccccc', fileName);

    }

    //cancel event
    deleteEvent() {
        //console.log('this.eventData', this.eventData);

        if (this.eventData && this.eventData.eventId) {
            this.editLoader = true;
            this.CalenderService.deleteEvent(this.eventData.eventId).subscribe(
                data => {
                    this.editLoader = false;
                    this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: "Successfuly Deleted the Event" });
                    this.eventCancel();
                }, error => {
                    this.editLoader = false;
                    this.ErrorshowService.showRespMesg(JSON.parse(error._body));
                })
        }
    };

    async cancelEvent(res) {
        this.editLoader = true
        //console.log(res)
        var promises = []
        var cancelRequest = {
            id: this.param,
            cancellingDate: ""
        }
        var undoCancelRequest = {
            id: this.param,
            undoCancellingDate: ""
        }
        if (res.isAllCancelled) {
            this.deleteEvent()
        }
        else {
            //console.log("res.selectedActiveDates=====>", res.selectedActiveDates, res.selectedActiveDates.length)
            if (res.selectedActiveDates.length && res.selectedActiveDates.length != 0) {
                promises.push(this.updateCancelEvent(res, cancelRequest));
            }
            if (res.unDoSelectedActiveDates && res.unDoSelectedActiveDates.length != 0) {
                promises.push(this.updateUndoCancelEvent(res, undoCancelRequest));

            }
            await Promise.all(promises)
            this.editLoader = false
            this.ErrorshowService.showRespMesg({ statusCode: '200', result: "Successfully cancelled the event on selected dates." });
            this.getEventDetails()
        }

    }
    updateUndoCancelEvent(res: any, undoCancelRequest) {
        res.unDoSelectedActiveDates.forEach(activeDate => {
            undoCancelRequest.undoCancellingDate = moment(activeDate).format("YYYY-MM-DD")

            return new Promise((resolve) => {
                try {
                    this.CalenderService.unDoCancelEvent(undoCancelRequest).subscribe(
                        () => {
                            resolve();
                        }, error => {
                            resolve(JSON.parse(error._body));
                        }
                    )
                }
                catch (e) {
                    //console.log("Athlete update error " + e);
                }
            })

        });
    }
    updateCancelEvent(res, cancelRequest) {
        //console.log("=---=---=>", cancelRequest);

        res.selectedActiveDates.forEach(activeDate => {
            cancelRequest.cancellingDate = moment(activeDate).format("YYYY-MM-DD")

            return new Promise((resolve) => {
                try {
                    this.CalenderService.cancelEvent(cancelRequest).subscribe(
                        () => {
                            resolve();
                        }, error => {
                            resolve(JSON.parse(error._body));
                        }
                    )
                }
                catch (e) {
                    //console.log("Athlete update error " + e);
                }
            })

        });
    }

    openEventCancelModel() {

        if (!this.eventData.publishFlag) {
            this.eventDeleteConfirmModel.valueShowData = 8
            this.eventDeleteConfirmModel.openExportModel()
        }
        else {
            this.eventCancelModel.openExportModel()
        }


    }

    checkAddToCasualClass() {
        if (this.eventData.isCasual) {
            this.eventData.isACasualOnly = false
        }
    }

    checkOnlyCasualClass() {
        if (this.eventData.isACasualOnly) {
            this.eventData.isCasual = false
        }
    }

    //Event dates should be selected between season dates
    validateEventDatesWithSeason(changeDates = false) {
        let valid = true;

        let selectedSeason = this.seasonData.find(data => data._id == this.eventData.season);
        if (selectedSeason && Array.isArray(this.eventData.dateInfo.dates) && this.eventData.dateInfo.dates.length > 0) {
            let count = 0
            for (const date of this.eventData.dateInfo.dates) {

                if (date && date.from && date.to) {
                    if (!moment(date.from).set({ hour: 0, minutes: 0, seconds: 0 })
                        .isSameOrAfter(moment(selectedSeason.startDate).startOf('day'))) {

                        if (changeDates) {
                            this.eventData.dateInfo.dates[count].from = new Date(selectedSeason.startDate)
                            this.eventData.dateInfo.dates[count].fromModel = { jsdate: new Date(selectedSeason.startDate) }
                        }
                        valid = false
                    }
                    else if (!moment(date.from).set({ hour: 23, minutes: 59, seconds: 59 })
                        .isSameOrBefore(moment(selectedSeason.endDate).endOf('day'))) {
                        if (changeDates) {
                            this.eventData.dateInfo.dates[count].from = new Date(selectedSeason.endDate)
                            this.eventData.dateInfo.dates[count].fromModel = { jsdate: new Date(selectedSeason.endDate) }
                        }
                        valid = false
                    }

                    if (!moment(date.to).set({ hour: 23, minutes: 59, seconds: 59 })
                        .isSameOrBefore(moment(selectedSeason.endDate).endOf('day'))) {
                        if (changeDates) {
                            this.eventData.dateInfo.dates[count].to = new Date(selectedSeason.endDate)
                            this.eventData.dateInfo.dates[count].toModel = { jsdate: new Date(selectedSeason.endDate) }
                        }
                        valid = false
                    }
                    else if (!moment(date.to).set({ hour: 0, minutes: 0, seconds: 0 })
                        .isSameOrAfter(moment(selectedSeason.startDate).startOf('day'))) {
                        if (changeDates) {
                            this.eventData.dateInfo.dates[count].to = new Date(selectedSeason.startDate)
                            this.eventData.dateInfo.dates[count].toModel = { jsdate: new Date(selectedSeason.startDate) }
                        }
                        valid = false
                    }
                }
                count++
            }
        }

        return valid
    }

    getSeasonsList(): void {

        let filters = {
            "pagination": {
                "page": 0,
                "index": 0,
                "limit": 0
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": []
            },
            "sort": [
                "+startDate"
            ]
        }

        if (!this.param) {
            filters.filters.valueFilters.push({
                "key": "isEnded",
                "value": false
            })
        }
        this.SettingService.getSeasonDatesList(filters).subscribe(res => {
            if (res && res['result'] && res['result']['data']) {
                this.seasonData = res['result']['data'];

                if (!this.param && this.seasonData.length > 0) {

                    if (localStorage.getItem("TeamToAdd")) {
                        this.teamSeason = true;
                        let teamData = JSON.parse(localStorage.getItem('TeamToAdd'))
                        //console.log("***teamData***", teamData.season);
                        this.eventData.season = teamData.season;
                        this.onSelectSeason(teamData.season);
                    }
                    else {

                        //   harinetha  this.eventData.season = this.seasonData[0]._id
                        if (this.selectedSeasonId == "All Season") {
                            this.eventData.season = this.seasonData[0]._id
                            this.onSelectSeason(this.seasonData[0]._id);
                        } else {
                            this.eventData.season = this.selectedSeasonId
                            this.onSelectSeason(this.selectedSeasonId);
                        }

                    }

                }
                else {
                    this.onSelectSeason(this.eventData.season)
                }

            }
        }, err => {

        });
    }

    //check past date
    checkPastDate() {
        if (moment(this.eventDate).isBefore(moment().startOf("day"))) {
            //console.log(moment(this.eventDate.isBefore(moment().startOf("day"))))
            return true;
        }
    }
    checkSeasonStarted() {
        let selectedSeason = this.seasonData.find(data => data._id == this.eventData.season);
        if (selectedSeason) {
            let startDate = moment(selectedSeason.startDate).set({ hours: 0, minutes: 0, seconds: 0 }).toISOString()
            return selectedSeason && moment(startDate).isSameOrAfter(moment())
        }
        else
            return 0;

    }
}
