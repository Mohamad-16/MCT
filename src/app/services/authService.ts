import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRoute } from '@angular/router';
import { MatSnackBar } from '@angular/material';
import { MESSAGES } from "../services/messages/messages.services";
import { ToastsManager } from 'ng2-toastr/ng2-toastr';
import { MessagingService } from './message.service';

@Injectable()

export class AuthServiceCheck {


    constructor(private messagingService: MessagingService, public toastr: ToastsManager, private route: ActivatedRoute, private router: Router, public snackBar: MatSnackBar) {

    }

    canActivate() {
        let auth = localStorage.getItem('authorization');
        if (!auth) {
            this.toastr.error(MESSAGES.msg["authFailed"], '');
            setTimeout(() => {
                localStorage.clear();
                this.messagingService.getPermission()
                this.router.navigate(['/login']);
            }, 2000)
        }
        else {
            return true;
        }

    }
}