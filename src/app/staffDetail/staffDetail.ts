import {Component , ViewChild} from '@angular/core';
import { Router , ActivatedRoute } from '@angular/router';
import {MapService} from '../services/errMapServices/errMapService';
import {MESSAGES} from "../services/messages/messages.services";
import {REGEX} from "../services/regx.service";
import {AbsenceReqModel , ApprovRejComponent} from "../shared/dialouges/adsence_approvNreject/approvRejectDialouge";
import {NewFamilyModel , NewFamilyModelDialoueComponet} from "../shared/newFamily/newFamilyDialouge";
import {MdSnackBar} from '@angular/material';
import * as $ from 'jquery';
import {Location} from '@angular/common';
import { SettingService } from '../services/settingService';
import {  ToastsManager } from 'ng2-toastr'
import { from } from 'rxjs/observable/from';

@Component({
    selector : 'staffDetail',
    templateUrl : './staffDetail.html',
    styleUrls : ['./staffDetail.scss']
})

export class StaffDetailComponent {

    errorMap : any;
    selectedTabIndx : number = 0;
    columnList : any;
    totalCount:number = 0;
    filterQuery:any;
    metaJsonfile : any;
    metaColumnList : any;
    dte_dob : any ;
    count = 0;
    rows = [];
    drawAgain : boolean  = false;
    param : any;
    sub : any;
    setValToDialogue : any = {};
    ansRadio_1 : string;
    radioBtn_1 : any = [
        {
            label : 'Active',
            value : 'active'
        },
        {
            label : 'Inactive',
            value : 'inactive'
        }
    ];
    coachOrRecp : string ='coach';
    tabListArr : any = [ 'Teams' , 'Classes' , 'Upcoming Events' , 'Absence Requests'];
    athleteDetail : any;
    coachLevel : string = 'coach';
    headerLabel : string = 'Coach ID';
    toEnableEditLink : any = [0 , 3];
    @ViewChild(AbsenceReqModel) absenceReqModel: AbsenceReqModel;
    @ViewChild(NewFamilyModel) newFamilyModel: NewFamilyModel;
    contractFiles : any = ['empterms.pdf']
    constructor( private router: Router , private route: ActivatedRoute, public snackBar: MdSnackBar,private _location: Location, private SettingService: SettingService, private toastr: ToastsManager){
        this.errorMap = new MapService();

    }

    ngOnInit(){
        $('.mat-list-item').removeClass('open');  // remoce active class
        $('.Staff_state').addClass('open');  // set active route class

        this.athleteDetail = {};
        this.route.params.subscribe( params =>
            this.param = params);
        console.log('this.param', this.param.type)
        if(this.param.type == 'Receptionist'){
            this.headerLabel = 'Receptionist ID';
            this.coachOrRecp = 'receptionist';
            this.tabListArr = [ 'Absence Requests'];
            this.toEnableEditLink = [0];
            this.metaColumnList = [
                {
                    mycolumn : [
                        {
                            label: '#',
                            key:'setindex',
                            width : 5
                        },
                        {
                            label: 'ID',
                            key:'id',
                            width : 30
                        },
                        {
                            label: 'From',
                            key:'fDte'
                        },
                        {
                            label: 'To',
                            key:'toDte'
                        },
                        {
                            label: 'Notes',
                            key:'notes'
                        },
                        {
                            label: 'Coach Remark',
                            key:'coachRemark'
                        },
                        {
                            label: 'Status',
                            key:'status',
                            width : 30
                        },
                    ]
                }
            ];
            this.metaJsonfile = ['assets/data/staffDetail/absenceRequest.json']
        }
        else {

            console.log('inside Receptionist');
            this.metaColumnList = [
                {
                    mycolumn : [
                        {
                            label: '#',
                            key:'setindex',
                            width : 10,
                            dynamicClass : 'width60px'
                        },
                        {
                            label: 'ID',
                            key:'id',
                            width : 30
                        }, {
                            label: 'Team Name',
                            key:'name'
                        },
                        {
                            label: 'Action',
                            key:'deleteAction',
                            width : 30
                        },
                    ]
                },
                {
                    mycolumn : [
                        {
                            label: '#',
                            key:'setindex',
                            width : 10,
                            dynamicClass : 'width60px'
                        },
                        {
                            label: 'ID',
                            key:'id',
                            width : 30
                        }, {
                            label: 'Class Name',
                            key:'name'
                        },
                        {
                            label: 'Action',
                            key:'deleteAction',
                            width : 30
                        },
                    ]
                },
                {
                    mycolumn : [
                        {
                            label: '#',
                            key:'setindex',
                            width : 5,
                            dynamicClass : 'width60px'
                        },
                        {
                            label: 'ID',
                            key:'id',
                            width : 30
                        },
                        {
                            label: 'Date',
                            key:'dte'
                        },
                        {
                            label: 'Event Name',
                            key:'eventName'
                        },
                        {
                            label: 'Type',
                            key:'type'
                        },
                        {
                            label: 'Team Name',
                            key:'teamName'
                        }
                    ]
                },
                {
                    mycolumn : [
                        {
                            label: '#',
                            key:'setindex',
                            width : 5,
                            dynamicClass : 'width60px'
                        },
                        {
                            label: 'ID',
                            key:'id',
                            width : 30
                        },
                        {
                            label: 'From',
                            key:'fDte'
                        },
                        {
                            label: 'To',
                            key:'toDte'
                        },
                        {
                            label: 'Notes',
                            key:'notes'
                        },
                        {
                            label: 'Coach Remark',
                            key:'coachRemark'
                        },
                        {
                            label: 'Status',
                            key:'status',
                            width : 30
                        },
                    ]
                }
            ];
            this.metaJsonfile = [
                'assets/data/staffDetail/teams.json',
                'assets/data/staffDetail/classes.json',
                'assets/data/staffDetail/upcomingEvents.json',
                'assets/data/staffDetail/absenceRequest.json'
            ];
        }
        this.getInitialData();

        console.log('this.selectedTabIndx ' , this.selectedTabIndx );

    }

    getInitialData(){
        this.getAtheleteDetail();
        this.athleteDetailTabChange();
    }

    getAtheleteDetail(){
        let athleteDet = JSON.parse(localStorage.getItem('currentData'));
        this.athleteDetail = {
            "id" : "A00234",
            "fname": athleteDet.firstName,
            "lname" : athleteDet.lastName,
            "sex" : athleteDet.gender,
            "isVerified":true ,
            "userStatus" : "active",
            "contactNumb" : athleteDet.contact,
            "DOB" : "12/2/1996",
            "age" : "20",
            "billingMailId" : "john@gmail.com",
            "address1" : "ALPURRURULAM",
            "address2" : "NT",
            "suburb" : "UARBRY, NSW",
            "state" : "QLD",
            "postCode" : "4825",
            "mappedLocation" : [{"id" : 1, "name" : "sydney" , "status" : "true"} , {"id" : 2, "name" : "Melbourne", "status" : "true"}, {"id" : 3, "name" : "Brisbane", "status" : "true"}],
            "illness" : "",
            "injuries" : "",
            "contacts" : [{
                "fname" : "Clare",
                "lname" : "Ashley",
                "emailId" : "Ashley@gmail.com",
                "mNumber" : { "code" : "+61" , "number" : "454545485"},
                "isPrimary" : true
            } ],
            "isDeactivaeReq" : false,
            "deactivateReason" : "I would like to take a break"
        };
        console.log(this.param)
        if( this.param.status == 'unapproved'){
            this.athleteDetail.isVerified = false;
        }
        else if(this.param.status == 'deReq'){
            this.athleteDetail.isDeactivaeReq = true;
        }

        this.dte_dob = new Date(this.athleteDetail.DOB);
    }




    athleteDetailTabChange(){
        console.log(this.selectedTabIndx);
        var init = {
            offset : 0
        };
        this.filterQuery= {
            "index": 0,
            "limit": 10,
            "filters":[]
        };
        this.getColumnList();
        this.getMoreRecords(init);

        var myDom = $('.tab-header material-datepicker .datepicker');

        if(!myDom.hasClass( "dtePicIconClr" )){
            myDom.append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-5"></span>');
        }
    }

    getColumnList(){
        console.log('this.selectedTabIndx' , this.selectedTabIndx);
        this.columnList = this.metaColumnList[this.selectedTabIndx]['mycolumn'];
        console.log('this.columnList', this.columnList);
    }

    //pagination Event
    getMoreRecords(event) {
        console.log(event);
        event.offset = event.offset+1;
        this.filterQuery.index =(event.offset-1)*this.filterQuery.limit;
        console.log("count",this.filterQuery);
        this.drawAgain = false;
        this.fetch((data) => {
            const start = this.filterQuery.index
            const end = start + this.filterQuery.limit;
            const rows = [];
            this.totalCount = data.length;
            //  console.log('totalCount', this.totalCount);
            for (let i = start; i < end; i++) {
                if(data[i]){
                    data[i]['setindex'] = i+1;
                    rows[i] = data[i];
                }
            }
            this.rows = rows;
            console.log('rows' , rows);
            this.drawAgain = true;
        });
    }

    doFilter(){
        var init = {
            offset : 0
        };
        this.filterQuery= {
            "index": 0,
            "limit": 10,
            "filters":[]
        };
        this.getAthleteList();
        //this.onChangeValue();
    }

    getAthleteList(){
        console.log('responce..')
    }

    fetch(cb) {
        const req = new XMLHttpRequest();
        req.open('GET', this.metaJsonfile[this.selectedTabIndx]);

        req.onload = () => {
            cb(JSON.parse(req.response));
        };

        req.send();

    };

    changeStatusTrue(event){
        console.log('event',event);
         let req= {
            "userId": this.param.athleteId,
            "isApprove": true
          }
          this.SettingService.approveorreject(req).subscribe(
              data=>{
                this.toastr.success(data.result);
            },
              err=>{

              });
    }
    changeStatusFalse(event,list){
        console.log('event',event,list);
         let req= {
            "userId": this.param.athleteId,
            "isApprove": false
          }
          this.SettingService.approveorreject(req).subscribe(
              data=>{
                this.toastr.success(data.result);
            },
              err=>{

              });
    }


    deleteAction(res){
        console.log('delete confirm...' , res);
        var afterDelete =  JSON.parse(JSON.stringify(this.rows));
        console.log('afterDelete' , afterDelete);
        afterDelete.splice(res-1,1);
        this.totalCount = afterDelete.length;
        this.rows = [];
        for(let i=0; i < afterDelete.length; i++ ){
            afterDelete[i]['setindex'] = i+1;
            this.rows.push( afterDelete[i]);
        }

        console.log('  this.rows' ,   this.rows)
    }

    calculateAge(){
        console.log('dte_dob', this.dte_dob);
        var dateOfBirth = new Date(this.dte_dob);
        var dateToCalculate = new Date();
        var calculateYear = dateToCalculate.getFullYear();
        var calculateMonth = dateToCalculate.getMonth();
        var calculateDay = dateToCalculate.getDate();

        var birthYear = dateOfBirth.getFullYear();
        var birthMonth = dateOfBirth.getMonth();
        var birthDay = dateOfBirth.getDate();

        var age = calculateYear - birthYear;
        var ageMonth = calculateMonth - birthMonth;
        var ageDay = calculateDay - birthDay;
        var gotAge;

        if (ageMonth < 0 || (ageMonth == 0 && ageDay < 0)) {
            age = age - 1;
        }
        console.log('calculateAge', age)
        this.athleteDetail.age = age;
        //this.onChangeValue();
    }


    removeLocation(indx , locationId){
        console.log('indx , locationId' , indx , locationId);
        this.athleteDetail.mappedLocation.splice(indx , 1);
        //this.onChangeValue();
    }

    letOpenPopup(obj){
        console.log('detail page ->',obj);
        this.setValToDialogue = {};
        if(obj){
            if(this.selectedTabIndx == 3){
                this.setValToDialogue = obj;
                console.log('this.setValToDialogue', this.setValToDialogue);
                this.absenceReqModel.openExportModel(obj);
            }

            if(this.param.type == 'Receptionist'){
                if(this.selectedTabIndx == 0){
                    this.setValToDialogue = obj;
                    console.log('this.setValToDialogue', this.setValToDialogue);
                    this.absenceReqModel.openExportModel(obj);
                }
            }


        }

    }

    updateLocation(res){
        console.log('arr', res);
        this.athleteDetail.mappedLocation = res;
        //this.onChangeValue();
    }

    fileUpload1(res){
        console.log('res 1 ',res);
        this.contractFiles.push(res.target.files[0].name);
        //this.onChangeValue();
    }

    deleteContarctfile(i, file){
        this.contractFiles.splice(i,1);
    }

    updateContact(res){
        console.log('testtttt', res);
        if(res.uIndx == 'new'){
            this.athleteDetail.contacts.push(res);
        }
        else {
            console.log('elseee')
            this.athleteDetail.contacts[res.uIndx] = res;
        }
        //this.onChangeValue();
        // this.athleteDetail.mappedLocation = res;

    }
    addNewFamily2(res){
        var afterDelete =  JSON.parse(JSON.stringify(this.rows));
        console.log('afterDelete' , afterDelete);
        afterDelete.push(res);
        this.totalCount = afterDelete.length;
        this.rows = [];
        for(let i=0; i < afterDelete.length; i++ ){
            afterDelete[i]['setindex'] = i+1;
            this.rows.push( afterDelete[i]);
        }

    }

    addNewTeam(res){
        console.log('addNewTeam', res);
        var afterDelete =  JSON.parse(JSON.stringify(this.rows));
        console.log('afterDelete' , afterDelete);
        // afterDelete.push(res);
        this.totalCount = res.length;
        this.rows = [];
        for(let i=0; i < res.length; i++ ){
            res[i]['setindex'] = i+1;
            this.rows.push( res[i]);
        }
    }

    resetPass(){
        this.snackBar.open('Password has been successfully sent to registered Email ID','', {
            duration: 3000
        });
    }


    backFun(){
        /*console.log('/////');
        this.router.navigate(['/Staff']);*/
        this._location.back();
    }


    setDynamicClass(prm){
        return prm;
    }

    ngAfterViewInit(){
        $('material-datepicker .datepicker').append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-5"></span>');
    }
    dateFilter(datePosition:string): void {
        console.log(datePosition);
    }
    onChangeValue(): void {
        console.log("Fired");
    }
}

