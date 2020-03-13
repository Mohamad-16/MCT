import { Component, OnInit, ViewContainerRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators, FormControl, ReactiveFormsModule } from '@angular/forms';
import { MapService } from '../services/errMapServices/errMapService';
import { loginService } from '../services/login.service';
import { MESSAGES } from "../services/messages/messages.services";
import { REGEX } from "../services/regx.service";
import { ToastsManager } from 'ng2-toastr';
import { ErrorshowService } from '../services/error_show.service';
import { MessagingService } from 'app/services/message.service';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss']
})
export class ChangePasswordComponent implements OnInit {
  changePassword: any;
  public form: FormGroup;
  errorMap: any;
  showLoader = false;
  typePassword = '';
  constructor(private messagingService : MessagingService, public ErrorshowService: ErrorshowService, public toastr: ToastsManager, vcr: ViewContainerRef, private fb: FormBuilder, private router: Router, private route: ActivatedRoute, public loginService: loginService) {
    this.errorMap = new MapService();
    this.toastr.setRootViewContainerRef(vcr);
    this.route.params.subscribe(params => { this.typePassword = params['type']; });
    this.logAmplitudeEvent('ADMIN_CHANGE_PASSWORD')
  }

  ngOnInit() {
    this.changePassword = {
      newPword: '',
      confirmPword: '',
    };

    this.form = this.fb.group({
      newPword: [null, Validators.compose([Validators.required])], confirmPword: [null, Validators.compose([Validators.required])]
    });
  }

  //log amplitude event 
  logAmplitudeEvent(eventName): void {
    let amplitudeData = {
      eventName: eventName,
      eventProperties: {}
    }
    this.ErrorshowService.logAmplitudeEvent(amplitudeData);
  };
  changePwordFn() {
    if (this.validateLogout(0)) {
      let obj = {
        "password": this.changePassword.newPword
      }
      this.loginService.changePasswod(obj).subscribe(
        data => {
          if (data.statusCode == '200') {
            if (this.typePassword && this.typePassword == 'changePassword') {
              this.ErrorshowService.showRespMesg(data);
              this.router.navigate(['/home']);
            } else {
              localStorage.clear();
              this.messagingService.getPermission()
              this.ErrorshowService.showRespMesg(data);
              this.router.navigate(['/login']);
            }

          }
        },
        err => {
          this.logAmplitudeEvent('Failed Changing password')
          this.ErrorshowService.showRespMesg({statusCode:500,message:'Failed Changing Password'})//(JSON.parse(err._body));
        },
      );
    }
  }
  validateLogout(validateCode: number) {
    var strongRegex = new RegExp("^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{7,})");

    if (validateCode == 0) {
      this.errorMap = new MapService();
    }
    if (validateCode == 0 || validateCode == 1) {
      if (this.changePassword.newPword == undefined
        || this.changePassword.newPword == null
        || this.changePassword.newPword == "") {
        this.errorMap.put("pwd", MESSAGES.msg["NEW_PWD"]);
      } else {
        var regexp = new RegExp(REGEX.password);
        if (!regexp.test(this.changePassword.newPword)) {
          this.errorMap.put("pwd", MESSAGES.msg["InvalidPwd"]);
        } else {
          this.errorMap.remove("pwd");
        }
      }
    }

    if (validateCode == 0 || validateCode == 2) {
      if (this.changePassword.confirmPword == undefined
        || this.changePassword.confirmPword == null
        || this.changePassword.confirmPword == "") {
        this.errorMap.put("rpwd", MESSAGES.msg["CONFIRM_PWD"]);
      } else if (this.changePassword.newPword != this.changePassword.confirmPword) {
        this.errorMap.put("rpwd", MESSAGES.msg["MISMATCH_PWD"]);
      } else {
        var regexp = new RegExp(REGEX.password);
        if (!regexp.test(this.changePassword.confirmPword)) {
          this.errorMap.put("rpwd", MESSAGES.msg["InvalidPwd"]);
          this.ErrorshowService.showRespMesg({ statusCode: 400, statusMessage: "Please enter a password with at least 6 characters, 1 number, 1 uppercase, 1 lowercase and 1 special character" })
        } else {
          this.errorMap.remove("rpwd");
        }
      }
    }

    if (this.errorMap.isEmpty()) {
      return true;
    } else {
      return false;
    }
  }
}
