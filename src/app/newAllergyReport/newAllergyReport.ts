import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MapService } from '../services/errMapServices/errMapService';
import { Location } from '@angular/common';
import { DomSanitizer } from "@angular/platform-browser";
import { SettingService } from '../services/settingService';
import { ErrorshowService } from '../services/error_show.service';
import * as moment from 'moment';
import { CalenderService } from '../services/calenderService';
import { FileReaderEvent } from 'app/interface/fileReader.interface';
import * as _ from 'underscore';
import { FormControl } from '@angular/forms';
import { getName } from 'app/shared/utilities/utils';

@Component({
    selector: 'newAllergyReport',
    templateUrl: './newAllergyReport.html',
    styleUrls: ['newAllergyReport.scss']
})

export class NewAllergyReport {
    dte_dob: any = new Date();
    list: any = {
        status: false
    }
    athleteNameFormControl = new FormControl();
    filteredAthLetes
    createDOM: boolean = false;
    param: any;
    selectedUser: any;
    arrayOfStrings: any;
    errorMap: any;
    allergyDate: Date;
    listLoader: boolean = false
    athletList: any = [];
    allergyList: any = []
    allergyData: any = {
        "athleteId": "",
        "allergySummary": "",
        "allergyDescription": "",
        "injurySummary": "",
        "injuryDescription": "",
        "pics": []
    };

    attachments: any = []
    hasDeletedAttachments: boolean;
    docTypes: any = [ 'jpg', 'jpeg', 'png', 'tif', 'tiff',  'gif',  'bmp', 'eps', 'raw', 'cr2', 'nef', 'orf', 'sr2'];
    fileSizes: any = [20, 400];
    constructor(private CalenderService: CalenderService, public ErrorshowService: ErrorshowService, private SettingService: SettingService, private _sanitizer: DomSanitizer, private route: ActivatedRoute, private _location: Location) {
        this.getAthletList();
        this.errorMap = new MapService()
        this.allergyDate = new Date()
        this.filteredAthLetes = this.athleteNameFormControl.valueChanges
            .startWith(null)
            .map(user => user && typeof user === 'object' ? user.firstName : user)
            .map(searchkey => searchkey ? this.filter(searchkey) : this.athletList.slice());
    }
    filter(name: string) {
        return this.athletList.filter((user: any) => (user.firstName + user.lastName).toLowerCase().indexOf(name.toLowerCase()) > -1);
    }

    ngOnInit() {

        this.route.params.subscribe(params =>
            this.param = params);

        $('.mat-list-item').removeClass('open');  // remoce active class

        if (this.param.param == 'athelete') {
            $('.athelete_state').addClass('open');
        } else {
            $('.Staff_state').addClass('open');  // set active route class
        }

    }

    autocompleListFormatter = (data: any) => {
        return _.isEmpty(data) ? '' : data.name
    }
    async getAthletList() {
        this.listLoader = true
        await this.getAllergyList()
        let reqObj = {
            "sort": [
                "+firstName"
            ],
            "pagination": {
                "page": 0,
                "limit": 0,
                "index": 0
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": [
                    {
                        "key": "scopes",
                        "value": "ATHLET"
                    },
                    {
                        "key": "isRegisterd",
                        "value": true
                    },
                    {
                        "key": "isDeleted",
                        "value": false
                    }
                ]
            }
        }

        this.SettingService.getAtheletList(reqObj).subscribe(
            data => {
                this.athletList = data.result.data;
                this.athletList = this.athletList.filter((athlete) => {
                    return !this.allergyList.map((allergyReport) => {
                        return allergyReport.athleteId[0]._id
                    }).includes(athlete._id)
                }).map((athlete) => {
                    athlete['name'] = getName(athlete)
                    return athlete
                })
                this.athleteNameFormControl.setValue('')
                this.listLoader = false
            },
            err => {
                let showerror = JSON.parse(err._body);
                this.ErrorshowService.Showerror(showerror);
                this.listLoader = false
            }
        )
    }

    getAllergyList() {
        let reqObj = {
            "sort": [
                "+firstName"
            ],
            "pagination": {
                "page": 0,
                "limit": 0,
                "index": 0
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": []
            }
        };

        return new Promise((resolve) => {
            try {
                this.SettingService.getAllergiesList(reqObj).subscribe(res => {
                    if (res && res.result && res.result.data) {
                        this.allergyList = res.result.data
                        resolve()
                    }
                    else {
                        this.allergyList = []
                        resolve()
                    }
                },
                    err => {
                        //console.log(err)
                        this.allergyList = []
                        resolve()
                    })
            }
            catch (e) {
                //console.log("allergy listerror " + e);
                this.allergyList = []
                resolve()
            }
        });
    }

    validateReport() {
        if (this.allergyData.athleteId == "") {
            this.errorMap.put("athleteError", "Please choose an athlete.")
        }
        else {
            this.errorMap.remove("athleteError")
        }

        if (_.isEmpty(this.allergyData.injuryDescription.trim()) && _.isEmpty(this.allergyData.injurySummary.trim()) && _.isEmpty(this.allergyData.allergyDescription.trim()) && _.isEmpty(this.allergyData.allergySummary.trim())) {
            this.errorMap.put("addDataAlert", "Please enter allergy or injury details")
        }
        else {
            this.errorMap.remove("addDataAlert")
        }

        if (!_.isEmpty(this.allergyData.allergyDescription.trim()) && _.isEmpty(this.allergyData.allergySummary.trim())) {
            this.errorMap.put("allergySummError", "Please enter a summary for Allergy / Conditions")
        }
        else {
            this.errorMap.remove("allergySummError")
        }

        if (!_.isEmpty(this.allergyData.allergySummary.trim()) && _.isEmpty(this.allergyData.allergyDescription.trim())) {
            this.errorMap.put("allergyDescError", "Please enter the Allergy / Conditions description")
        }
        else {
            this.errorMap.remove("allergyDescError")
        }

        if (!_.isEmpty(this.allergyData.injurySummary.trim()) && _.isEmpty(this.allergyData.injuryDescription.trim())) {
            this.errorMap.put("injuryDescError", "Please enter the Injury description")
        }
        else {
            this.errorMap.remove("injuryDescError")
        }

        if (!_.isEmpty(this.allergyData.injuryDescription.trim()) && _.isEmpty(this.allergyData.injurySummary.trim())) {
            this.errorMap.put("injurySummError", "Please enter a summary for Injury")
        }
        else {
            this.errorMap.remove("injurySummError")
        }

        if (this.errorMap.isEmpty()) {
            return true;
        } else {
            return false;
        }
    }


    async saveAllergy() {

        if (this.validateReport()) {
            this.listLoader = true
            for (var attachment of this.attachments) {

                if (!attachment.isDeleted) {
                    this.allergyData.pics.push(await this.uploadFile(attachment.fileData))
                }
            }

            var requestObject = {
                athleteId: this.allergyData.athleteId,
                details: {
                    illness: {
                        summery: this.allergyData.allergySummary,
                        desc: this.allergyData.allergyDescription,
                        pics: this.allergyData.pics
                    },
                    injury: {
                        summery: this.allergyData.injurySummary,
                        desc: this.allergyData.injuryDescription,
                        pics: []
                    }
                }
            }

            if (_.isEmpty(this.allergyData.allergySummary.trim()) && _.isEmpty(this.allergyData.allergyDescription.trim())) {
                delete (requestObject.details.illness)
            }

            if (_.isEmpty(this.allergyData.injurySummary.trim()) && _.isEmpty(this.allergyData.injuryDescription.trim())) {
                delete (requestObject.details.injury)
            }

            this.SettingService.createAllergyReport(requestObject).subscribe(
                data => {
                    this.ErrorshowService.showRespMesg(data);
                    this.backFun()
                    this.listLoader = false
                },
                err => {
                    this.listLoader = false
                    this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                }
            )
        }
    }

    validateDate() {
        if (moment(this.allergyDate).isAfter(moment())) {
            this.errorMap.put("futureDataError", "The allergy date cannot be in future.")
        }
        else {
            this.errorMap.remove("futureDataError")
        }
    }

    fileUpload1(res) {
        //console.log('res 1 s', res);
        var reader = new FileReader();
        reader.onload = (e: FileReaderEvent) => {
            //console.log(e);
            this.attachments.push({ id: e.target.result, isUploaded: false, isDeleted: false, fileData: res.target.files[0] })
            //this.contractFiles.push({ doc: res.target.files[0], name: res.target.files[0].name, expiry: { jsdate: new Date() }, fileId: e.target.result, isContract: true, isUploaded: false });
            //his.contractUploaded = true
        };
        reader.readAsDataURL(res.target.files[0]);
    }

    removeImage(image) {
        image.isDeleted = true
        this.hasDeletedAttachments = true
    }

    undoDeleteAttachments() {
        this.attachments = this.attachments.map((attachment) => {
            attachment.isDeleted = false;
            return attachment
        })
        this.hasDeletedAttachments = false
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
                        this.ErrorshowService.Showerror(JSON.parse(err._body));
                    }
                )
            }
            catch (e) {
                //console.log("File upload error " + e);
            }
        });

    }


    backFun() {
        this._location.back();
    }

    autoCompleteChanged(obj, event) {
        //console.log('event', event);
        if (event.source._selected) {
            this.allergyData.athleteId = obj._id;;
        }
    }
}