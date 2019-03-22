import { NgModule, Component , Input} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MdTabsModule , MdIconModule , MdTooltipModule, MdDialogModule} from '@angular/material';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import {MdSnackBar} from '@angular/material';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import * as _ from 'underscore';
import * as moment from 'moment';

@Component({
    selector : "exportBtn",
    templateUrl : "exportDialouge.html",
    styleUrls : ["exportDialouge.scss"]
})

export class ExportFile  {
    @Input() selectedRecords: any;
    @Input() menu : any;
    dialogRef: MdDialogRef<JazzDialogComponent>;
    lastCloseResult: string;
    config: MdDialogConfig = {
        disableClose: false,
        height: '400px',
        width: '700px',
        position: {
            top: '',
            bottom: '',
            left: '',
            right: ''
        }
    };
    selectedTabIndx : number = 0;

    ngOnInit(){

    }

    constructor(public dialog: MdDialog){}

    openExportModel(){
        console.log(this.selectedRecords);
        this.dialogRef = this.dialog.open(JazzDialogComponent, this.config);
        this.dialogRef.componentInstance.selectedTabIndx = this.selectedTabIndx;
        this.dialogRef.componentInstance.menu = this.menu;
        this.dialogRef.componentInstance.selectedRecords = this.selectedRecords
        this.dialogRef.afterClosed().subscribe(result => {
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
       console.log('triggerd model...')
    }
}

@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialougeContent.html',
})

export class JazzDialogComponent {
    jazzMessage = 'Jazzy jazz jazz';
    @Input() selectedTabIndx : number;
    @Input() menu: any;
    @Input() selectedRecords: any;
    selectedForm : string;
    selectedForm1 : string;
    downloadOption : any;

    formOption : any = [
        {
            label : 'PDF',
            value : 'pdf'
        },
        {
            label : 'Ms Excel',
            value : 'msExcel'
        },
        {
            label : 'Numbers',
            value : 'numbers'
        }
    ];
    selectedOption : number;
    buttonText : string = 'Export';
    constructor(public dialogRef: MdDialogRef <JazzDialogComponent> ,  public snackBar: MdSnackBar ) {}

    onExprtTabChange(){
        console.log(this.selectedTabIndx)
        if(this.selectedTabIndx == 1){
            this.buttonText = 'Download';
        }
        else {
            this.buttonText = 'Export';
        }
    }

    ngOnInit(){
        console.log(this.menu);
        if(this.menu == 'staff'){
            this.downloadOption  = [
                //     {
                //     label : 'AASCF Waiver / Medical Release & Appearance Form',
                //     value : 'appearanceForm'
                // },
                //     {
                //         label : 'AASCF Membership Registration Form',
                //         value : 'registrationForm'
                //     }
                {
                    label : 'Contracts',
                    value : 'appearanceForm'
                },
            ];
        }else if(this.menu == 'athlet'){
            this.downloadOption  = [
                {
                label : 'AASCF Waiver / Medical Release & Appearance Form',
                value : 'appearanceForm'
            },
                {
                    label : 'AASCF Membership Registration Form',
                    value : 'registrationForm'
                }
            // {
            //     label : 'Contracts',
            //     value : 'appearanceForm'
            // },
        ];
        }

    }

    downloadFun(){
        console.log('this.', this.selectedTabIndx, this.selectedRecords);
        if (this.selectedTabIndx==0 && this.menu=='team') {
            let columns = [
                {header: 'Name', dataKey: 'name'}, 
                {header: 'Athlets', dataKey: 'athletsData'},
                {header: 'Coaches', dataKey: 'coachesData'},
                {header: 'Location', dataKey: 'locationData'},
                {header: 'Max Athlets', dataKey: 'maxAthlets'},
                {header: 'Max Coaches', dataKey: 'maxCoaches'}
            ]
            let pdfData = [];
            this.selectedRecords.forEach((data,  idx) => {  
                pdfData.push({
                    name        : data.name,
                    athletsData : _.isArray(data.athlets)? data.athlets.map(athlet => athlet.firstName+' '+athlet.lastName).join(", "): '',
                    coachesData : _.isArray(data.coaches)? data.coaches.map(coache => coache.firstName+' '+coache.lastName).join(", "): '',
                    locationData: _.isArray(data.location)? data.location.map(location => location.name).join(", "): '',
                    maxAthlets  : data.maxAthlets,
                    maxCoaches  : data.maxCoaches
                })
                if (this.selectedRecords.length==pdfData.length) {
                    this.makePdf(columns, pdfData, 800, 600)
                }
            });
        } else if (this.selectedTabIndx==0 && this.menu=='athlet') {
            let columns = [
                {header: 'Name', dataKey: 'name'}, 
                {header: 'Contact', dataKey: 'contact'},
                {header: 'Email', dataKey: 'email'},
                {header: 'Date Of Birth', dataKey: 'dob'},
                {header: 'Gender', dataKey: 'gender'},
                {header: 'Teams', dataKey: 'teamData'},
                {header: 'Location', dataKey: 'locationData'},
                {header: 'Emergency Contact', dataKey: 'emergencyContact'},
                {header: 'Parents Contact', dataKey: 'parentsContact'},
                {header: 'Address', dataKey: 'address'},
                {header: 'SubUrb', dataKey: 'subUrbn'},
                {header: 'Postal Code', dataKey: 'postalCode'},
            ];
            let pdfData = [];
            this.selectedRecords.forEach((data,  idx) => {                
                pdfData.push({
                    name         : data.firstName + ' ' + data.lastName,
                    contact      : data.contact,
                    email        : data.email,
                    dob          : moment(data.dob).format("DD MMM YYYY"),
                    gender       : data.gender,
                    emergencyContact: data.emergencyContact? data.emergencyContact[0].phone: '',
                    parentsContact: data.parentsContact? data.parentsContact[0].phone: '',
                    teamData     : _.isArray(data.prefTeamIds)? data.prefTeamIds.map(team => team.name).join(", "): '',
                    locationData : _.isArray(data.prefLocationId)? data.prefLocationId.map(location => location.name).join(", "): '',
                    address      : (data.addressLine1? data.addressLine1: '') +' '+ (data.addressLine2? data.addressLine2: ''),
                    subUrbn      : data.subUrbn? data.subUrbn: '',
                    postalCode   : data.postalCode? data.postalCode: ''
                });
                if (idx==this.selectedRecords.length-1) {
                    this.makePdf(columns, pdfData,  1200, 600)
                }
            });
        } else if (this.selectedTabIndx==0 && this.menu=='staff') {
            let columns = [
                {header: 'Name', dataKey: 'firstName'}, 
                {header: 'Contact', dataKey: 'contact'},
                {header: 'Email', dataKey: 'email'},
                {header: 'Gender', dataKey: 'gender'},
                {header: 'Teams', dataKey: 'teamData'},
                {header: 'Location', dataKey: 'locationData'}
            ]
            this.selectedRecords.forEach((data,  idx) => {                
                this.selectedRecords[idx].teamData = data.prefTeamIds.length>0? data.prefTeamIds[0].name+(data.prefTeamIds.length>1? ' and '+(data.prefTeamIds.length-1)+' more': ''): '';
                this.selectedRecords[idx].locationData = data.prefLocationId.length>0? data.prefLocationId[0].name+(data.prefLocationId.length>1? ' and '+(data.prefLocationId.length-1)+' more': ''): '';
                if (idx==this.selectedRecords.length-1) {
                    this.makePdf(columns, this.selectedRecords, 1200, 600)
                }
            });
        }
        if (this.selectedTabIndx==1) {
            
        }
        this.snackBar.open('File will download soon','', {
            duration: 3000
        });
        this.dialogRef.close();
    }

    makePdf(columns, data, width, height) {
        var doc = new jsPDF('l', 'mm', [1200, 900]);
        //var rows = [];
        //rows = data.map(eachItem => (_.map(eachItem, (val, key) => val)))
        //let faker = window.faker
        //doc.splitTextToSize(faker.lorem.sentence(45), 100 - 35, {});
        console.log('rowsrowsrows', data);
        doc.autoTable({
            //columnStyles: {europe: {halign: 'center'}}, // European countries centered
            //body: [{europe: 'Sweden', america: 'Canada', asia: 'China'}, {europe: 'Norway', america: 'Mexico', asia: 'Japan'}],
            body: data,
            columns: columns
        }) 
    
        //doc.autoTable(col, rows);
    
        doc.save('Test.pdf');
    }

    closeModel(){
        this.dialogRef.close();
    }
}
