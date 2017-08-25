import {Injectable} from '@angular/core';
import { CanActivate , Router , ActivatedRoute} from '@angular/router';
import {MdSnackBar} from '@angular/material';
import {MESSAGES} from "../services/messages/messages.services";

@Injectable()

export class AuthServiceCheck {


    constructor(private route: ActivatedRoute , private router: Router , public snackBar: MdSnackBar){

    }

    canActivate() {
       let auth = localStorage.getItem('mct_auth');
       if(!auth){
           this.snackBar.open(MESSAGES.msg["authFailed"],'', {
               duration: 3000
           });
           setTimeout(()=>{
               localStorage.clear();
               this.router.navigate(['']);
           }, 2000)
       }
       else {
           return true;
       }

    }
}