import { Component, OnInit, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, FormControl, ReactiveFormsModule } from '@angular/forms';
import { MapService } from '../services/errMapServices/errMapService';
import { loginService } from '../services/login.service';
import { MESSAGES } from "../services/messages/messages.services";
import { REGEX } from "../services/regx.service";
import { ToastsManager } from 'ng2-toastr/ng2-toastr';
import { ErrorshowService } from '../services/error_show.service';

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

  constructor(public ErrorshowService: ErrorshowService, public toastr: ToastsManager, vcr: ViewContainerRef, private fb: FormBuilder, private router: Router, public loginService: loginService) {
    this.errorMap = new MapService();
    this.toastr.setRootViewContainerRef(vcr);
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
  changePwordFn() {
    if (this.validateLogin(0)) {
    }
  }
  validateLogin(validateCode: number) {
    if (validateCode == 0) {
      this.errorMap = new MapService();
    }
    if (validateCode == 0 || validateCode == 1) {
      if (this.changePassword.newPword == undefined
        || this.changePassword.newPword == null
        || this.changePassword.newPword == "") {
        this.errorMap.put("newPword", MESSAGES.msg["NEW_PWD"]);
      } else {
        this.errorMap.remove('newPword');
      }
    }
    if (validateCode == 0 || validateCode == 2) {
      if (this.changePassword.confirmPword == undefined
        || this.changePassword.confirmPword == null
        || this.changePassword.confirmPword == "") {
        this.errorMap.remove("notmatchpwd");
        this.errorMap.put("confirmpwd", MESSAGES.msg["CONFIRM_PWD"]);
      } else {
        this.errorMap.remove("confirmpwd");
      }
    }
    if (validateCode == 0 || validateCode == 2) {
      if (this.changePassword.confirmPword !== undefined
        || this.changePassword.confirmPword !== null
        || this.changePassword.confirmPword !== "") {
        if (this.changePassword.newPword !== this.changePassword.confirmPword) {
          this.errorMap.remove("confirmpwd");
          this.errorMap.put("notmatchpwd", MESSAGES.msg["MISMATCH_PWD"]);
        } else {
          this.errorMap.remove("notmatchpwd");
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
