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
  templateUrl: './event_new.html',
  styleUrls: ['./event_new.scss']
})
export class Event_newComponent {

  eventData : any;
    list_day : any;
    docTypes : any = ['pdf' , 'PDF'];

  ngOnInit(){
      this.list_day = [
          {day : 'Sun' , active : true} , {day : 'Mon' , active : true}, {day : 'Tue' , active : true} ,
          {day : 'Wed' , active : true}, {day : 'Thu' , active : true} , {day : 'Fri' , active : true} ,
          {day : 'Sat' , active : true}
      ]
    this.eventData = {
      title : '',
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
        teams : [],
        staffs : [],
        athletes : []
    }
  }

    newCustomDate(){
        this.eventData.dateInfo.dates.push({
            from  : new Date(),
            to : new Date(),
            optional : true
        })
    }

    removeCustomDate(indx){
        this.eventData.dateInfo.dates.splice(indx,1);
    }

    removeDoc(indx){
        this.eventData.documents.splice(indx,1);
    }

    uploadDoc(res){
        console.log('res',res);
        this.eventData.documents.push({
            fileName : res.target.files[0].name
        })
    }

}
