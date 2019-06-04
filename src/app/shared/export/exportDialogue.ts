import { NgModule, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MdTabsModule, MdIconModule, MdTooltipModule, MdDialogModule } from '@angular/material';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import { MdSnackBar } from '@angular/material';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import * as _ from 'underscore';
import * as moment from 'moment';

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

    constructor(public dialog: MdDialog) { }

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
            alert('Please tick atleast one data for export')
        }

        console.log('triggerd model...')
    }
}

@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialougeContent.html',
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
    constructor(public dialogRef: MdDialogRef<JazzDialogComponent>, public snackBar: MdSnackBar) { }

    onExprtTabChange() {
        // console.log(this.selectedTabIndx)
        if (this.selectedTabIndx == 1) {
            this.buttonText = 'Download';
        }
        else {
            this.buttonText = 'Export';
        }
    }

    ngOnInit() {
        // console.log(this.menu);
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
            let pdfData = [];
            this.selectedRecords.forEach((data, idx) => {
                //athlete data
                let athlets = data.athlets.map(athlet => {
                    return {
                        "Member Name"      : `${athlet.firstName} ${athlet.lastName}`,
                        "Member Type": "ATHLETE",
                        "Email"     : athlet.email? athlet.email: '',
                        "Contact No"   : athlet.contact,
                        "DOB"       : athlet.dob? moment(athlet.dob).format('DD MMM YYYY'): '',
                        "parents"   : athlet.parents
                    }
                });

                //coach data
                let coaches = data.coaches.map(coach => {
                    return {
                        "Member Name"      : `${coach.firstName} ${coach.lastName}`,
                        "Member Type": "COACH",
                        "Email"     : coach.email? coach.email: '',
                        "Contact No"   : coach.contact,
                        "DOB"       : coach.dob? moment(coach.dob).format('DD MMM YYYY'): '',
                        "parents"   : coach.parents
                    }
                });

                //common team data
                let commonData = {
                    "Team Name": data.name,
                    "Locations": _.isArray(data.location) ? data.location.map(location => location.name).join(",\n") : '',
                    "members"   : []
                }

                let members = athlets.concat(coaches);
                pdfData[idx] = commonData;
                members.forEach((member, memberIdx) => {
                    
                    if (memberIdx==0) {
                        member = Object.assign(
                            {"Team Name": commonData['Team Name'], 
                            "Locations": commonData['Locations']}, member)
                    } else {
                        member = Object.assign(
                            {"Team Name": '', 
                            "Locations": ''}, member)
                    }
                    let parents = member.parents;
                    
                    delete member['parents'];
                    if (parents && parents.length>0) {
                        parents.forEach((parent, parentIdx) => {
                            
                            if (parentIdx==0) {
                                pdfData[idx]['members'].push(Object.assign({}, member, {
                                    "Parent Name": `${parent.firstName} ${parent.lastName}`,
                                    "Parent Email"     : parent.email? parent.email: '',
                                    "Parent Contact"   : parent.contact,
                                }))
                            } else {
                                pdfData[idx]['members'].push(Object.assign({
                                    "Member Name"      : '',
                                    "Member Type": '',
                                    "Email"     : '',
                                    "Contact"   : '',
                                    "DOB"       : '',
                                    "parents"   : ''
                                }, {
                                    "Parent Name": `${parent.firstName} ${parent.lastName}`,
                                    "Parent Email"     : parent.email? parent.email: '',
                                    "Parent Contact"   : parent.contact,
                                }))
                            }

                            if ((idx == this.selectedRecords.length-1) && (memberIdx == members.length-1) && (parentIdx == member.parents.length-1)) {                                
                                resolve(pdfData)
                            }
                        })
                    } else {
                        pdfData[idx]['members'].push(Object.assign({}, member, {
                            "Parent Name": '',
                            "Parent Email"     : '',
                            "Parent Contact"   : '',
                        }))
                        if ((idx == this.selectedRecords.length-1) && (memberIdx == members.length-1)) {                            
                            resolve(pdfData);
                        }
                    }
                });
                if ((idx == this.selectedRecords.length-1) && (members.length==0)) {                    
                    resolve(pdfData);
                }
            });
        });
    }

    async downloadFun() {
        // console.log(this.selectedOption, this.selectedTabIndx, this.selectedRecords);
        if (this.selectedTabIndx == 0 && this.menu == 'team' && this.selectedOption == 1) {
           let columns = [
            { header: 'Member Name', dataKey: 'Member Name' },
            { header: 'Member Type', dataKey: 'Member Type' },
            { header: 'Email', dataKey: 'Email' },
            { header: 'DOB', dataKey: 'DOB' },
            { header: 'Contact No', dataKey: 'Contact No' },
            { header: 'Parent Name', dataKey: 'Parent Name' },
            { header: 'Parent Email', dataKey: 'Parent Email' },
            { header: 'Parent Contact No', dataKey: 'Parent Contact' },
        ];

        let pdfData = await this.formatPdfData();
        // console.log('pdfData', pdfData);
        
        this.makeTeamPdf('Team Report', columns, pdfData, 900, 600);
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
                { header: 'Name', dataKey: 'name' },
                { header: 'Contact', dataKey: 'contact' },
                { header: 'Email', dataKey: 'email' },
                { header: 'Date Of Birth', dataKey: 'dob' },
                { header: 'Gender', dataKey: 'gender' },
                { header: 'Teams', dataKey: 'teamData' },
                { header: 'Location', dataKey: 'locationData' },
                { header: 'Emergency Contact', dataKey: 'emergencyContact' },
                { header: 'Parents Contact', dataKey: 'parentsContact' },
                { header: 'Address', dataKey: 'address' },
                { header: 'SubUrb', dataKey: 'subUrbn' },
                { header: 'Postal Code', dataKey: 'postalCode' },
            ];
            let pdfData = [];
            this.selectedRecords.forEach((data, idx) => {
                pdfData.push({
                    name: data.firstName + ' ' + data.lastName,
                    contact: data.contact,
                    email: data.email,
                    dob: moment(data.dob).format("DD MMM YYYY"),
                    gender: data.gender,
                    emergencyContact: data.emergencyContact ? data.emergencyContact[0].phone : '',
                    parentsContact: data.parentsContact ? data.parentsContact[0].phone : '',
                    teamData: _.isArray(data.prefTeamIds) ? data.prefTeamIds.map(team => team.name).join(",\n") : '',
                    locationData: _.isArray(data.prefLocationId) ? data.prefLocationId.map(location => location.name).join(",\n") : '',
                    address: (data.addressLine1 ? data.addressLine1 : '') + ' ' + (data.addressLine2 ? data.addressLine2 : ''),
                    subUrbn: data.subUrbn ? data.subUrbn : '',
                    postalCode: data.postalCode ? data.postalCode : ''
                });
                if (idx == this.selectedRecords.length - 1) {
                    this.makePdf('Athlets Report', columns, pdfData, 1200, 600)
                }
            });
        }
        else if (this.selectedTabIndx == 0 && this.menu == 'staff' && this.selectedOption == 1) {
            let columns = [
                { header: 'Name', dataKey: 'name' },
                { header: 'Contact', dataKey: 'contact' },
                { header: 'Email', dataKey: 'email' },
                { header: 'Date Of Birth', dataKey: 'dob' },
                { header: 'Gender', dataKey: 'gender' },
                { header: 'Teams', dataKey: 'teamData' },
                { header: 'Location', dataKey: 'locationData' },
                { header: 'Emergency Contact', dataKey: 'emergencyContact' },
                { header: 'Address', dataKey: 'address' },
                { header: 'SubUrb', dataKey: 'subUrbn' },
                { header: 'Postal Code', dataKey: 'postalCode' },
            ];
            let pdfData = [];
            this.selectedRecords.forEach((data, idx) => {
                pdfData.push({
                    name: data.firstName + ' ' + data.lastName,
                    contact: data.contact,
                    email: data.email,
                    dob: moment(data.dob).format("DD MMM YYYY"),
                    gender: data.gender,
                    emergencyContact: data.emergencyContact ? data.emergencyContact[0].phone : '',
                    teamData: _.isArray(data.prefTeamIds) ? data.prefTeamIds.map(team => team.name).join(",\n") : '',
                    locationData: _.isArray(data.prefLocationId) ? data.prefLocationId.map(location => location.name).join(",\n") : '',
                    address: (data.addressLine1 ? data.addressLine1 : '') + ' ' + (data.addressLine2 ? data.addressLine2 : ''),
                    subUrbn: data.subUrbn ? data.subUrbn : '',
                    postalCode: data.postalCode ? data.postalCode : ''
                });
                if (idx == this.selectedRecords.length - 1) {
                    this.makePdf('Coaches Report', columns, pdfData, 1200, 600)
                }
            });
        }
        if (this.selectedTabIndx == 0 && this.menu == 'team' && (this.selectedOption == 2 || 3)) {
            
            let formattedData = await this.formatPdfData();
            let csvData = formattedData.map(team => team.members);

            csvData = csvData.reduce((a , b) => a.concat(b), []);
            if (this.selectedOption == 2) {
                this.JSONToCSVConvertor(csvData, 'Team Report', true, 'xlsx')
            }
            if (this.selectedOption == 3) {
                this.JSONToCSVConvertor(csvData, 'Team Report', true, 'csv')
            }
                // console.log('pdfData', csvData);
        }
        else if (this.selectedTabIndx == 0 && this.menu == 'attendance' && (this.selectedOption == 2 || 3)) {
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
                    this.JSONToCSVConvertor(excelData, this.header, true, 'xlsx')
                }
                if (idx == this.selectedRecords.length - 1 && this.selectedOption == 3) {
                    this.JSONToCSVConvertor(excelData, this.header, true, 'csv')
                }
            });
        }
        else if (this.selectedTabIndx == 0 && this.menu == 'athlet' && (this.selectedOption == 2 || 3)) {
            let excelData = [];
            this.selectedRecords.forEach((data, idx) => {
                excelData.push({
                    "Name": data.firstName + ' ' + data.lastName,
                    "Contact": data.contact,
                    "Email": data.email,
                    "Date Of Birth": moment(data.dob).format("DD MMM YYYY"),
                    "gender": data.gender,
                    "Emergency Contact": data.emergencyContact ? data.emergencyContact[0].phone : '',
                    "Parents Contact": data.parentsContact ? data.parentsContact[0].phone : '',
                    "Teams": _.isArray(data.prefTeamIds) ? data.prefTeamIds.map(team => team.name).join(",\n") : '',
                    "Location": _.isArray(data.prefLocationId) ? data.prefLocationId.map(location => location.name).join(",\n") : '',
                    "Address": (data.addressLine1 ? data.addressLine1 : '') + ' ' + (data.addressLine2 ? data.addressLine2 : ''),
                    "SubUrb": data.subUrbn ? data.subUrbn : '',
                    "Postal Code": data.postalCode ? data.postalCode : ''
                });
                if (idx == this.selectedRecords.length - 1 && this.selectedOption == 2) {
                    this.JSONToCSVConvertor(excelData, 'Athlets Report', true, 'xlsx')
                }
                if (idx == this.selectedRecords.length - 1 && this.selectedOption == 3) {
                    this.JSONToCSVConvertor(excelData, 'Athlets Report', true, 'csv')
                }
            });
        } else if (this.selectedTabIndx == 0 && this.menu == 'staff' && (this.selectedOption == 2 || 3)) {
            let excelData = [];
            this.selectedRecords.forEach((data, idx) => {
                excelData.push({
                    "Name": data.firstName + ' ' + data.lastName,
                    "Contact": data.contact,
                    "Email": data.email,
                    "Date Of Birth": moment(data.dob).format("DD MMM YYYY"),
                    "gender": data.gender,
                    "Emergency Contact": data.emergencyContact ? data.emergencyContact[0].phone : '',
                    "Teams": _.isArray(data.prefTeamIds) ? data.prefTeamIds.map(team => team.name).join(",\n") : '',
                    "Location": _.isArray(data.prefLocationId) ? data.prefLocationId.map(location => location.name).join(",\n") : '',
                    "Address": (data.addressLine1 ? data.addressLine1 : '') + ' ' + (data.addressLine2 ? data.addressLine2 : ''),
                    "SubUrb": data.subUrbn ? data.subUrbn : '',
                    "Postal Code": data.postalCode ? data.postalCode : ''
                });
                if (idx == this.selectedRecords.length - 1 && this.selectedOption == 2) {
                    this.JSONToCSVConvertor(excelData, 'Coaches Report', true, 'xlsx')
                }
                if (idx == this.selectedRecords.length - 1 && this.selectedOption == 3) {
                    this.JSONToCSVConvertor(excelData, 'Coaches Report', true, 'csv')
                }
            });
        }
        this.snackBar.open('File will download soon', '', {
            duration: 3000
        });
        this.dialogRef.close();
    }



    makePdf(name, columns, data, width, height) {
        width ? width : 1200;
        height ? height : 900;
        var doc = new jsPDF('l', 'mm', [width, height]);
        // console.log('rowsrowsrows', data);
        doc.setFontSize(20)
        if (this.header) {
            // console.log('this.header', this.header);
            doc.text(this.header, 14, 15);
            doc.autoTable({
                body: data,
                columns: columns,
                theme: 'grid',
                startY: 40
            })
        }
        else {
            doc.autoTable({
                body: data,
                columns: columns,
                theme: 'grid'
            })
        }

        doc.save(name + '.pdf');
    }

    makeTeamPdf(name, columns, data, width, height) {
        width ? width : 1200;
        height ? height : 900;
        var doc = new jsPDF('l', 'mm', [width, height]);
        for (let i = 0; i < data.length; i++) {
            if (i>0 && data[i].members>10) {
                doc.addPage('l', 'mm', [width, height]);
            } else if (i>0){
                doc.addPage('l', 'mm', [width, height/2]);
            }

            let keys = Object.keys(data[i]);

            keys.forEach((key, idx) => {
                if (data[i].hasOwnProperty(key) && !Array.isArray(data[i][key])) {
                    doc.text(`${key} : ${data[i][key]}`, 15, (idx*10)+20);
                } 
                
                else if (data[i].hasOwnProperty(key) && Array.isArray(data[i][key])) {
                    doc.autoTable({
                        body: data[i].members,
                        columns: columns,
                        theme: 'grid',
                        startY: 40
                    })
                }

                if ((i== data.length-1) && (idx == keys.length-1)) {                    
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
