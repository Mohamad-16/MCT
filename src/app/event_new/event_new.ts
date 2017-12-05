import { Component, ViewChild } from '@angular/core';
import { Router , ActivatedRoute } from '@angular/router';
import {MdSnackBar} from '@angular/material';
import { Location } from '@angular/common';
import * as $ from "jquery";
import * as moment from "moment";
import _date = moment.unitOfTime._date;
import {REGEX} from "../services/regx.service";
import {MESSAGES} from "../services/messages/messages.services";
import {MapService} from '../services/errMapServices/errMapService';
import * as _ from 'underscore';
import {NewTeamModel} from '../shared/newTeam/newTeamDialouge';
import {AddAthleteModel} from '../shared/addAthlete/addAthleteDialouge';
import {AddCoachModel} from '../shared/addCoach/addCoachDialouge';
import {FileReaderEvent} from "../interface/fileReader.interface";


@Component({
  selector: 'app-dashboard',
  templateUrl: './event_new.html',
  styleUrls: ['./event_new.scss']
})
export class Event_newComponent {

  eventData : any;
    list_day : any;
    // modified
    list_location: any;
    //
    docTypes : any = ['pdf' , 'PDF'];
    coverImgTypes :any = ["jpg","gif","bmp","png","jpeg"];
    fileSizes : any = [5, 20]
    myaccord_status :any;
    coverImg : any;
    param : any;
    errorMap : any;
    mytime: Date = new Date();
    myDate = moment(new Date()).format('LT');
    myDate1: any;
    myDateTo = moment(new Date()).add(1000000, 'milliseconds').format('LT');
    myDateTo1 : any;
    staffAddandance: any;
    athletAttandance: any;
    arrowkeys: boolean = false;
    publish: boolean = false;
    staffAddanceView: any = [];
    athletAttandanceView: any = [];
    @ViewChild(NewTeamModel) newTeamModel: NewTeamModel;
    @ViewChild(AddAthleteModel) newAthleteModel: AddAthleteModel;
    @ViewChild(AddCoachModel) newCoachModel: AddCoachModel;
    constructor(private location: Location, private router: Router , private route: ActivatedRoute, public snackBar: MdSnackBar){
        //console.log(moment().format('LT') );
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

  ngOnInit(){
      setTimeout(()=>{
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

      },1000)
      this.errorMap = new MapService();
      this.list_day = [
          {day : 'Sun' , active : true} , {day : 'Mon' , active : true}, {day : 'Tue' , active : true} ,
          {day : 'Wed' , active : true}, {day : 'Thu' , active : true} , {day : 'Fri' , active : true} ,
          {day : 'Sat' , active : true}
      ];
      //modified
      this.list_location=[
          {name: 'Brisbane',active:true}, {name:'Melbourne', active:true},{name:'Sydney',active:true}
      ]
      this.coverImg = '';
    this.eventData = {
        title : 'United Event',
        type : '',
        subType : '',
        capacity : '',
        dateInfo : {
          dates : [{
            from  : new Date(),
              to : new Date(),
          }],
            days : []
        },
        location : [],
        description : '',
        toWear : '',
        documents : [
            { fileName : "Practicewearrules.pdf"},
            { fileName : "event info.pdf"},
            { fileName : "Practicewearrules.pdf"},
        ],
        teams : [
            {
                "name": "Bandits",
                "id" : "A0033",
                "location" : "QLD",
                "statusView": "Present"
            },
            {
                "name": "Blaze",
                "id" : "A0034",
                "location" : "NSW",
                "statusView": "Absent"
            },
            {
                "name": "Bombshells",
                "id" : "A0035",
                "location" : "New South Wales",
                "statusView": "Maybe"
            },
        ],
        staffs : [
            {
                "name": "Belle Lindsay",
                "gender": "Male",
                "id" : "C0012",
                "contact" : "+61 9241 4100",
                "primaryParent" : "Linda John",
                "pContact" : "+61 8686 2518",
                "emergencyContactName" : "Chase, Micah M.",
                "emergencyContact" : "+40 4654654654",
                "location" : "Melbourne",
                "status" : "available",
                "activeInactive" : "Active",
                "type" : "Staff",
                "formStatus" : "Downloaded",
                "imageUrl":"../../assets/cheerTribeImages/progImg3.png",
                "statusView": "Maybe"
            },
            {
                "name": "Mckenzie, Melvin S.",
                "gender": "female",
                "id" : "C0013",
                "contact" : "+61 0406 0170",
                "primaryParent" : "Belle Lindsay",
                "pContact" : "+61 0263 8829",
                "emergencyContactName" : "Oneil, Erasmus X.",
                "emergencyContact" : "+40 4654654654",
                "status" : "available",
                "activeInactive" : "Active",
                "type" : "Staff",
                "formStatus" : "Downloaded",
                "imageUrl":"../../assets/cheerTribeImages/progImg4.png",
                "statusView": "Present"
            },
        ],
        athletes : [
            {
                "name": "Belle Lindsay",
                "gender": "Male",
                "company": "aaaa",
                "age": 22,
                "id" : "A0011",
                "contact" : "+61 9241 4100",
                "primaryParent" : "Linda John",
                "pContact" : "+61 8686 2518",
                "emergencyContactName" : "Chase, Micah M.",
                "emergencyContact" : "+40 4654654654",
                "location" : "Melbourne",
                "status" : "available",
                "activeInactive" : "Active",
                "value": "Belle Lindsay",
                "imageUrl":"../../assets/cheerTribeImages/progImg7.png",
                "statusView": "Absent"
            },
            {
                "name": "Mckenzie, Melvin S.",
                "gender": "female",
                "company": "aaaa",
                "age": 22,
                "id" : "A0012",
                "contact" : "+61 0406 0170",
                "primaryParent" : "Belle Lindsay",
                "pContact" : "+61 0263 8829",
                "emergencyContactName" : "Oneil, Erasmus",
                "emergencyContact" : "+40 4654654654",
                "location" : "Queensland",
                "status" : "available",
                "activeInactive" : "Active",
                "imageUrl":"../../assets/cheerTribeImages/progImg6.png",
                "statusView":"Maybe"
            },
        ]
    }
    // this.staffAddandance= {
    //     present : [
    //         {
    //             "name": "Mckenzie, Melvin S.",
    //             "gender": "female",
    //             "id" : "C0013",
    //             "contact" : "+61 0406 0170",
    //             "primaryParent" : "Belle Lindsay",
    //             "pContact" : "+61 0263 8829",
    //             "emergencyContactName" : "Oneil, Erasmus X.",
    //             "emergencyContact" : "+40 4654654654",
    //             "status" : "available",
    //             "activeInactive" : "Active",
    //             "type" : "Staff",
    //             "formStatus" : "Downloaded",
    //             "imageUrl":"../../assets/cheerTribeImages/progImg4.png",
    //             "statusView": "Present"
    //         }
    //     ],
    //     absent : [
    //         {
    //             "name": "Belle Lindsay",
    //             "gender": "Male",
    //             "id" : "C0012",
    //             "contact" : "+61 9241 4100",
    //             "primaryParent" : "Linda John",
    //             "pContact" : "+61 8686 2518",
    //             "emergencyContactName" : "Chase, Micah M.",
    //             "emergencyContact" : "+40 4654654654",
    //             "location" : "Melbourne",
    //             "status" : "available",
    //             "activeInactive" : "Active",
    //             "type" : "Staff",
    //             "formStatus" : "Downloaded",
    //             "imageUrl":"../../assets/cheerTribeImages/progImg3.png",
    //             "statusView": "Maybe"
    //         }
    //     ],
    //     maybe : []
    // }
    // this.athletAttandance ={
    //     present : [],
    //     absent : [{
    //         "name": "Belle Lindsay",
    //         "gender": "Male",
    //         "company": "aaaa",
    //         "age": 22,
    //         "id" : "A0011",
    //         "contact" : "+61 9241 4100",
    //         "primaryParent" : "Linda John",
    //         "pContact" : "+61 8686 2518",
    //         "emergencyContactName" : "Chase, Micah M.",
    //         "emergencyContact" : "+40 4654654654",
    //         "location" : "Melbourne",
    //         "status" : "available",
    //         "activeInactive" : "Active",
    //         "value": "Belle Lindsay",
    //         "imageUrl":"../../assets/cheerTribeImages/progImg7.png",
    //         "statusView": "Absent"
    //     }],
    //     maybe : [
    //         {
    //             "name": "Mckenzie, Melvin S.",
    //             "gender": "female",
    //             "company": "aaaa",
    //             "age": 22,
    //             "id" : "A0012",
    //             "contact" : "+61 0406 0170",
    //             "primaryParent" : "Belle Lindsay",
    //             "pContact" : "+61 0263 8829",
    //             "emergencyContactName" : "Oneil, Erasmus",
    //             "emergencyContact" : "+40 4654654654",
    //             "location" : "Queensland",
    //             "status" : "available",
    //             "activeInactive" : "Active",
    //             "imageUrl":"../../assets/cheerTribeImages/progImg6.png",
    //             "statusView":"Maybe"
    //         },
    //     ]
    // }
      this.route.params.subscribe( params =>
          this.param = params);
      console.log('this.param' , this.param);
      if(this.param.id){
          this.eventData.title = 'Class 1';
      }
    this.myaccord_status = [false , false , false];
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


    onValueChange(val:any) {
        console.log(val);
      //  this.onChangeValue();
        if(moment(val).format('LT') == "Invalid date"){
            this.myDate = "00:00 AM"
        }else{
            this.myDate = moment(val).format('LT');
            if(this.myDate1){
                this.onChangeValue();
            }else{
                this.myDate1 = this.myDate;
            }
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

    onValueChangeTo(val:any) {
       // this.onChangeValue();
        if(moment(val).format('LT') == "Invalid date"){
            this.myDateTo = "00:00 AM"
        }else{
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
            if(this.myDateTo1){
                this.onChangeValue();
            }else{
                this.myDateTo1 = this.myDateTo;
            }
        }

    }

    // isValid(): boolean {
    //     // this function is only here to stop the datepipe from erroring if someone types in value
    //     return this.myDate && (typeof this.myDate !== 'string') && !isNaN(this.myDate);
    // }






    newCustomDate(){
        this.eventData.dateInfo.dates.push({
            from  : new Date(),
            to : new Date(),
            optional : true
        });

        setTimeout(()=>{
            this.setDatePickerIcon();
        },10);
    }

    removeCustomDate(indx){
        this.eventData.dateInfo.dates.splice(indx,1);
        this.onChangeValue();
    }

    removeDoc(indx){
        this.eventData.documents.splice(indx,1);
        this.onChangeValue();
    }

    uploadDoc(res){
        console.log('res',res);
        this.eventData.documents.push({
            fileName : res.target.files[0].name
        });
        this.onChangeValue();
    }
    upload_coverImg(event: any,res){

        console.log('res',res);
        var reader = new FileReader();
        reader.onload = (e: FileReaderEvent)=> {
            this.coverImg = e.target.result;
            this.onChangeValue();
        };
        reader.readAsDataURL(event.target.files[0]);
    }


    accord_openClose(i){
        this.myaccord_status[i] = !this.myaccord_status[i];
    }

    accord_addTeam(e){
        e.stopPropagation();
        this.newTeamModel.openExportModel();
    }
    accord_addAthlete(e){
        e.stopPropagation();
        this.newAthleteModel.openExportModel()
    }
    accord_addStaff(e){
        e.stopPropagation();
        this.newCoachModel.openExportModel()
    }

    addNewTeam(res){
        this.eventData.teams =  res;
        this.onChangeValue();
    }
    addNewAthlete(res){
        this.eventData.athletes = res;
        this.onChangeValue();
    }
    addNewCoach(res){
        this.eventData.staffs = res;
        this.onChangeValue();
    }

    accordd_remoTeam(indx){
        this.eventData.teams.splice(indx,1);
        this.onChangeValue();
    }
    accordd_remoAthlete(indx){
        this.eventData.athletes.splice(indx,1);
        this.onChangeValue();
    }
    accordd_remoStaff(indx){
        this.eventData.staffs.splice(indx,1);
        this.onChangeValue();
    }

    ngAfterViewInit(){
        this.setDatePickerIcon();
    }

    setDatePickerIcon(){
        setTimeout(()=>{
            $('material-datepicker .datepicker .dtePicIconClr').remove();
            $('material-datepicker .datepicker').append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-10"></span>');
            $('.date-pick-pos').css("right",0);
        }, 10)
    }
    eventCancel(){
        console.log("RES");
        this.location.back();
    }
    eventBack(res){
        console.log(res);
            this.location.back();
    }
    eventDraft(){
        this.publish = false;
        this.snackBar.open(MESSAGES.msg["event_daft"],'', {
            duration: 1500
        });
    }

    eventPublisg(){
        this.publish = false;
        this.snackBar.open(MESSAGES.msg["event_publish"],'', {
            duration: 1500
        });
    }
    gotoAttendanceView(): void{
        this.router.navigate(['/attendanceView/'+'E0001/'+'281117081217'])
    }
    validationOnSave(vCode){
       // this.publish = false;
        if(vCode == 0){

        }

        if(this.errorMap.isEmpty()){
            return true;
        }else{
            return false;
        }
    }
    absentListAthlet(value: string): void {
        if (value == "present") {
            $('.brdr-rgt-black-l1').removeClass('text-color-9999ff');
            $('.brdr-rgt-black-r1').addClass('text-color-9999ff');
            this.athletAttandanceView = this.athletAttandance.present;
        } else if (value == "absent") {
            $('.brdr-rgt-black-l1').removeClass('text-color-9999ff');
            $('.brdr-rgt-black-r2').addClass('text-color-9999ff');
            this.athletAttandanceView = this.athletAttandance.absent;
        } else {
            $('.brdr-rgt-black-l1').removeClass('text-color-9999ff');
            $('.brdr-rgt-black-r3').addClass('text-color-9999ff');
            this.athletAttandanceView = this.athletAttandance.maybe;

        }
    }
    absentListStaff(value: string): void{
       if(value == "present"){
           $('.brdr-rgt-black-l2').removeClass('text-color-9999ff');
           $('.brdr-rgt-black-r4').addClass('text-color-9999ff');

           this.staffAddanceView = this.staffAddandance.present;
       }else if(value == "absent"){
           $('.brdr-rgt-black-l2').removeClass('text-color-9999ff');
           $('.brdr-rgt-black-r5').addClass('text-color-9999ff');

           this.staffAddanceView = this.staffAddandance.absent;

       }else{
           $('.brdr-rgt-black-l2').removeClass('text-color-9999ff');
           $('.brdr-rgt-black-r6').addClass('text-color-9999ff');
           this.staffAddanceView = this.staffAddandance.maybe;
       }
    }
    onChangeValue(): void {
        console.log("Hi");
        this.publish = true;
    }
}
