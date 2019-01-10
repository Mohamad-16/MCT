import { NgModule , Component , ViewChild , Output , ElementRef } from '@angular/core';
import { Router } from '@angular/router';

@Component({
    selector : 'topNavComponent',
    templateUrl : 'topNav.html'
})

export class TopNav {
    constructor( private router: Router){
    }

    signOut(){
        localStorage.clear();
        this.router.navigate(['']);
    }
    redictTo(){
        this.router.navigate(['/createTenant']);
    }
}

