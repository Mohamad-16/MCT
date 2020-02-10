import { Component, OnInit, ViewContainerRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators, FormControl, ReactiveFormsModule } from '@angular/forms';
import { MapService } from '../services/errMapServices/errMapService';
import { loginService } from '../services/login.service';
import { MESSAGES } from "../services/messages/messages.services";
import { REGEX } from "../services/regx.service";
import { ToastsManager } from 'ng2-toastr';
import { ErrorshowService } from '../services/error_show.service';
import { FileReaderEvent } from "../interface/fileReader.interface";
import { SettingService } from '../services/settingService';
import { TermsAndConditionsModel } from '../shared/termAndConditions/termsAndConditions';
import { MessagingService } from 'app/services/message.service';
import { HttpEventType, HttpResponse } from '@angular/common/http';
@Component({
  selector: 'create-new-tenant',
  templateUrl: './createTenant.component.html',
  styleUrls: ['./createTenant.component.scss']
})
export class CreateTenantComponent implements OnInit {
  createTenant: any;
  public createTenenetForm: FormGroup;
  public verificationForm: FormGroup;
  errorMap: any;
  showLoader = false;
  typePassword = '';
  fileType_logo: any = ['jpg', 'jpeg', 'png', 'tif', 'tiff', 'gif', 'bmp', 'eps', 'raw', 'cr2', 'nef', 'orf', 'sr2'];
  clubLogo: any;
  clubEvent: any;
  isTenentCreated: boolean = false;
  adminContact: number;
  verfification: any;
  sendOtpProcessing: boolean = false;
  agreementAccepted: boolean = false;
  messages: any = {
    tenentCreationMsg: `Thank you for signing your club up to my Cheer Tribe. Your account will be approved within 48 hours. 
    Once it has been approved, you will receive an email to let you know your account is ready to go, so keep an eye out!`
  };
  mobileNumberMask = ['+', 6, 1, 4, ' ', /\d/, /\d/, /\d/, /\d/, ' ', /\d/, /\d/, /\d/, /\d/]
  phoneNumberMask = ['+', 6, 1, /(2|4|3|7|8)/, ' ', /\d/, /\d/, /\d/, /\d/, ' ', /\d/, /\d/, /\d/, /\d/]
  progressText: string;
  constructor(private messagingService: MessagingService, private SettingService: SettingService, public ErrorshowService: ErrorshowService, public toastr: ToastsManager, vcr: ViewContainerRef, private fb: FormBuilder, private router: Router, private route: ActivatedRoute, public loginService: loginService) {
    this.errorMap = new MapService();
    this.toastr.setRootViewContainerRef(vcr);
    this.route.params.subscribe(params => { this.typePassword = params['type']; });
    this.logAmplitudeEvent('ADMIN_SIGNUP')
  }
  ngOnInit() {
    this.createTenant = {
      businessName: '',
      ABN: '',
      businessOwnerName: '',
      adminContact: '',
      clubName: '',
      clubAddress: '',
      clubContact: '',
      adminEmail: '',
      pword: '',
      Cpword: ''
    };

    this.verfification = {
      verificationCode: ''
    };

    this.createTenenetForm = this.fb.group({
      businessName: [null, Validators.compose([Validators.required])],
      ABN: [null, Validators.compose([Validators.required])],
      businessOwnerName: [null, Validators.compose([Validators.required])],
      adminContact: [null, Validators.compose([Validators.required])],
      clubName: [null, Validators.compose([Validators.required])],
      clubAddress: [null, Validators.compose([Validators.required])],
      clubContact: [null, Validators.compose([Validators.required])],
      adminEmail: [null, Validators.compose([Validators.required])],
      pword: [null, Validators.compose([Validators.required])], Cpword: [null, Validators.compose([Validators.required])]
    });

    this.verificationForm = this.fb.group({
      verricationCode: [null, Validators.compose([Validators.required])],
    })
  }

  //log amplitude event 
  logAmplitudeEvent(eventName): void {
    let amplitudeData = {
      eventName: eventName,
      eventProperties: {}
    }
    this.ErrorshowService.logAmplitudeEvent(amplitudeData);
  };


  createNewTenant() {
    if (this.validateLogout(0)) {
      this.showLoader = true
      // let progressSubsription = this.SettingService.subscribeForProgress().subscribe((progress) => {
      //   this.progressText = "Uploading logo image - " + progress + "%"
      // })
      this.SettingService.saveFilebasic(this.clubEvent).subscribe(
        data => {

          if (data.type === HttpEventType.UploadProgress) {
            const percentDone = Math.round(100 * data.loaded / data.total)
            this.progressText = "Uploading logo image - " + percentDone + "%"
          }
          else if (data instanceof HttpResponse) {
            if (data['statusCode'] == '200') {
              // progressSubsription.unsubscribe();
              this.progressText = "Signing up with My Cheer Tribe..."
              this.createTenant['clubLogoS3Id'] = data['fileKey'];
              delete this.createTenant.pword;
              delete this.createTenant.Cpword;
              this.loginService.createTenant(this.createTenant).subscribe(
                data => {
                  if (data['statusCode'] == '200' || data['statusCode'] == '201') {

                    localStorage.clear();
                    this.messagingService.getPermission()
                    data['statusMessage'] = "Thank you for signing your club up to My Cheer Tribe. Your account will be approved within 48 hours. Once it has been approved, you will receive an email to let you know your account is ready to go, so keep an eye out!"
                    this.ErrorshowService.showRespMesg(data);
                    this.isTenentCreated = true;
                    this.adminContact = this.createTenant.adminContact;
                    this.showLoader = false
                    this.progressText = ''
                    //this.router.navigate(['/home']);
                  }
                },
                err => {
                  this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                  this.showLoader = false
                  this.progressText = ''
                },
              );
            }
            else {
              this.showLoader = false
              this.progressText = ''
              this.ErrorshowService.showRespMesg(data);
            }
          }

        }, err => {
          this.showLoader = false
          this.progressText = ''
          this.ErrorshowService.showRespMesg(JSON.parse(err._body));
        }
      );


    }
  }

  skipOtp(): void {
    this.router.navigate(['/login']);
  }
  //verify mobile verification code
  verifyOtp(verificationCode): void {
    if (this.validateLogout(1)) {
      let reqObj = {
        "type": "mobileno",
        "email": this.createTenant.adminEmail,
        "verificationCode": verificationCode
      };

      this.loginService.verfifyOtp(reqObj).subscribe(data => {
        // data['statusMessage'] = "Thank you for signing your club up to my Cheer Tribe. Your account will be approved within 48 hours. Once it has been approved, you will receive an email to let you know your account is ready to go, so keep an eye out!"
        this.ErrorshowService.showRespMesg(data);
        this.router.navigate(['/login']);
      }, err => {
        this.ErrorshowService.showRespMesg(JSON.parse(err._body));
      })
    }
  }
  //resend or send OTP
  sendOtp(): void {
    this.sendOtpProcessing = true;
    let reqObj = {
      "type": "mobileno",
      "email": this.createTenant.adminEmail
    };

    this.loginService.resendVerification(reqObj).subscribe(data => {
      this.ErrorshowService.showRespMesg(data);
    }, err => {
      this.ErrorshowService.showRespMesg(JSON.parse(err._body));
    })
    setTimeout(() => {
      this.sendOtpProcessing = false;
    }, 5000);
  }

  validateLogout(validateCode: number) {
    var strongRegex = new RegExp("^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{7,})");

    if (validateCode == 0) {
      this.errorMap = new MapService();
    }
    if (validateCode == 0) {
      if (this.createTenant.businessName == undefined
        || this.createTenant.businessName == null
        || this.createTenant.businessName == "") {
        this.errorMap.put("businessName", 'Business Name is Required');
      } else {
        this.errorMap.remove("businessName");
      }
    }
    if (validateCode == 0) {
      if (this.createTenant.adminEmail == undefined
        || this.createTenant.adminEmail == null
        || this.createTenant.adminEmail == "") {
        this.errorMap.put("adminEmail", 'Admin Email is Required');
      } else {
        var regexp = new RegExp(REGEX.email);
        if (!regexp.test(this.createTenant.adminEmail)) {
          this.errorMap.put("adminEmail", MESSAGES.msg["ERR2"]);
        } else {
          this.errorMap.remove("adminEmail");
        }
      }
    }
    if (validateCode == 0) {
      let contactRegex = /^\({0,1}((0|\+61)(2|4|3|7|8)){0,1}\){0,1}(\ |-){0,1}[0-9]{2}(\ |-){0,1}[0-9]{2}(\ |-){0,1}[0-9]{1}(\ |-){0,1}[0-9]{3}$/;
      if (this.createTenant.clubContact == undefined
        || this.createTenant.clubContact == null
        || this.createTenant.clubContact == "") {
        this.errorMap.put("clubContact", 'Club Contact is Required');
      } else if (!contactRegex.test(this.createTenant.clubContact)) {
        this.errorMap.put("clubContact", 'Please enter valid contact number');
      } else {
        this.errorMap.remove("clubContact");
      }
    }
    if (validateCode == 0) {
      if (this.createTenant.clubAddress == undefined
        || this.createTenant.clubAddress == null
        || this.createTenant.clubAddress == "") {
        this.errorMap.put("clubAddress", 'Club Address is Required');
      } else {
        this.errorMap.remove("clubAddress");
      }
    }
    if (validateCode == 0) {
      if (this.clubLogo == undefined
        || this.clubLogo == null
        || this.clubLogo == "") {
        this.errorMap.put("clubLogo", 'Logo  is Required');
      } else {
        this.errorMap.remove("clubLogo");
      }
    }
    if (validateCode == 0) {
      if (this.createTenant.clubName == undefined
        || this.createTenant.clubName == null
        || this.createTenant.clubName == "") {
        this.errorMap.put("clubName", 'Club Name is Required');
      } else {
        this.errorMap.remove("clubName");
      }
    }
    if (validateCode == 0) {
      let contactRegex = /^\({0,1}((0|\+61)(4)){0,1}\){0,1}(\ |-){0,1}[0-9]{2}(\ |-){0,1}[0-9]{2}(\ |-){0,1}[0-9]{1}(\ |-){0,1}[0-9]{3}$/;
      if (this.createTenant.adminContact == undefined
        || this.createTenant.adminContact == null
        || this.createTenant.adminContact == "") {
        this.errorMap.put("adminContact", 'Admin Contact is Required');
      } else if (!contactRegex.test(this.createTenant.adminContact)) {
        this.errorMap.put("adminContact", 'Mobile number format should be +614 **** ****');
      } else {
        this.errorMap.remove("adminContact");
      }
    }
    if (validateCode == 0) {
      if (this.createTenant.businessOwnerName == undefined
        || this.createTenant.businessOwnerName == null
        || this.createTenant.businessOwnerName == "") {
        this.errorMap.put("businessOwnerName", 'Business Owner Name is Required');
      } else {
        this.errorMap.remove("businessOwnerName");
      }
    }
    if (validateCode == 0) {
      if (this.createTenant.ABN == undefined
        || this.createTenant.ABN == null
        || this.createTenant.ABN == "") {
        this.errorMap.put("ABN", 'ABN is Required');
      } else {
        this.errorMap.remove("ABN");
      }
    }
    if (validateCode == 0) {
      if (!this.agreementAccepted) {
        this.errorMap.put("agreement", 'Please accept the Terms & Conditions and Privacy Policy');
      } else {
        this.errorMap.remove("ABN");
      }
    }
    // if (validateCode == 0 || validateCode == 1) {
    //   if (this.createTenant.pword == undefined
    //     || this.createTenant.pword == null
    //     || this.createTenant.pword == "") {
    //     this.errorMap.put("pwd", MESSAGES.msg["NEW_PWD"]);
    //   } else {
    //     var regexp = new RegExp(REGEX.password);
    //     if (!regexp.test(this.createTenant.pword)) {
    //       this.errorMap.put("pwd", MESSAGES.msg["InvalidPwd"]);
    //     } else {
    //       this.errorMap.remove("pwd");
    //     }
    //   }
    // }

    // if (validateCode == 0 || validateCode == 2) {
    //   if (this.createTenant.Cpword == undefined
    //     || this.createTenant.Cpword == null
    //     || this.createTenant.Cpword == "") {
    //     this.errorMap.put("rpwd", MESSAGES.msg["CONFIRM_PWD"]);
    //   } else if (this.createTenant.pword != this.createTenant.Cpword) {
    //     this.errorMap.put("rpwd", MESSAGES.msg["MISMATCH_PWD"]);
    //   } else {
    //     var regexp = new RegExp(REGEX.password);
    //     if (!regexp.test(this.createTenant.Cpword)) {
    //       this.errorMap.put("rpwd", MESSAGES.msg["InvalidPwd"]);
    //     } else {
    //       this.errorMap.remove("rpwd");
    //     }
    //   }
    // }

    if (validateCode == 1) {
      if (this.verfification.verificationCode == undefined
        || this.verfification.verificationCode == null
        || this.verfification.verificationCode == "") {
        this.errorMap.put("verificationCode", 'Verification code is Required');
      } else {
        this.errorMap.remove("verificationCode");
      }
    }

    if (this.errorMap.isEmpty()) {
      return true;
    } else {
      return false;
    }
  }
  changeListner(event) {
    // alert('func');
    if (typeof this.fileType_logo != 'undefined' && this.fileType_logo.length > 0) {
      var ext = this.getExtension(event.target.files[0].name);
      // alert(ext);
      var fileType = event.target.files[0].type;
      var fileSize = event.target.files[0].size / 1048576;
      if (this.fileType_logo.indexOf(ext.toLowerCase()) != -1) {
        // alert('ins')
        var reader = new FileReader();
        reader.onload = (e: FileReaderEvent) => {
          this.clubLogo = e.target.result;
        };
        reader.readAsDataURL(event.target.files[0]);
        this.clubEvent = event.target.files[0];
      }
    }
  }

  getExtension(filename) {
    var parts = filename.split('.');
    return parts[parts.length - 1];
  }

  clickLink(event) {
    event.stopPropagation()
  }
}
