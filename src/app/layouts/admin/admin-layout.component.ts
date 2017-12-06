import { Component, OnInit, OnDestroy, ViewChild, HostListener } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { MenuItems } from '../../shared/menu-items/menu-items';
import { Subscription } from 'rxjs/Subscription';
import { Location} from '@angular/common';
import * as $ from "jquery";

import { TranslateService } from 'ng2-translate/ng2-translate';
import * as Ps from 'perfect-scrollbar';
import { LocationService } from "../../services/locationService";
import { LocationRefreshService } from "../../services/locationRefreshService";

@Component({
  selector: 'app-layout',
  templateUrl: './admin-layout.component.html'
})
export class AdminLayoutComponent implements OnInit, OnDestroy {

  private _router: Subscription;

  today: number = Date.now();
  url: string;
  showSettings = false;
  dark: boolean;
  boxed: boolean;
  collapseSidebar: boolean;
  compactSidebar: boolean;
  currentLang = 'en';
  root = 'ltr';
  sideMenuItems: any;
  tempMenuArr:any;
  locations: any = [];
  locationName: string = "All Club";
  subscription: Subscription;
  @ViewChild('sidemenu') sidemenu;

  constructor(private router: Router, public menuItems: MenuItems, public location: Location, public translate: TranslateService, public locationService : LocationService, public locationRefreshService: LocationRefreshService) {

    const browserLang: string = translate.getBrowserLang();
       this.tempMenuArr = [];
       this.tempMenuArr = this.menuItems.getAll();
      translate.use(browserLang.match(/en|fr/) ? browserLang : 'en');
      router.events.subscribe((val) => {
          //this.tempMenuArr = [];
          //this.tempMenuArr = this.menuItems.getAll();
          //console.log(val);

      });
      if(!localStorage.getItem('locationName')) {
          localStorage.setItem('locationName', this.locationName);
      }
      this.subscription = this.locationService.getResult().subscribe(message=>{
          this.locationsModification(message)
      })
  }

  ngOnInit(): void {
    if(localStorage.getItem('locationName')){
      this.locationName = localStorage.getItem('locationName');
    }
    console.log(this.locationName);
    const elemSidebar = <HTMLElement>document.querySelector('.app-inner > .sidebar-panel');
    const elemContent = <HTMLElement>document.querySelector('.app-inner > .mat-sidenav-content');

    if (window.matchMedia(`(min-width: 960px)`).matches && !this.isMac() && !this.compactSidebar) {
      Ps.initialize(elemSidebar, { wheelSpeed: 2, suppressScrollX: true });
      Ps.initialize(elemContent, { wheelSpeed: 2, suppressScrollX: true });
    }

    this._router = this.router.events.filter(event => event instanceof NavigationEnd).subscribe((event: NavigationEnd) => {
      this.url = event.url;
        // if(this.url == 'newTeam'){
        //     this.tempMenuArr[0].activeClass = false;
        //     this.tempMenuArr[1].activeClass = false;
        //     this.tempMenuArr[2].activeClass = false;
        //     this.tempMenuArr[3].activeClass = false;
        //     this.tempMenuArr[4].activeClass = true;
        //     this.tempMenuArr[5].activeClass = false;
        // }else{
        // console.log(this.url);
        // for(let i = 0; i < this.tempMenuArr.length; i++) {
        //     if(this.url == this.tempMenuArr[i].state){
        //         this.tempMenuArr[i].activeClass = true;
        //     }else{
        //         this.tempMenuArr[i].activeClass = false;
        //     }
        // }
        //  }

      if (this.isOver()) {
        this.sidemenu.close();
      }

      if (window.matchMedia(`(min-width: 960px)`).matches && !this.isMac() && !this.compactSidebar) {
        Ps.update(elemContent);
      }
    });
    this.locations = [
        {
            "id" : "L001",
            "name" : "Mornington Club",
            "cDate" : "12 Jan 2017"
        },
        {
            "id" : "L002",
            "name" : "Bayswater Club",
            "cDate" : "23 Feb 2017"
        }
    ]
  }

  @HostListener('click', ['$event'])
  onClick(e: any) {
    const elemSidebar = <HTMLElement>document.querySelector('.app-inner > .sidebar-panel');
    setTimeout(() => {
      if (window.matchMedia(`(min-width: 960px)`).matches && !this.isMac() && !this.compactSidebar) {
        Ps.update(elemSidebar);
      }
    }, 350);
  }

  ngOnDestroy() {
    this._router.unsubscribe();
    this.subscription.unsubscribe();
  }

  isOver(): boolean {
  /*  if (this.url === '/apps/messages' || this.url === '/apps/calendar' || this.url === '/apps/media' || this.url === '/maps/leaflet') {
      return true;
    } else {
      return window.matchMedia(`(max-width: 960px)`).matches;
    }*/
  return true;
  }

  isMac(): boolean {
    let bool = false;
    if (navigator.platform.toUpperCase().indexOf('MAC') >= 0 || navigator.platform.toUpperCase().indexOf('IPAD') >= 0) {
      bool = true;
    }
    return bool;
  }

  menuMouseOver(): void {
    if (window.matchMedia(`(min-width: 960px)`).matches && this.collapseSidebar) {
      this.sidemenu.mode = 'over';
    }
  }

  menuMouseOut(): void {
    if (window.matchMedia(`(min-width: 960px)`).matches && this.collapseSidebar) {
      this.sidemenu.mode = 'side';
    }
  }

  signOut(){
    localStorage.clear();
    this.router.navigate(['']);
  }
  changeLocation(changedLocactionName: any){
    //location.reload();
      this.locationRefreshService.sendMessage({text:"Refresh"});
    this.locationName = changedLocactionName;
    localStorage.setItem('locationName',this.locationName);
  }
  locationsModification(message): void {
      if(message.action == "Save"){
          this.locations.push(message);
      }else if(message.action == "Edit"){
        for(var i = 0; i< this.locations.length; i++){
          if(message.id == this.locations[i].id){
              this.locations[i].name =  message.name;
              break;
          }
        }
      }else if(message.action == "Delete"){
        for(var j=0; j<this.locations.length; j++){
            if(message[0].id == this.locations[j].id){
                console.log(this.locations[j], message);
                this.locations.splice(j,1);
            }
        }
      }else if(message.action == "DeleteAll"){
          console.log(message);
      }
  }
    deactiveClass(name: string) {
      //console.log(this.url);
      //console.log(this.menuItems.getAll());
      // for(let i = 0; i < this.menuItems.getAll().length; i++ ) {
      //     if(this.url.slice(1,0) == this.menuItems.getAll()[i].state) {
      //         //this.menuItems.getAll()[i].addClass = true ;
      //     }
      // }
      //console.log(this.url);
   //   console.log(name);
   //    if (name == "Dashboard") {
   //        $('md-list-item:nth-child(1)').addClass('open');
   //        $('md-list-item:nth-child(2)').removeClass('open');
   //        $('md-list-item:nth-child(3)').removeClass('open');
   //        $('md-list-item:nth-child(4)').removeClass('open');
   //        $('md-list-item:nth-child(5)').removeClass('open');
   //        $('md-list-item:nth-child(6)').removeClass('open');
   //    }
      // else if (name == "Calendar") {
      //     $('md-list-item:nth-child(1)').removeClass('open');
      //     $('md-list-item:nth-child(2)').addClass('open');
      //     $('md-list-item:nth-child(3)').removeClass('open');
      //     $('md-list-item:nth-child(4)').removeClass('open');
      //     $('md-list-item:nth-child(5)').removeClass('open');
      //     $('md-list-item:nth-child(6)').removeClass('open');
      // }
      // else if (name == 'Athlete') {
      //     $('md-list-item:nth-child(1)').removeClass('open');
      //     $('md-list-item:nth-child(2)').removeClass('open');
      //     $('md-list-item:nth-child(3)').addClass('open');
      //     $('md-list-item:nth-child(4)').removeClass('open');
      //     $('md-list-item:nth-child(5)').removeClass('open');
      //     $('md-list-item:nth-child(6)').removeClass('open');
      // }
      // else if (name == 'Staff') {
      //     $('md-list-item:nth-child(1)').removeClass('open');
      //     $('md-list-item:nth-child(2)').removeClass('open');
      //     $('md-list-item:nth-child(3)').removeClass('open');
      //     $('md-list-item:nth-child(4)').addClass('open');
      //     $('md-list-item:nth-child(5)').removeClass('open');
      //     $('md-list-item:nth-child(6)').removeClass('open');
      // }
      // else if (name == 'Teams'){
      //     $('md-list-item:nth-child(1)').removeClass('open');
      //     $('md-list-item:nth-child(2)').removeClass('open');
      //     $('md-list-item:nth-child(3)').removeClass('open');
      //     $('md-list-item:nth-child(4)').removeClass('open');
      //     $('md-list-item:nth-child(5)').addClass('open');
      //     $('md-list-item:nth-child(6)').removeClass('open');
      // }
      // else if(name == 'Settings'){
      //     $('md-list-item:nth-child(1)').removeClass('open');
      //     $('md-list-item:nth-child(2)').removeClass('open');
      //     $('md-list-item:nth-child(3)').removeClass('open');
      //     $('md-list-item:nth-child(4)').removeClass('open');
      //     $('md-list-item:nth-child(5)').removeClass('open');
      //     $('md-list-item:nth-child(6)').addClass('open');
      // }
  }
}
