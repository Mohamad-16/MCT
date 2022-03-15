import { NgModule, Component, EventEmitter, Output, Input, ViewChild } from '@angular/core';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import * as _ from 'underscore';
import { CalenderService } from '../../services/calenderService';
import { SettingService } from '../../services/settingService';
import { ErrorshowService } from '../../services/error_show.service';
import { ConfirmBackModel } from '../dialouges/newEventConfirmBack/confirmBackDialogue';
import { INgxMyDpOptions } from 'ngx-mydatepicker';
import { REGEX } from "../../services/regx.service";
import { FileReaderEvent } from "../../interface/fileReader.interface";

import * as moment from 'moment';

@Component({
    selector: "addReceptionist",
    templateUrl: "addReceptionist.html",
})

export class AddReceptionistModel {

    dialogRef: MdDialogRef<AddReceptionistDialogueComponet>;
    lastCloseResult: string;
    config: MdDialogConfig = {
        disableClose: false,
        height: '600px',
        width: '900px',
        position: {
            top: '',
            bottom: '',
            left: '',
            right: ''
        }
    };

    ngOnInit() {

    }

    constructor(public dialog: MdDialog) { }

    openExportModel() {
        this.config.data = {

        }
        this.dialogRef = this.dialog.open(AddReceptionistDialogueComponet, this.config);
        this.dialogRef.afterClosed().subscribe(result => {
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
    }
}

@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialougecontent.html',
    styleUrls: ["addReceptionist.scss"]
})

export class AddReceptionistDialogueComponet {
    seasonData: Array<any> = [];
    currentSeason
    receptionistDetail: any = {}
    dataOfBirth: any
    today =new Date()
    myOptions: INgxMyDpOptions = {
        dateFormat: 'dd/mm/yyyy',
        showTodayBtn: false,
        maxYear:9999,
        disableDateRanges: [{begin:{year: this.today.getFullYear(), month: this.today.getMonth() + 1, day: this.today.getDate() + 1},end:{year:9999,month:12,day:31}}],
    };
    uploadFileType: any = [ 'jpg', 'jpeg', 'png', 'tif', 'tiff',  'gif',  'bmp', 'eps', 'raw', 'cr2', 'nef', 'orf', 'sr2'];
    fileSizes: any = [20, 400];
    profilePicture: any
    profilePictureData: any
    profilePictureSet = false
    @ViewChild("CREATE") createReceptionistConfirmModel: ConfirmBackModel;
    listLoader = false
    constructor(public dialogRef: MdDialogRef<AddReceptionistDialogueComponet>, public ErrorshowService: ErrorshowService, public CalenderService: CalenderService, private SettingService: SettingService) {
        this.dataOfBirth = { jsdate: new Date() };
        this.receptionistDetail.contacts = []
    }

    closeModel() {
        this.dialogRef.close();
    }

    createReceptionist() {
        if (this.isValidationSuccess()) {
            //console.log(this.receptionistDetail)
            this.createReceptionistConfirmModel.openExportModel()
        }
    }

    async confirm() {
        this.listLoader = true
        var profilePictureFileKey = null
        if (this.profilePictureSet) {
            profilePictureFileKey = await this.uploadMedia(this.profilePictureData);
        }

        // Form request object after implementation of api
        var requestObject = {
            profile: {
                profilePicId: profilePictureFileKey,
                firstName: this.receptionistDetail.firstName,
                lastName: this.receptionistDetail.lastName,
                email: this.receptionistDetail.email,
                contact: this.receptionistDetail.contact,
                dob: moment(this.dataOfBirth.jsdate).format('YYYY-MM-DD'),
                gender: this.receptionistDetail.gender,
            },
            contact: {
                emergencyContacts: this.receptionistDetail.contacts
            },
            seasonId: this.receptionistDetail.currentSeason
        }

        this.SettingService.createReceptionist(requestObject).subscribe(
            data => {
                if (data.statusCode == 200 || data.statusCode == 201) {
                    this.listLoader = false
                    this.showSuccessMessage("Receptionist created successfully")
                    this.closeModel()
                }
                else {
                    this.listLoader = false
                    this.ErrorshowService.showRespMesg(data)
                }
            },
            err => {
                this.listLoader = false
                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            }
        )

    }

    isValidationSuccess(): Boolean {
        let emailRegex = new RegExp(REGEX.email);
        let phoneNumberRegex = new RegExp(REGEX.australianPhoneNumber);
        if (!this.receptionistDetail.firstName || this.receptionistDetail.firstName == "") {
            this.showErrorMessage("Please enter first name")
            return false
        }
        else if (!this.receptionistDetail.lastName || this.receptionistDetail.lastName == "") {
            this.showErrorMessage("Please enter last name")
            return false
        }
        else if (!this.receptionistDetail.gender || this.receptionistDetail.gender == "") {
            this.showErrorMessage("Please select the gender")
            return false
        }
        else if (!this.receptionistDetail.email || this.receptionistDetail.email == "") {
            this.showErrorMessage("Please enter email ID")
            return false
        }
        else if (this.receptionistDetail.email && (!emailRegex.test(this.receptionistDetail.email))) {
            this.showErrorMessage("Please enter a valid email ID")
            return false
        }
        // contacts not mandotary for receptionist
        // else if (!this.receptionistDetail.contact || this.receptionistDetail.contact == "") {
        //     this.showErrorMessage("Please enter phone number")
        //     return false
        // }
        // else if (this.receptionistDetail.contact && !phoneNumberRegex.test(this.receptionistDetail.contact)) {
        //     this.showErrorMessage("Please enter a valid phone number")
        //     return false
        // }
        // else if (this.receptionistDetail.contacts.length == 0) {
        //     this.showErrorMessage("Please add at least one emergency contact")
        //     return false
        // }
        return true
    }

    updateContact(res) {
        if (res.uIndx == 'new') {
            this.addContact(res)
        }
        else {
            this.editContact(res)
        }
    }

    editContact(contact) {
        this.receptionistDetail.contacts[contact.uIndx] = contact;
    }

    addContact(contact) {
        this.receptionistDetail.contacts.push(contact)
    }

    showErrorMessage(message: string) {
        this.ErrorshowService.showRespMesg({ statusMessage: message })
    }

    showSuccessMessage(message: string) {
        this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: message })
    }

    fileUpload1(event: any, res) {

        var reader = new FileReader();
        reader.onload = (e: FileReaderEvent) => {
            //console.log(e);
            this.profilePicture = e.target.result
            this.profilePictureSet = true
        };
        this.profilePictureData = event.target.files[0];
        reader.readAsDataURL(event.target.files[0]);
    }

    uploadMedia(media) {
        return new Promise((resolve, reject) => {
            try {
                this.CalenderService.saveFileUser(media).subscribe(
                    data => {
                        resolve(data.fileKey);
                        //console.log("File uploaded");
                    }, err => {
                        reject(JSON.parse(err._body));
                        this.ErrorshowService.Showerror(JSON.parse(err._body));
                    }
                )
            } catch (e) {

            }
        });

    }

    ngOnInit() {
        const filters = {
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
                "-startDate"
            ]
        }
        this.SettingService.getSeasonDatesList(filters).subscribe(res => {
            if (res && res['result'] && res['result']['data']) {
                this.seasonData = res['result']['data'];
                this.currentSeason = this.seasonData.filter(val => val.isActive == true)
                console.log(this.currentSeason)
                this.receptionistDetail.currentSeason = this.currentSeason[0]._id
            }
        })
    }

}
