import { Component, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { MapService } from '../services/errMapServices/errMapService';
import { MESSAGES } from "../services/messages/messages.services";
import { REGEX } from "../services/regx.service";
import { Location } from '@angular/common';
import { environment } from '../../environments/environment';
import { SettingService } from '../services/settingService';
import { AthleteService } from '../services/athleteService';
import { ErrorshowService } from '../services/error_show.service';
import { CalenderService } from '../services/calenderService';
import { FileReaderEvent } from 'app/interface/fileReader.interface';
import { Lightbox, LightboxConfig, LightboxEvent, LIGHTBOX_EVENT, IEvent, IAlbum } from 'angular2-lightbox';
import * as _ from 'underscore';
@Component({
    selector: 'allergyReport',
    templateUrl: './allergyReport.html',
    styleUrls: ['./allergyReport.scss']
})
export class AllergyReport {
    dte_dob: any = new Date();
    param: any;
    data: any;
    errorMap: any;
    rootUrl: string = environment.apiHost;
    reqFilters: any;

    docTypes: any = [  'jpg', 'jpeg', 'png', 'tif', 'tiff',  'gif',  'bmp', 'eps', 'raw', 'cr2', 'nef', 'orf', 'sr2'];
    fileSizes: any = [20, 400];
    listLoader: boolean = false
    hasDeletedAttachments: boolean;
    constructor(private _lighboxConfig: LightboxConfig, private _lightbox: Lightbox, private CalenderService: CalenderService, private router: Router, private route: ActivatedRoute, private _location: Location, private SettingService: SettingService, private AthleteService: AthleteService, private ErrorshowService: ErrorshowService) {
        this.reqFilters = {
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
        this.logAmplitudeEvent('ADMIN_ALERGY_REPORT_VISIT');
        this.errorMap = new MapService()
        _lighboxConfig.disableScrolling = true
        _lighboxConfig.centerVertically = true
        _lighboxConfig.fadeDuration = 0.5;
        _lighboxConfig.resizeDuration = 0.2

    }

    //log amplitude event 
    logAmplitudeEvent(eventName): void {
        let amplitudeData = {
            eventName: eventName,
            eventProperties: {}
        }
        this.ErrorshowService.logAmplitudeEvent(amplitudeData);
    };

    ngOnInit() {
        $('.mat-list-item').removeClass('open');  // remoce active class
        $('.athelete_state').addClass('open');  // set active route class
        this.route.params.subscribe(params =>
            this.param = params);
        this.getAllergyData();
    }


    backFun() {
        this._location.back();
    }

    calculateAge() {
       
        var dateOfBirth = new Date(this.data.dob);
        var dateToCalculate = new Date();
        var calculateYear = dateToCalculate.getFullYear();
        var calculateMonth = dateToCalculate.getMonth();
        var calculateDay = dateToCalculate.getDate();

        var birthYear = dateOfBirth.getFullYear();
        var birthMonth = dateOfBirth.getMonth();
        var birthDay = dateOfBirth.getDate();

        var age = calculateYear - birthYear;
        var ageMonth = calculateMonth - birthMonth;
        var ageDay = calculateDay - birthDay;;

        if (ageMonth < 0 || (ageMonth == 0 && ageDay < 0)) {
            age = age - 1;
        }
        this.data.age = age;
       
    }

    getAllergyData(): void {
        let reqObj = this.reqFilters;
        reqObj.filters.valueFilters.push({
            "key": "_id",
            "value": this.param.id
        });
        this.listLoader = true
        this.SettingService.getAllergiesList(reqObj).subscribe(res => {
            if (res && res.result && res.result.data && res.result.data[0]) {
                this.formAllegryDetails(res.result.data.filter((allergyReport) => {
                    return allergyReport._id == this.param.id
                })[0]);
                this.listLoader = false
            }
        }, err => {
            this.logAmplitudeEvent('Failed Fetch Allergy Data')
            this.listLoader = false
        })
    }

    getAthletData(id): void {
        let url = '/atheleteDetail/' + id + '/approved'
        this.router.navigate([url]);
    }

    viewAthleteProfile(): void {
        this.getAthletData(this.data.athleteId);
    }

    formAllegryDetails(allergyDetail): void {

        let athleteData = allergyDetail.athleteId[0];
        this.data = {
            id: allergyDetail._id,
            fname: athleteData.firstName,
            lname: athleteData.lastName,
            dob: new Date(athleteData.dob),
            doa: allergyDetail.allergyStartDate ? new Date(allergyDetail.allergyStartDate) : null,
            membershipNumber: '',
            minAge: '20',
            maxAge: '35',
            sex: athleteData.gender,
            allergySummary: allergyDetail.details ? (allergyDetail.details.illness ? allergyDetail.details.illness.summery : "") : "",
            allergyDescription: allergyDetail.details ? (allergyDetail.details.illness ? allergyDetail.details.illness.desc : "") : "",
            injurySummary: allergyDetail.details ? (allergyDetail.details.injury ? allergyDetail.details.injury.summery : "") : "",
            injuryDescription: allergyDetail.details ? (allergyDetail.details.injury ? allergyDetail.details.injury.desc : "") : "",
            report: allergyDetail.allergyReport,
            createdBy: allergyDetail.createdBy[0] ? allergyDetail.createdBy[0] : null,
            athleteId: athleteData._id,
            attachments: []

        };
        if (allergyDetail.details && allergyDetail.details.illness) {
            if (allergyDetail.details.illness.pics) {
                this.data.attachments = allergyDetail.details.illness.pics.map((pic) => {
                    return { id: pic, isUploaded: true, isDeleted: false, fileData: null }
                })
            }
        }
       
        this.calculateAge();
    }

    printReport(divName): void {
        var printContents = document.getElementById(divName).innerHTML;
        var originalContents = document.body.innerHTML;

        document.body.innerHTML = printContents;

        window.print();

        document.body.innerHTML = originalContents;

    }

    openImageViewer(index) {
        var albums: Array<IAlbum> = [];

        this.data.attachments.forEach(pic => {
            const album = {
                src: this.getImageUrl(pic.id),
                thumb: '',
                caption: ''
            };
            albums.push(album)
        });

        this._lightbox.open(albums, index, { wrapAround: true, showImageNumberLabel: true });
    }

    validateReport() {
        if (_.isEmpty(this.data.allergySummary.trim()) && _.isEmpty(this.data.allergyDescription.trim()) && _.isEmpty(this.data.injurySummary.trim()) && _.isEmpty(this.data.injuryDescription.trim())) {
            this.errorMap.put("addDataAlert", "Please enter allergy or injury details");
        }
        else {
            this.errorMap.remove("addDataAlert");
        }
        if (!_.isEmpty(this.data.allergySummary.trim()) && _.isEmpty(this.data.allergyDescription.trim())) {
            this.errorMap.put("allergyDescError", "Please enter the Allergy / Conditions description")
        }
        else {
            this.errorMap.remove("allergyDescError")
        }
        if (_.isEmpty(this.data.allergySummary.trim()) && !_.isEmpty(this.data.allergyDescription.trim())) {
            this.errorMap.put("allergySummaryError", "Please enter the Allergy / Conditions Summary")
        }
        else {
            this.errorMap.remove("allergySummaryError")
        }

        if (!_.isEmpty(this.data.injurySummary.trim()) && _.isEmpty(this.data.injuryDescription.trim())) {
            this.errorMap.put("injuryDescError", "Please enter the Injury description")
        }
        else {
            this.errorMap.remove("injuryDescError")
        }
        if (_.isEmpty(this.data.injurySummary.trim()) && !_.isEmpty(this.data.injuryDescription.trim())) {
            this.errorMap.put("injurySummaryError", "Please enter the Injury summary")
        }
        else {
            this.errorMap.remove("injurySummaryError")
        }

        if (!_.isEmpty(this.data.injuryDescription.trim()) && _.isEmpty(this.data.injurySummary.trim())) {
            this.errorMap.put("injurySummError", "Please enter a summary for Injury")
        }
        else {
            this.errorMap.remove("injurySummError")
        }

        if (_.isEmpty(this.data.injuryDescription.trim()) && _.isEmpty(this.data.injurySummary.trim()) && _.isEmpty(this.data.allergyDescription.trim()) && _.isEmpty(this.data.allergySummary.trim())) {
            this.errorMap.put("addDataAlert", "Please enter allergy or injury details")
        }
        else {
            this.errorMap.remove("addDataAlert")
        }



        if (this.errorMap.isEmpty()) {
            return true;
        } else {
            return false;
        }
    }

    getAllergyAttachments() {
        return this.data.attachments.filter((attachment) => {
            return !attachment.isDeleted
        })
    }

    removeImage(image) {
        image.isDeleted = true
        this.hasDeletedAttachments = true
    }

    undoDeleteAttachments() {
        this.data.attachments = this.data.attachments.map((attachment) => {
            attachment.isDeleted = false;
            return attachment
        })
        this.hasDeletedAttachments = false
    }

    async saveAllergy() {


        if (this.validateReport()) {
            this.listLoader = true

            var request = {
                details: {
                    illness: {
                        summery: this.data.allergySummary,
                        desc: this.data.allergyDescription,
                        pics: []
                    },
                    injury: {
                        summery: this.data.injurySummary,
                        desc: this.data.injuryDescription,
                        pics: []
                    }
                }
            };

            for (var attachment of this.data.attachments) {

                if (!attachment.isDeleted) {
                    if (!attachment.isUploaded) {
                        request.details.illness.pics.push(await this.uploadFile(attachment.fileData))
                    }
                    else {
                        request.details.illness.pics.push(attachment.id)
                    }
                }
            }

            if (_.isEmpty(this.data.allergySummary.trim()) && _.isEmpty(this.data.allergyDescription.trim())) {
                delete (request.details.illness)
            }

            if (_.isEmpty(this.data.injurySummary.trim()) && _.isEmpty(this.data.injuryDescription.trim())) {
                delete (request.details.injury)
            }

            this.SettingService.updateAllergyReport(request, this.data.id).subscribe(
                data => {
                    this.ErrorshowService.showRespMesg({ statusCode: 200, statusMessage: 'Successfully updated the report' });
                    this.listLoader = false
                    this.hasDeletedAttachments = false
                    this.getAllergyData();
                    this.logAmplitudeEvent('updated allergy report')
                },
                err => {
                    this.listLoader = false
                    this.logAmplitudeEvent('failed updating allergyreport')
                    this.ErrorshowService.showRespMesg({ statusCode: 500, statusMessage: 'Failed Updating allergy report' })//(JSON.parse(err._body));
                }
            )
        }
    }

    fileUpload1(res) {
        
        var reader = new FileReader();
        reader.onload = (e: FileReaderEvent) => {
            this.data.attachments.push({ id: e.target.result, isUploaded: false, isDeleted: false, fileData: res.target.files[0] })
            //this.contractFiles.push({ doc: res.target.files[0], name: res.target.files[0].name, expiry: { jsdate: new Date() }, fileId: e.target.result, isContract: true, isUploaded: false });
            //his.contractUploaded = true
        };
        reader.readAsDataURL(res.target.files[0]);
    }

    uploadFile(file) {
        return new Promise((resolve, reject) => {
            try {
                this.CalenderService.saveFileUser(file).subscribe(
                    data => {
                        resolve(data.fileKey);
                        this.logAmplitudeEvent('Uploaded Allergy Documents')
                    }, err => {
                        reject(JSON.parse(err._body));
                        this.logAmplitudeEvent('Failed Allergy Documents')
                        this.ErrorshowService.Showerror({ statusCode: 500, statusMessage: 'Failed Adding Allergy Documents' })//(JSON.parse(err._body));
                    }
                )
            }
            catch (e) {
                console.log("File upload error " + e);
            }
        });

    }

    getImageUrl(id) {
        if (id.includes('data:')) {
            return id
        }
        else {
            return this.rootUrl + 'file/' + id + '?authorization=' + localStorage.getItem('authorization') + '&docType=USER'
        }
    }
}