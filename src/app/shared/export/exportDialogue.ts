import { Component, Input } from '@angular/core';

import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import { MdSnackBar } from '@angular/material';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import * as _ from 'underscore';
import * as moment from 'moment';
import { ErrorshowService } from '../../services/error_show.service';
@Component({
    selector: "exportBtn",
    templateUrl: "exportDialouge.html",
    styleUrls: ["exportDialouge.scss"]
})

export class ExportFile {
    @Input() selectedRecords: any;
    @Input() menu: any;
    @Input() columns: any;
    @Input() header: any;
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
    selectedTabIndx: number = 0;

    ngOnInit() {

    }

    constructor(public dialog: MdDialog, private ErrorshowService: ErrorshowService) { }

    openExportModel() {
        console.log('selected records,', this.selectedRecords);
        if (this.selectedRecords.length != 0) {
            this.dialogRef = this.dialog.open(JazzDialogComponent, this.config);
            this.dialogRef.componentInstance.selectedTabIndx = this.selectedTabIndx;
            this.dialogRef.componentInstance.menu = this.menu;
            this.dialogRef.componentInstance.columns = this.columns;
            this.dialogRef.componentInstance.header = this.header;
            this.dialogRef.componentInstance.selectedRecords = this.selectedRecords
            this.dialogRef.afterClosed().subscribe(result => {
                this.lastCloseResult = result;
                this.dialogRef = null;
            });
        } else {
            this.ErrorshowService.showRespMesg({ statusCode: 400, statusMessage: "Please select at least one item to export" })
        }

        //console.log('triggerd model...')
    }
}

@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialougeContent.html',
    styleUrls: ["exportDialouge.scss"]
})

export class JazzDialogComponent {
    jazzMessage = 'Jazzy jazz jazz';
    @Input() selectedTabIndx: number;
    @Input() menu: any;
    @Input() selectedRecords: any;
    @Input() columns: any;
    @Input() header: any;
    selectedForm: string;
    selectedForm1: string;
    downloadOption: any;

    formOption: any = [
        {
            label: 'PDF',
            value: 'pdf'
        },
        {
            label: 'Ms Excel',
            value: 'msExcel'
        },
        {
            label: 'Numbers',
            value: 'numbers'
        }
    ];
    selectedOption: number;
    buttonText: string = 'Export';
    constructor(public dialogRef: MdDialogRef<JazzDialogComponent>, public snackBar: MdSnackBar, private ErrorshowService: ErrorshowService) { }

    onExprtTabChange() {
        if (this.selectedTabIndx == 1) {
            this.buttonText = 'Download';
        }
        else {
            this.buttonText = 'Export';
        }
    }

    ngOnInit() {
        if (this.menu == 'staff') {
            this.downloadOption = [
                //     {
                //     label : 'AASCF Waiver / Medical Release & Appearance Form',
                //     value : 'appearanceForm'
                // },
                //     {
                //         label : 'AASCF Membership Registration Form',
                //         value : 'registrationForm'
                //     }
                {
                    label: 'Contracts',
                    value: 'appearanceForm'
                },
            ];
        } else if (this.menu == 'athlet') {
            this.downloadOption = [
                {
                    label: 'AASCF Waiver / Medical Release & Appearance Form',
                    value: 'appearanceForm'
                },
                {
                    label: 'AASCF Membership Registration Form',
                    value: 'registrationForm'
                }
                // {
                //     label : 'Contracts',
                //     value : 'appearanceForm'
                // },
            ];
        }

    }

    formatPdfData(): any {
        return new Promise((resolve, reject) => {
            let pdfData = this.selectedRecords.map((data, idx) => {
                //athlete data
                let athlets = data.athlets.map(member("ATHLETE"));
                if(_.isArray(athlets) && !_.isEmpty(athlets)){
                    athlets.sort((a,b) => {
                        if(a.firstName.toLowerCase() < b.firstName.toLowerCase()) return -1
                        if(a.firstName.toLowerCase() > b.firstName.toLowerCase()) return 1
                        return 0
                    })
                }
                //coach data
                let coaches = data.coaches.map(member("COACH"));
                if(_.isArray(coaches) && !_.isEmpty(coaches)){
                    coaches.sort((a,b) => {
                        if(a.firstName.toLowerCase() < b.firstName.toLowerCase()) return -1
                        if(a.firstName.toLowerCase() > b.firstName.toLowerCase()) return 1
                        return 0
                    })
                }
                //common team data
                let commonData = {
                    "Team_Name": data.name,
                    "Locations": _.isArray(data.location) ? data.location.map(location => location.name).join(",\n") : '',
                    "members": []
                }

                let members = athlets.concat(coaches);
                
                let teamData = commonData;
                members.forEach((member, memberIdx) => {
                    if (memberIdx == 0) {
                        member = Object.assign(
                            {
                                "Team_Name": commonData['Team_Name'],
                                "Locations": commonData['Locations']
                            }, member)
                    } else {
                        member = Object.assign(
                            {
                                "Team_Name": '',
                                "Locations": ''
                            }, member)
                    }
                    let parentsContact = member.parentsContact || [];
                    delete member['parents'];
                    delete member['parentsContact'];
                    let emergencyContacts = member.emergencyContact || [];
                    delete member['emergencyContact'];
                    let maxlength = Math.max(parentsContact.length, emergencyContacts.length)
                    teamData['members'].push(member)
                    for (let i = 1; i < maxlength; i++) {
                        let row = {
                            "Team_Name": "",
                            "Locations": "",
                            "firstName": "",
                            "lastName": "",
                            "Member_Type": "",
                            "Email": "",
                            "Contact_No": "",
                            "Address": "",
                            "Gender": "",
                            "DOB": "",
                            "AGE": "",
                            "AASCF_Waiver": "",
                            "AASCF_Membership": "",
                            "Payment": "",
                            "Invoiced": "",
                            "Parent_Name": "",
                            "Parent_Email": "",
                            "Parent_Contact": "",
                            "Emergency_Name": "",
                            "Emergency_Email": "",
                            "Emergency_Contact": ""
                        }

                        if (!_.isEmpty(parentsContact[i])) {
                            let parent = parentsContact[i]
                            row = _.extend(row,
                                {
                                    "Parent_Name": `${parent.name || ''} ${parent.lastName || ''}`,
                                    "Parent_Email": parent.email ? parent.email : '',
                                    "Parent_Contact": parent.phone,
                                })
                        }
                        if (!_.isEmpty(emergencyContacts[i])) {
                            let emergencyContact = emergencyContacts[i]
                            row = _.extend(row,
                                {
                                    "Emergency_Name": `${emergencyContact.name || ''} ${emergencyContact.lastName || ''}`,
                                    "Emergency_Email": emergencyContact.email ? emergencyContact.email : '',
                                    "Emergency_Contact": emergencyContact.phone,
                                })
                        }
                        teamData['members'].push(row)
                    }
                })
                return teamData
            });
            if(_.isArray(pdfData) && !_.isEmpty(pdfData)){
                pdfData.sort((a,b) => {
                    if(a.Team_Name.toLowerCase() < b.Team_Name.toLowerCase()) return -1
                    if(a.Team_Name.toLowerCase() > b.Team_Name.toLowerCase()) return 1
                    return 0
                })
            }
            resolve(pdfData);
        });
    }

    async downloadFun() {
        // console.log(this.selectedOption, this.selectedTabIndx, this.selectedRecords);
        if (this.selectedTabIndx == 0 && this.menu == 'team' && this.selectedOption == 1) {
            let columns = [
                { header: 'First Name', dataKey: 'firstName' },
                { header: 'Last Name', dataKey: 'lastName' },
                { header: 'Member Type', dataKey: 'Member_Type' },
                { header: 'Email', dataKey: 'Email' },
                { header: 'DOB', dataKey: 'DOB' },
                { header: 'Age', dataKey: 'AGE' },
                { header: 'Gender', dataKey: 'Gender' },
                { header: 'Contact No', dataKey: 'Contact_No' },
                { header: 'Address', dataKey: 'Address' },
                { header: 'Parent Name', dataKey: 'Parent_Name' },
                { header: 'Parent Email', dataKey: 'Parent_Email' },
                { header: 'Parent Contact_No', dataKey: 'Parent_Contact' },
                { header: 'Emergency Name', dataKey: 'Emergency_Name' },
                { header: 'Emergency Email', dataKey: 'Emergency_Email' },
                { header: 'Emergency Contact_No', dataKey: 'Emergency_Contact' },
                { header: 'AASCF Waiver', dataKey: 'AASCF_Waiver' },
                { header: 'AASCF Membership', dataKey: 'AASCF_Membership' },
                { header: 'Invoiced', dataKey: 'Invoiced' },
                { header: 'Payment', dataKey: 'Payment' }

            ];

            let pdfData = await this.formatPdfData();
            // console.log('pdfData', pdfData);

            this.makeTeamPdf('Teams Report', columns, pdfData, 900, 600);
        } else if (this.selectedTabIndx == 0 && this.menu == 'attendance' && this.selectedOption == 1) {
            let columns = this.columns;
            let pdfData = [];
            this.selectedRecords.forEach((data, idx) => {
                pdfData.push({
                    name: data.name,
                    key1: data.key1,
                    key2: data.key2,
                    key3: data.key3,
                    key4: data.key4,
                    key5: data.key5,
                    key6: data.key6,
                    key7: data.key7,
                });
                if (idx == this.selectedRecords.length - 1) {
                    this.makePdf('Attendance Report', columns, pdfData, 1200, 600)
                }
            });
        }
        else if (this.selectedTabIndx == 0 && this.menu == 'athlet' && this.selectedOption == 1) {
            let columns = [
                { header: 'First Name', dataKey: 'firstName' },
                { header: 'Last Name', dataKey: 'lastName' },
                { header: 'Contact', dataKey: 'contact' },
                { header: 'Email', dataKey: 'email' },
                { header: 'Date Of Birth', dataKey: 'dob' },
                { header: 'Age', dataKey: 'age' },
                { header: 'Gender', dataKey: 'gender' },
                { header: 'Teams', dataKey: 'teamData' },
                { header: 'Events', dataKey: 'events' },
                { header: 'Location', dataKey: 'locationData' },
                { header: 'Emergency Contact Name', dataKey: 'emergencyContactName' },
                { header: 'Emergency Contact Email', dataKey: 'emergencyContactEmail' },
                { header: 'Emergency Contact Number', dataKey: 'emergencyContactPhone' },
                { header: 'Parent Contact Name', dataKey: 'parentsContactName' },
                { header: 'Parent Contact Email', dataKey: 'parentsContactEmail' },
                { header: 'Parent Contact Number', dataKey: 'parentsContactPhone' },
                { header: 'Address', dataKey: 'address' },
                { header: 'Suburb', dataKey: 'subUrbn' },
                { header: 'Postal Code', dataKey: 'postalCode' },
                { header: 'AASCF Waiver', dataKey: 'AASCF_Waiver' },
                { header: 'AASCF Membership', dataKey: 'AASCF_Membership' },
                { header: 'Invoiced', dataKey: 'invoice' },
                { header: 'Payment', dataKey: 'payment' },
                { header: 'Registration Payment', dataKey: 'isRegPaid' }
            ];
            let pdfData = [];
            this.selectedRecords.forEach((data, idx) => {
                pdfData.push({
                    firstName: data.firstName,
                    lastName: data.lastName,
                    contact: data.contact,
                    email: data.email,
                    dob: moment(data.dob).format("DD MMM YYYY"),
                    age: moment().diff(moment(data.dob), 'years', false),
                    gender: data.gender,
                    // emergencyContact: data.emergencyContact && data.emergencyContact.length > 0 ? data.emergencyContact[0].name + "\n" + data.emergencyContact[0].phone + "\n" + data.emergencyContact[0].email : '',
                    // parentsContact: data.parentsContact && data.parentsContact.length > 0 ? data.parentsContact[0].name + "\n" + data.parentsContact[0].phone + "\n" + data.parentsContact[0].email : '',

                    emergencyContactName: _.isArray(data.emergencyContactNames) ? data.emergencyContactNames.map(emergencyContactName => emergencyContactName).join(",\n") : '',
                    emergencyContactEmail: _.isArray(data.emergencyContactEmails) ? data.emergencyContactEmails.map(emergencyContactEmails => emergencyContactEmails).join(",\n") : '',
                    emergencyContactPhone: _.isArray(data.emergencyContactContacts) ? data.emergencyContactContacts.map(emergencyContactContacts => emergencyContactContacts).join(",\n") : '',

                    parentsContactName: _.isArray(data.parentsContactNames) ? data.parentsContactNames.map(parentsContactNames => parentsContactNames).join(",\n") : '',
                    parentsContactEmail: _.isArray(data.parentsContactEmails) ? data.parentsContactEmails.map(parentsContactEmails => parentsContactEmails).join(",\n") : '',
                    parentsContactPhone: _.isArray(data.parentsContactContacts) ? data.parentsContactContacts.map(parentsContactContacts => parentsContactContacts).join(",\n") : '',


                    teamData: _.isArray(data.teams) ? data.teams.map(team => team).join(",\n") : '',
                    events: _.isArray(data.events) ? data.events.map(event => event).join(",\n") : '',
                    locationData: _.isArray(data.locations) ? data.locations.map(location => location).join(",\n") : '',
                    address: (data.addressLine1 ? data.addressLine1 : '') + ' ' + (data.addressLine2 ? data.addressLine2 : ''),
                    subUrbn: data.subUrbn ? data.subUrbn : '',
                    postalCode: data.postalCode ? data.postalCode : '',
                    AASCF_Waiver: (!_.isUndefined(data.filledAASCFParticipantWaiverForm) ? data.filledAASCFParticipantWaiverForm : false) ? "Yes" : "No",
                    AASCF_Membership: (!_.isUndefined(data.filledAthleteMembershipForm) ? data.filledAthleteMembershipForm : false) ? "Yes" : "No",

                    payment: (!_.isUndefined(data.payment) ? data.payment : false) ? "Yes" : "No",
                    invoice: (!_.isUndefined(data.invoice) ? data.invoice : false) ? "Yes" : "No",
                    isRegPaid: (!_.isUndefined(data.isRegPaid) ? data.isRegPaid : false) ? "Yes" : "No"
                });
                if (idx == this.selectedRecords.length - 1) {
                    this.makePdf('Athletes Report', columns, pdfData, 1700, 600)
                }
            });
        }
        else if (this.selectedTabIndx == 0 && this.menu == 'staff' && this.selectedOption == 1) {
            let columns = [
                { header: 'First Name', dataKey: 'firstName' },
                { header: 'Last Name', dataKey: 'lastName' },
                { header: 'Contact', dataKey: 'contact' },
                { header: 'Email', dataKey: 'email' },
                { header: 'Date Of Birth', dataKey: 'dob' },
                { header: 'Age', dataKey: 'age' },
                { header: 'Gender', dataKey: 'gender' },
                { header: 'Teams', dataKey: 'teamData' },
                { header: 'Events', dataKey: 'events' },
                { header: 'Location', dataKey: 'locationData' },
                // { header: 'Emergency Contact', dataKey: 'emergencyContact' },
                { header: 'Emergency Contact Name', dataKey: 'emergencyContactName' },
                { header: 'Emergency Contact Email', dataKey: 'emergencyContactEmail' },
                { header: 'Emergency Contact Number', dataKey: 'emergencyContactPhone' },
                { header: 'Address', dataKey: 'address' },
                { header: 'Suburb', dataKey: 'subUrbn' },
                { header: 'Postal Code', dataKey: 'postalCode' },
                { header: 'AASCF Waiver', dataKey: 'AASCF_Waiver' },
                { header: 'AASCF Membership', dataKey: 'AASCF_Membership' },
                { header: 'Invoiced', dataKey: 'Invoiced' },
                { header: 'Payment Set Up', dataKey: 'Payment_Set_Up' },

            ];
            let pdfData = [];
            this.selectedRecords.forEach((data, idx) => {
                pdfData.push({
                    firstName: data.firstName,
                    lastName: data.lastName,
                    contact: data.contact,
                    email: data.email,
                    dob: moment(data.dob).format("DD MMM YYYY"),
                    age: moment().diff(moment(data.dob), 'years', false),
                    gender: data.gender,
                    // emergencyContact: data.emergencyContact && data.emergencyContact.length > 0 ? data.emergencyContact[0].phone + "\n" + data.emergencyContact[0].email : '',
                    emergencyContactName: _.isArray(data.emergencyContactNames) ? data.emergencyContactNames.map(emergencyContactName => emergencyContactName).join(",\n") : '',
                    emergencyContactEmail: _.isArray(data.emergencyContactEmails) ? data.emergencyContactEmails.map(emergencyContactEmails => emergencyContactEmails).join(",\n") : '',
                    emergencyContactPhone: _.isArray(data.emergencyContactContacts) ? data.emergencyContactContacts.map(emergencyContactContacts => emergencyContactContacts).join(",\n") : '',

                    teamData: _.isArray(data.teams) ? data.teams.map(team => team).join(",\n") : '',
                    events: _.isArray(data.events) ? data.events.map(event => event).join(",\n") : '',
                    locationData: _.isArray(data.locations) ? data.locations.map(location => location).join(",\n") : '',
                    address: (data.addressLine1 ? data.addressLine1 : '') + ' ' + (data.addressLine2 ? data.addressLine2 : ''),
                    subUrbn: data.subUrbn ? data.subUrbn : '',
                    postalCode: data.postalCode ? data.postalCode : '',

                    AASCF_Waiver: (!_.isUndefined(data.filledAASCFParticipantWaiverForm) ? data.filledAASCFParticipantWaiverForm : false) ? "Yes" : "No",
                    AASCF_Membership: (!_.isUndefined(data.filledAthleteMembershipForm) ? data.filledAthleteMembershipForm : false) ? "Yes" : "No",
                    Invoiced: (!_.isUndefined(data.invoice) ? data.invoice : false) ? "Yes" : "No",
                    Payment_Set_Up: (!_.isUndefined(data.payment) ? data.payment : false) ? "Yes" : "No"
                });
                if (idx == this.selectedRecords.length - 1) {
                    this.makePdf('Coaches Report', columns, pdfData, 1700, 600)
                }
            });
        }
        else if (this.selectedTabIndx == 0 && this.menu == 'allergy' && this.selectedOption == 1) {
            let columns = [
                { header: 'First Name', dataKey: 'firstName' },
                { header: 'Last Name', dataKey: 'lastName' },
                { header: 'Date Of Birth', dataKey: 'dob' },
                { header: 'Teams', dataKey: 'teamData' },
                { header: 'Location', dataKey: 'locationData' },
                { header: 'Emergency Contact Name', dataKey: 'emgContactName' },
                { header: 'Emergency Contact', dataKey: 'emgContact' },
                { header: 'Allergy Title', dataKey: 'allergySummary' },
                { header: 'Allergy Description', dataKey: 'allergyDesc' },
                { header: 'Past Injuries Title', dataKey: 'injurySummary' },
                { header: 'Past Injuries Description', dataKey: 'injuryDesc' },
            ];
            let pdfData = [];
            this.selectedRecords.forEach((data, idx) => {
                pdfData.push({
                    firstName: data.firstName,
                    lastName: data.lastName,

                    dob: moment(data.dob).format("DD MMM YYYY"),

                    teamData: _.isArray(data.prefTeamIds) ? data.prefTeamIds.map(team => team.name).join(",\n") : '',

                    locationData: _.isArray(data.prefLocationId) ? data.prefLocationId.map(location => location.name).join(",\n") : '',

                    emgContactName: data.emgContactName,//emergencyContact && data.emergencyContact.length > 0 ? data.emergencyContact[0].name : '',

                    emgContact: [data.emgContact, data.emgMail].join("\n").trim(),// && data.emergencyContact.length > 0 ? data.emergencyContact[0].phone + "\n" + data.emergencyContact[0].email : '',

                    allergySummary: data.allergySummary,
                    allergyDesc: data.allergyDesc,
                    injurySummary: data.injurySummary,
                    injuryDesc: data.injuryDesc


                });
                if (idx == this.selectedRecords.length - 1) {
                    this.makePdf('Allergies / Conditions / Past Injuries Report', columns, pdfData, 1200, 600)
                }
            });
        }
        else if (this.selectedTabIndx == 0 && this.menu == 'injuryReport' && this.selectedOption == 1) {

            const req = new XMLHttpRequest();
            req.open('GET', 'assets/data/injuryReport/newinjuryReport.json');

            req.onload = () => {

                let columns = [
                    { header: 'First Name', dataKey: 'firstName' },
                    { header: 'Last Name', dataKey: 'lastName' },
                    { header: 'Date Of Birth', dataKey: 'dob' },
                    { header: 'Age', dataKey: 'age' },
                    { header: 'Gender', dataKey: 'gender' },
                    { header: 'Emergency Contact Name', dataKey: 'emergencyContactName' },
                    { header: 'Emergency Contact ', dataKey: 'emergencyContact' },
                    { header: 'Description', dataKey: 'desc' },
                    { header: 'Treatment', dataKey: 'treatment' }//,
                    //{ header: 'Teams', dataKey: 'teamData' }
                ];

                let reportList = JSON.parse(req.response).reportList
                reportList.forEach(reportElement => {
                    columns.push({ header: reportElement.name, dataKey: reportElement.id })
                });

                let pdfData = [];
                this.selectedRecords.forEach((data, idx) => {
                    let athleteData = data.athlete[0]
                    let rowData = {
                        firstName: athleteData.firstName,
                        lastName: athleteData.lastName,
                        dob: moment(athleteData.dob).format("DD MMM YYYY"),
                        age: moment().diff(moment(athleteData.dob), 'years', false),
                        gender: athleteData.gender,
                        desc: data.desc,
                        treatment: data.treatment,
                        emergencyContactName: _.isArray(data.athleteDetails.emergencyContactNames) ? data.athleteDetails.emergencyContactNames.map(emergencyContactName => emergencyContactName).join(",\n") : '',
                        emergencyContact: [data.athleteDetails.emergencyContactContacts[0] || '', data.athleteDetails.emergencyContactEmails[0] || ''].join(",\n"),

                        //teamData: _.isArray(athleteData.prefTeamIds) ? athleteData.prefTeamIds.map(team => team.name).join(",\n") : '',
                    }
                    let details = data.details
                    reportList.forEach(reportElement => {
                        let injuryDetail = details
                            .filter((detail) => {
                                return detail.question == reportElement.name
                            })
                            .map((detail) => {
                                let options = detail.options.join(', ')
                                if (detail.other && detail.other != '') {
                                    options = options + ', ' + detail.other
                                }
                                return options
                            })
                        if (injuryDetail.length > 0) {
                            rowData[reportElement.id] = injuryDetail[0]
                        }
                        else {
                            rowData[reportElement.id] = ''
                        }
                    });

                    pdfData.push(rowData);
                    if (idx == this.selectedRecords.length - 1) {
                        this.makePdf('Injuries Report', columns, pdfData, 1200, 600)
                    }
                });
            };
            req.send();


        }






        if (this.selectedTabIndx == 0 && this.menu == 'team' && (this.selectedOption == 2 || this.selectedOption == 3)) {

            let formattedData = await this.formatPdfData();
            let csvData = formattedData.map(team => team.members);

            csvData = csvData.reduce((a, b) => a.concat(b), []);
            if (this.selectedOption == 2) {
                this.JSONToCSVConvertor(csvData, 'Team Report', true, 'xls')
            }
            if (this.selectedOption == 3) {
                this.JSONToCSVConvertor(csvData, 'Team Report', true, 'csv')
            }
            // console.log('pdfData', csvData);
        }
        else if (this.selectedTabIndx == 0 && this.menu == 'attendance' && (this.selectedOption == 2 || this.selectedOption == 3)) {
            let columns = this.columns;
            let excelData = [];
            this.selectedRecords.forEach((data, idx) => {
                var rowData: any = {}
                rowData[columns[0].header] = data.name
                rowData[columns[1].header] = data.key1
                rowData[columns[2].header] = data.key2
                rowData[columns[3].header] = data.key3
                rowData[columns[4].header] = data.key4
                rowData[columns[5].header] = data.key5
                rowData[columns[6].header] = data.key6
                rowData[columns[7].header] = data.key7
                excelData.push(rowData);
                if (idx == this.selectedRecords.length - 1 && this.selectedOption == 2) {
                    this.JSONToCSVConvertor(excelData, this.header, true, 'xls')
                }
                if (idx == this.selectedRecords.length - 1 && this.selectedOption == 3) {
                    this.JSONToCSVConvertor(excelData, this.header, true, 'csv')
                }
            });
        }
        else if (this.selectedTabIndx == 0 && this.menu == 'athlet' && (this.selectedOption == 2 || this.selectedOption == 3)) {
            let excelData = [];
            this.selectedRecords.forEach((data, idx) => {
                excelData.push({
                    "First_Name": data.firstName,
                    "Last_Name": data.lastName,
                    "Contact": data.contact,
                    "Email": data.email,
                    "Date_Of_Birth": moment(data.dob).format("DD MMM YYYY"),
                    "Age": moment().diff(moment(data.dob), 'years', false),
                    "Gender": data.gender,
                    "Emergency_Contact_Name": _.isArray(data.emergencyContactNames) ? data.emergencyContactNames.map(emergencyContactName => emergencyContactName).join(",\n") : '',
                    "Emergency_Contact_Email": _.isArray(data.emergencyContactEmails) ? data.emergencyContactEmails.map(emergencyContactEmails => emergencyContactEmails).join(",\n") : '',
                    "Emergency_Contact_Number": _.isArray(data.emergencyContactContacts) ? data.emergencyContactContacts.map(emergencyContactContacts => emergencyContactContacts).join(",\n") : '',

                    "Parent_Contact_Name": _.isArray(data.parentsContactNames) ? data.parentsContactNames.map(parentsContactNames => parentsContactNames).join(",\n") : '',
                    "Parent_Contact_Email": _.isArray(data.parentsContactEmails) ? data.parentsContactEmails.map(parentsContactEmails => parentsContactEmails).join(",\n") : '',
                    "Parent_Contact_Number": _.isArray(data.parentsContactContacts) ? data.parentsContactContacts.map(parentsContactContacts => parentsContactContacts).join(",\n") : '',


                    // "Emergency_Contact": data.emergencyContact && data.emergencyContact.length > 0 ? data.emergencyContact[0].name + "\n" + data.emergencyContact[0].phone + "\n" + data.emergencyContact[0].email : '',
                    // "Parents_Contact": data.parentsContact && data.parentsContact.length > 0 ? data.parentsContact[0].name + "\n" + data.parentsContact[0].phone + "\n" + data.parentsContact[0].email : '',

                    "Teams": _.isArray(data.teams) ? data.teams.map(team => team).join(",\n") : '',
                    "Events": _.isArray(data.events) ? data.events.map(event => event).join(",\n") : '',
                    "Location": _.isArray(data.locations) ? data.locations.map(location => location).join(",\n") : '',
                    "Address": (data.addressLine1 ? data.addressLine1 : '') + ' ' + (data.addressLine2 ? data.addressLine2 : ''),
                    "Suburb": data.subUrbn ? data.subUrbn : '',
                    "Postal_Code": data.postalCode ? data.postalCode : '',
                    "AASCF_Waiver": (!_.isUndefined(data.filledAASCFParticipantWaiverForm) ? data.filledAASCFParticipantWaiverForm : false) ? "Yes" : "No",
                    "AASCF_Membership": (!_.isUndefined(data.filledAthleteMembershipForm) ? data.filledAthleteMembershipForm : false) ? "Yes" : "No",
                    "Invoiced": (!_.isUndefined(data.invoice) ? data.invoice : false) ? "Yes" : "No",
                    "Payment_Set_Up": (!_.isUndefined(data.payment) ? data.payment : false) ? "Yes" : "No",
                    "Registration_Payment": (!_.isUndefined(data.isRegPaid) ? data.isRegPaid : false) ? "Yes" : "No"

                });
                if (idx == this.selectedRecords.length - 1 && this.selectedOption == 2) {
                    this.JSONToCSVConvertor(excelData, 'Athletes Report', true, 'xls')
                }
                if (idx == this.selectedRecords.length - 1 && this.selectedOption == 3) {
                    this.JSONToCSVConvertor(excelData, 'Athletes Report', true, 'csv')
                }
            });
        } else if (this.selectedTabIndx == 0 && this.menu == 'staff' && (this.selectedOption == 2 || this.selectedOption == 3)) {
            let excelData = [];
            this.selectedRecords.forEach((data, idx) => {
                excelData.push({
                    "First_Name": data.firstName,
                    "Last_Name": data.lastName,
                    "Contact": data.contact,
                    "Email": data.email,
                    "Date_Of_Birth": moment(data.dob).format("DD MMM YYYY"),
                    "Age": moment().diff(moment(data.dob), 'years', false),
                    "Gender": data.gender,
                    // "Emergency_Contact": data.emergencyContact && data.emergencyContact.length > 0 ? data.emergencyContact[0].name + "\n" + data.emergencyContact[0].phone + "\n" + data.emergencyContact[0].email : '',
                    "Emergency_Contact_Name": _.isArray(data.emergencyContactNames) ? data.emergencyContactNames.map(emergencyContactName => emergencyContactName).join(",\n") : '',
                    "Emergency_Contact_Email": _.isArray(data.emergencyContactEmails) ? data.emergencyContactEmails.map(emergencyContactEmails => emergencyContactEmails).join(",\n") : '',
                    "Emergency_Contact_Number": _.isArray(data.emergencyContactContacts) ? data.emergencyContactContacts.map(emergencyContactContacts => emergencyContactContacts).join(",\n") : '',

                    "Teams": _.isArray(data.teams) ? data.teams.map(team => team).join(",\n") : '',
                    "events": _.isArray(data.events) ? data.events.map(event => event).join(",\n") : '',
                    "Location": _.isArray(data.locations) ? data.locations.map(location => location).join(",\n") : '',
                    "Address": (data.addressLine1 ? data.addressLine1 : '') + ' ' + (data.addressLine2 ? data.addressLine2 : ''),
                    "Suburb": data.subUrbn ? data.subUrbn : '',
                    "Postal_Code": data.postalCode ? data.postalCode : '',
                    "AASCF_Waiver": (!_.isUndefined(data.filledAASCFParticipantWaiverForm) ? data.filledAASCFParticipantWaiverForm : false) ? "Yes" : "No",
                    "AASCF_Membership": (!_.isUndefined(data.filledAthleteMembershipForm) ? data.filledAthleteMembershipForm : false) ? "Yes" : "No",
                    "Invoiced": (!_.isUndefined(data.invoice) ? data.invoice : false) ? "Yes" : "No",
                    "Payment_Set_Up": (!_.isUndefined(data.payment) ? data.payment : false) ? "Yes" : "No"

                });
                if (idx == this.selectedRecords.length - 1 && this.selectedOption == 2) {
                    this.JSONToCSVConvertor(excelData, 'Coaches Report', true, 'xls')
                }
                if (idx == this.selectedRecords.length - 1 && this.selectedOption == 3) {
                    this.JSONToCSVConvertor(excelData, 'Coaches Report', true, 'csv')
                }
            });
        }
        else if (this.selectedTabIndx == 0 && this.menu == 'allergy' && (this.selectedOption == 2 || this.selectedOption == 3)) {
            let excelData = [];
            this.selectedRecords.forEach((data, idx) => {
                excelData.push({
                    "First Name": data.firstName,
                    "Last Name": data.lastName,
                    "Date of Birth": moment(data.dob).format("DD MMM YYYY"),

                    "Teams": _.isArray(data.prefTeamIds) ? data.prefTeamIds.map(team => team.name).join(",\n") : '',

                    "Locations": _.isArray(data.prefLocationId) ? data.prefLocationId.map(location => location.name).join(",\n") : '',

                    //"Emergency Contact Name": data.emergencyContact && data.emergencyContact.length > 0 ? data.emergencyContact[0].name : '',

                    //"Emergency Contact": data.emergencyContact && data.emergencyContact.length > 0 ? data.emergencyContact[0].phone + "\n" + data.emergencyContact[0].email : '',

                    "Emergency Contact Name": data.emgContactName || '-',//emergencyContact && data.emergencyContact.length > 0 ? data.emergencyContact[0].name : '',

                    "Emergency Contact": [data.emgContact || '', data.emgMail || ''].join("\n").trim(),
                    "Allergy Title": data.allergySummary ? data.allergySummary : "",
                    "Allergy Description": data.allergyDesc ? data.allergyDesc : "",
                    "Injury Title": data.injurySummary ? data.injurySummary : "",
                    "Injury Description": data.injuryDesc ? data.injuryDesc : ""
                });
                if (idx == this.selectedRecords.length - 1 && this.selectedOption == 2) {
                    this.JSONToCSVConvertor(excelData, 'Allergies / Conditions / Past Injuries Report', true, 'xls')
                }
                if (idx == this.selectedRecords.length - 1 && this.selectedOption == 3) {
                    this.JSONToCSVConvertor(excelData, 'Allergies / Conditions / Past Injuries Report', true, 'csv')
                }
            });
        }
        else if (this.selectedTabIndx == 0 && this.menu == 'injuryReport' && (this.selectedOption == 2 || this.selectedOption == 3)) {

            const req = new XMLHttpRequest();
            req.open('GET', 'assets/data/injuryReport/newinjuryReport.json');

            req.onload = () => {

                let reportList = JSON.parse(req.response).reportList

                let excelData = [];
                this.selectedRecords.forEach((data, idx) => {
                    let athleteData = data.athlete[0]
                    let rowData = {
                        "First Name": athleteData.firstName,
                        "Last Name": athleteData.lastName,
                        "Date of Birth": moment(athleteData.dob).format("DD MMM YYYY"),
                        "Age": moment().diff(moment(athleteData.dob), 'years', false),
                        'Emergency Contact Name': _.isArray(data.athleteDetails.emergencyContactNames) ? data.athleteDetails.emergencyContactNames.map(emergencyContactName => emergencyContactName).join(",\n") : '',
                        'Emergency Contact ': [data.athleteDetails.emergencyContactEmails[0] || '', data.athleteDetails.emergencyContactContacts[0] || ''].join("\n").trim(),
                        "Gender": athleteData.gender,
                        "Description": data.desc,
                        "Treatment": data.treatment
                    }

                    let details = data.details
                    reportList.forEach(reportElement => {
                        let injuryDetail = details
                            .filter((detail) => {
                                return detail.question == reportElement.name
                            })
                            .map((detail) => {
                                let options = detail.options.join(', ')
                                if (detail.other && detail.other != '') {
                                    options = options + ', ' + detail.other
                                }
                                return options
                            })
                        if (injuryDetail.length > 0) {
                            rowData[reportElement.name] = injuryDetail[0]
                        }
                        else {
                            rowData[reportElement.name] = ''
                        }
                    });

                    excelData.push(rowData)
                    if (idx == this.selectedRecords.length - 1 && this.selectedOption == 2) {
                        this.JSONToCSVConvertor(excelData, 'Injuries Report', true, 'xls')
                    }
                    if (idx == this.selectedRecords.length - 1 && this.selectedOption == 3) {
                        this.JSONToCSVConvertor(excelData, 'Injuries Report', true, 'csv')
                    }
                });
            }
            req.send();
        }

        // Your file will begin downloading shortly.
        // this.snackBar.open('File is being downloaded.', '', {
        //     duration: 3000,
        //     extraClasses: ['blue-snackbar']
        // });
        this.dialogRef.close();
        this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: "Your file will begin downloading shortly. " })
    }



    makePdf(name, columns, data, width, height) {
        width ? width : 1200;
        height ? height : 900;
        var doc = new jsPDF('l', 'mm', [width, height]);
        doc.addFileToVFS("AvenirLTStd-Light.woff", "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")
        doc.addFont('AvenirLTStd-Light.woff', 'AvenirLTStd-Light', 'normal');
        doc.addFont('AvenirLTStd-Light.woff', 'AvenirLTStd-Light', 'bold');
        doc.setFont('AvenirLTStd-Light');
        doc.setFontSize(20)
        if (this.header) {
            // console.log('this.header', this.header);
            doc.text(this.header, 14, 15);
            doc.autoTable({
                body: data,
                columns: columns,
                theme: 'grid',
                startY: 40,
                headerStyles: {
                    fillColor: [153, 153, 255],
                    fontSize: 9
                },
            })
        }
        else {
            if (this.menu == 'allergy') {
                //console.log("Allergy PDF")
                doc.autoTable({
                    body: data,
                    columns: columns,
                    theme: 'grid',
                    headStyles: {
                        fillColor: [153, 153, 255],
                        fontSize: 9
                    },
                    columnStyles: {
                        injuryDesc: { cellWidth: 40 },
                        allergyDesc: { cellWidth: 40 },
                    }
                })
            }
            else if (this.menu == 'injuryReport') {
                //console.log("Injury Report PDF")
                doc.autoTable({
                    body: data,
                    columns: columns,
                    theme: 'grid',
                    headStyles: {
                        fillColor: [153, 153, 255],
                        fontSize: 9
                    },
                    columnStyles: {
                        firstName: { cellWidth: 25 },
                        lastName: { cellWidth: 25 },
                        dob: { cellWidth: 20 },
                        age: { cellWidth: 10 },
                        gender: { cellWidth: 17 },
                        desc: { cellWidth: 35 },
                        treatment: { cellWidth: 35 }
                    }
                })
            }
            // else if (this.menu == 'athlet') {
            //     //console.log("Injury Report PDF")
            //     doc.autoTable({
            //         body: data,
            //         columns: columns,
            //         theme: 'grid',
            //         headStyles: {
            //             fillColor: [153, 153, 255],
            //             fontSize: 9
            //         },
            //         columnStyles: {
            //             name: { cellWidth: 25 },
            //             dob: { cellWidth: 20 },
            //             age: { cellWidth: 10 },
            //             gender: { cellWidth: 18 },
            //             desc: { cellWidth: 35 },
            //             treatment: { cellWidth: 35 }

            //         },
            //         styles: {
            //             cellWidth: 25,
            //         },
            //     })
            // }
            else {
                doc.autoTable({
                    body: data,
                    columns: columns,
                    theme: 'grid',
                    headStyles: {
                        fillColor: [153, 153, 255],
                        fontSize: 13
                    },
                })
            }
        }

        doc.save(name + '.pdf');
    }

    makeTeamPdf(name, columns, data, width, height) {
        width ? width : 1200;
        height ? height : 900;
        var doc = new jsPDF('l', 'mm', [width, height]);

        doc.addFileToVFS("AvenirLTStd-Light.woff", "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")
        doc.addFont('AvenirLTStd-Light.woff', 'AvenirLTStd-Light', 'normal');
        doc.addFont('AvenirLTStd-Light.woff', 'AvenirLTStd-Light', 'bold');
        doc.setFont('AvenirLTStd-Light');
        for (let i = 0; i < data.length; i++) {
            if (i > 0 && data[i].members > 10) {
                doc.addPage('l', 'mm', [width, height]);
            } else if (i > 0) {
                doc.addPage('l', 'mm', [width, height / 2]);
            }

            let keys = Object.keys(data[i]);

            keys.forEach((key, idx) => {
                if (data[i].hasOwnProperty(key) && !Array.isArray(data[i][key])) {

                    if (key == "Team_Name") {
                        doc.setFont('AvenirLTStd-Light', 'bold');
                        doc.setFontSize(25)
                        doc.text(`${data[i][key]}`, 15, (idx * 10) + 20);
                    }
                    else {
                        doc.setFont('AvenirLTStd-Light', 'normal');
                        doc.setFontSize(15)
                        doc.text(`${key} : ${data[i][key]}`, 15, (idx * 10) + 20);
                    }
                }

                else if (data[i].hasOwnProperty(key) && Array.isArray(data[i][key])) {
                    doc.autoTable({
                        body: data[i].members,
                        columns: columns,
                        theme: 'grid',
                        startY: 40,
                        headerStyles: {
                            fillColor: [153, 153, 255],
                            fontSize: 9
                        },

                    })
                }

                if ((i == data.length - 1) && (idx == keys.length - 1)) {
                    doc.save(name + '.pdf');
                }
            });
        }
    }

    JSONToCSVConvertor(JSONData, ReportTitle, ShowLabel, fileFormat) {

        //If JSONData is not an object then JSON.parse will parse the JSON string in an Object
        var arrData = typeof JSONData != 'object' ? JSON.parse(JSONData) : JSONData;

        var CSV = '';
        //Set Report title in first row or line

        CSV += ReportTitle + '\r\n\n';

        //This condition will generate the Label/Header
        if (ShowLabel) {
            var row = "";

            //This loop will extract the label from 1st index of on array
            for (var index in arrData[0]) {

                //Now convert each value to string and comma-seprated
                row += index + ',';
            }

            row = row.slice(0, -1);

            //append Label row with line break
            CSV += row + '\r\n';
        }

        //1st loop is to extract each row
        for (var i = 0; i < arrData.length; i++) {
            var row = "";

            //2nd loop will extract each column and convert it in string comma-seprated
            for (var index in arrData[i]) {
                row += '"' + arrData[i][index] + '",';
            }

            row.slice(0, row.length - 1);

            //add a line break after each row
            CSV += row + '\r\n';
        }

        if (CSV == '') {
            alert("Invalid data");
            return;
        }

        //Generate a file name
        var fileName = ReportTitle;
        //this will remove the blank-spaces from the title and replace it with an underscore
        //fileName += ReportTitle.replace(/ /g,"_");   

        //Initialize file format you want csv or xls
        var uri = 'data:text/' + fileFormat + ';charset=utf-8,' + encodeURI(CSV);

        // Now the little tricky part.
        // you can use either>> window.open(uri);
        // but this will not work in some browsers
        // or you will not get the correct file extension    

        //this trick will generate a temp <a /> tag
        var link = document.createElement("a");
        link.href = uri;

        //set the visibility hidden so it will not effect on your web-layout
        //link.style = "visibility:hidden";
        link.download = fileName + "." + fileFormat;

        //this part will append the anchor tag and remove it after automatic click
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    closeModel() {
        this.dialogRef.close();
    }
}

function member(type) {
    return function (user) {
        return {
            "firstName": user.firstName,
            "lastName": user.lastName,
            "Member_Type": type,
            "Email": user.email ? user.email : '',
            "Contact_No": user.contact,
            "Address": formAddress([user.addressLine1, user.addressLine2, user.subUrbn, user.postalCode]),
            "Gender": user.gender,
            "DOB": user.dob ? moment(user.dob).format('DD MMM YYYY') : '',
            "AGE": moment().diff(moment(user.dob), 'years', false),
            "parents": user.parents,
            "parentsContact": user.parentsContact,
            "emergencyContact": user.emergencyContact,
            "AASCF_Waiver": (!_.isUndefined(user.filledAASCFParticipantWaiverForm) ? user.filledAASCFParticipantWaiverForm : false) ? "Yes" : "No",
            "AASCF_Membership": (!_.isUndefined(user.filledAthleteMembershipForm) ? user.filledAthleteMembershipForm : false) ? "Yes" : "No",
            "Payment": (!_.isUndefined(user.payment) ? user.payment : false) ? "Yes" : "No",
            "Invoiced": (!_.isUndefined(user.invoice) ? user.invoice : false) ? "Yes" : "No",
            "Parent_Name": !_.isEmpty(user.parentsContact) ? `${user.parentsContact[0].name || ''} ${user.parentsContact[0].lastName || ''}`.trim() : '',
            "Parent_Email": !_.isEmpty(user.parentsContact) ? user.parentsContact[0].email : '',
            "Parent_Contact": !_.isEmpty(user.parentsContact) ? user.parentsContact[0].phone : '',
            "Emergency_Name": !_.isEmpty(user.emergencyContact) ? `${user.emergencyContact[0].name || ''} ${user.emergencyContact[0].lastName || ''}`.trim() : '',
            "Emergency_Email": !_.isEmpty(user.emergencyContact) ? user.emergencyContact[0].email : '',
            "Emergency_Contact": !_.isEmpty(user.emergencyContact) ? user.emergencyContact[0].phone : '',
        }
    }
}

let formAddress = (address) => {
    return address.filter((e) => !_.isEmpty(e)).join(',')
}