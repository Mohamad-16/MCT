import {Injectable, ViewContainerRef} from '@angular/core';
import {Http} from '@angular/http';
import { ToastsManager } from 'ng2-toastr/ng2-toastr';
import { Router } from '@angular/router';
import { loginService } from '../services/login.service';

@Injectable()
export class ErrorshowService {
    state: any;
    showerror:any;
    constructor( private router : Router,public http: Http,public toastr: ToastsManager, public loginService: loginService) {

    }

    Showerror(errorObj) {
        console.log('error mesage here',errorObj);
        if (errorObj.statusCode == '400') {
            this.toastr.error(errorObj.error.message, '');
        } else if (errorObj.statusCode == '401') {
            this.toastr.error(errorObj.error.message, '');
            this.router.navigate((['login']));
            // this.loginService.logoutService().subscribe({
            //         // data => { localStorage.clear(); setTimeout(()=>{this.state.go('appHome.home');},500);},
            //         // err => {
            //         //     localStorage.clear();
            //         //     setTimeout(()=>{
            //         //         this.state.go('appHome.home');
            //         //     },500);

            //         //     //this.showerror=JSON.parse(err._body);
            //         //     //this.Showerror(this.showerror.statusCode);
            //     }
            //);

        } else if (errorObj.statusCode == '400') {
            this.toastr.error(errorObj.error.message, '');
            this.router.navigate((['login']));
            // this.loginService.logoutService().subscribe(
            //         data => { localStorage.clear(); setTimeout(()=>{ this.state.go('appHome.home');},500);},
            //         err => {
            //             localStorage.clear();
            //         //this.showerror=JSON.parse(err._body);
            //             setTimeout(()=>{
            //                 this.state.go('appHome.home');
            //             },500);
            //         //this.Showerror(this.showerror.statusCode);
            //     }
            // );
        } else {
            // localStorage.clear();
            this.toastr.error(errorObj.error.message, '');
        }


    }

}