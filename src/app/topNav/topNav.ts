import { NgModule , Component , ViewChild , Output , ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { MessagingService } from 'app/services/message.service';

@Component({
    selector : 'topNavComponent',
    templateUrl : 'topNav.html'
})

export class TopNav {
    constructor( private messagingService : MessagingService,private router: Router){
    }

    signOut(){
        localStorage.clear();
        this.messagingService.getPermission()
        this.router.navigate(['']);
    }
    redictTo(){
        this.router.navigate(['/createTenant']);
    }
}

