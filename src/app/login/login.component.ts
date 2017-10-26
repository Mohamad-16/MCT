import {Component} from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, FormControl, ReactiveFormsModule } from '@angular/forms';
import {MapService} from '../services/errMapServices/errMapService';
import {MESSAGES} from "../services/messages/messages.services";
import {REGEX} from "../services/regx.service";



@Component({
    selector : 'app-login',
    templateUrl : './login.component.html',
    styleUrls : ['./login.component.scss']
})

export class LoginComponent {
    login : any;
    forgot : any;
    showLogin : boolean = true;
    errorMap : any;
    pass_resetDone : boolean = false;
    public form: FormGroup;
    rememberLogin = false ;
    list :any = {
        status : false
    }

    constructor( private fb: FormBuilder, private router: Router){
        this.errorMap = new MapService();
    }

    ngOnInit(){
        this.login = {
            emailId : '',
            pwd : '',
            rememberLogin : false
        };

        this.forgot = {
            emailId : ''
        }

        this.form = this.fb.group ( {
            uname: [null , Validators.compose ( [ Validators.required ] )] , password: [null , Validators.compose ( [ Validators.required ] )]
        } );

        this.rememberLoginFunc();

        /* this.form = this.fb.group ( {
             uname: [null , Validators.compose ( [ Validators.required ] )] , password: [null , Validators.compose ( [ Validators.required ] )]
         } );*/
    }

    rememberLoginFunc(){
        console.log('rememberLoginFunc');
        var userObj = JSON.parse(localStorage.getItem('myprofile'));
        console.log('userObj' , userObj);
        if(userObj && userObj.rememberLogin == 'yes'){
            this.login = {
                emailId : 'test@gmail.com',
                pwd : '1234',
                rememberLogin : true
            };
            this.loginFn();
        }
    }

    loginFn(){
        if(this.validateLogin(0)){
            console.log('login succrss');
            this.errorMap = new MapService();
            if(this.login.emailId == 'test@gmail.com' && this.login.pwd == '1234'){
                localStorage.setItem('mct_auth', 'as584ndfrfm7esqxie013');
                localStorage.setItem('mct_userName', 'test');
                let userprofile = {
                    name : "Kirsten",
                    lname : "Hudson",
                    mediakey : "../../assets/cheerTribeImages/progImg3.png",
                    rememberLogin : this.login.rememberLogin ? "yes" : "no"
                };

                localStorage.setItem('myprofile', JSON.stringify(userprofile));
                this.router.navigate(['/home']);
            }
            else {
                this.errorMap.put("invalidCred",'Invalid credentials');
            }

        }
    }

    forgotFn(){
        console.log('pppp' , this.validateForgot(0));
        if(this.validateForgot(0)){
            console.log('forgotFn succrss');
            this.pass_resetDone = true;
        }
    }



    validateLogin(validateCode:number) {
        if (validateCode == 0){
            this.errorMap = new MapService();
        }
        if (validateCode == 0 || validateCode == 1) {
            if (this.login.emailId == undefined
                || this.login.emailId == null
                || this.login.emailId == "") {
                this.errorMap.put("emailId",MESSAGES.msg["ERR1"]);
            } else{
                var regexp = new RegExp(REGEX.email);
                if (!regexp.test(this.login.emailId)) {
                    this.errorMap.put("emailId",MESSAGES.msg["ERR2"]);
                }else{
                    this.errorMap.remove("emailId");
                }
            }
        }
        if (validateCode == 0 || validateCode == 2) {
            if (this.login.pwd == undefined
                || this.login.pwd == null
                || this.login.pwd == "") {
                this.errorMap.put("pwd",MESSAGES.msg["ERR3"]);
            }else{
                this.errorMap.remove("pwd");
            }
        }

        if(this.errorMap.isEmpty()){
            return true;
        }else{
            return false;
        }
    }
    validateForgot(validateCode:number) {
        if (validateCode == 0){
            this.errorMap = new MapService();
        }
        if (validateCode == 0 || validateCode == 1) {
            if (this.forgot.emailId == undefined
                || this.forgot.emailId == null
                || this.forgot.emailId == "") {
                this.errorMap.put("forgotEmail",MESSAGES.msg["ERR1"]);
            } else{
                var regexp = new RegExp(REGEX.email);
                if (!regexp.test(this.forgot.emailId)) {
                    this.errorMap.put("forgotEmail",MESSAGES.msg["ERR2"]);
                }else{
                    this.errorMap.remove("forgotEmail");
                }
            }
        }

        if(this.errorMap.isEmpty()){
            return true;
        }else{
            return false;
        }
    }

    toggleLoginForgot(){
        this.errorMap = new MapService();
        this.showLogin = !this.showLogin;
    }

    donePassReset(){
        this.showLogin=true;
        this.pass_resetDone=false;
    }
}

