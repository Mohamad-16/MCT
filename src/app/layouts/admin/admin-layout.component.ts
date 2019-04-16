import { Component, OnInit, OnDestroy, ViewChild, HostListener,TemplateRef } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { MenuItems } from '../../shared/menu-items/menu-items';
import { Subscription } from 'rxjs/Subscription';
import { BsModalService } from 'ngx-bootstrap';
import { BsModalRef } from 'ngx-bootstrap/modal/bs-modal-ref.service';
import { Location} from '@angular/common';
import * as $ from "jquery";
import { FileReaderEvent } from "../../interface/fileReader.interface";

import { TranslateService } from 'ng2-translate/ng2-translate';
import * as Ps from 'perfect-scrollbar';
import { LocationService } from "../../services/locationService";
import { SettingService } from '../../services/settingService';
import { LocationRefreshService } from "../../services/locationRefreshService";
import { ChatRefreshService } from "../../services/chatRefreshService";
import { environment } from '../../../environments/environment';
import { TeamService } from '../../services/team.service';

@Component({
  selector: 'app-layout',
  templateUrl: './admin-layout.component.html',
    styleUrls:["./admin-layout.component.scss"]
})
export class AdminLayoutComponent implements OnInit, OnDestroy {
    rootUrl: string = environment.apiHost;

  private _router: Subscription;
  locationId = 'All Club';
  editProfilePhoto=false;
  profileUrl='';
  modalRef: BsModalRef;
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
  chatList : any;
  chatPersonValue: any;
  chatBoolean:boolean = false;
  @ViewChild('sidemenu') sidemenu;
  tabMode:string = 'chat';
  notificationList: any = [];
  loginUser :any;
  clubName:any;
  profileImage:any;
  filterQuery = {
    "searchKey": "",
    "sort": [
        ""
    ],
    "pagination": {
        "page": 0,
        "limit": 0
    }
};

  constructor(private TeamService:TeamService,private modalService: BsModalService,private router: Router, public menuItems: MenuItems, public location: Location, public translate: TranslateService,
              public locationService : LocationService, public locationRefreshService: LocationRefreshService, public chatRefreshService: ChatRefreshService, private SettingService: SettingService) {
                this.loginUser = JSON.parse(localStorage.getItem('profile'));
                this.clubName = localStorage.getItem('clubName');
    this.getTeamList();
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
      this.SettingService.getClubInformation().subscribe(
          data=>{
              console.log('datatta',data.result.imageId);
            this.profileImage = data.result.imageId;
            localStorage.setItem('clubImage', this.profileImage);
          },err=>{

          }
      )
  }
  navigateComponent(type) {
      if(type == 'password') {
        this.router.navigate(['./changePassword/', { type: 'changePassword' }]);

      } else {
        this.router.navigate(['./createTenant']);

      }

  }
  getImageUrl(id) {
    return this.rootUrl + 'file/' + id + '?authorization=' + localStorage.getItem('authorization') + '&docType=USER';
}
  openModal(template: TemplateRef<any>) {
    this.modalRef = this.modalService.show(template);
  }
  getTeamList() {
    this.TeamService.getTeamList(this.filterQuery).subscribe(
        data => {
            this.chatList = data.result.data;
            this.chatList.forEach(element => {
                    element['Fletter'] = element['name'].charAt(0);
            });
        },
        err => {
            
        }
    )
    this.SettingService.getLocationList().subscribe(
        data => {
            console.log('data result',data.result)
            this.locations = data.result;
            console.log('locationsh',this.locations);
        },
        err =>{

        }
    )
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

    /*this.locations = [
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
    ]*/
  
      this.notificationList = [
          {
              "notification": "Dizzle Michle applied an abscence request on 14 JAN 2018",
              "createdDate": "07 DEC 2017"
          },
          {
              "notification": "Kathrina Paul injury report has been added",
              "createdDate": "04 DEC 2017"
          },
          {
              "notification": "Charlotte Mathew applied an absence request",
              "createdDate": "03 DEC 2017"
          },
          {
              "notification": "New Event - Spirit Festival - Connecticut’s 2-Day cheer & dance Nationals",
              "createdDate": "29 NOV 2017"
          },
          {
              "notification": "Hi there, we have an mega event at Malaysia. Hope we can make it. Check the below link...",
              "createdDate": "28 NOV 2017"
          },
          {
              "notification": "Who is the best coach of 2017?.. To Respond to the Poll. Click here...",
              "createdDate": "27 NOV 2017"
          },
          {
              "notification": "Beat It music has been uploaded",
              "createdDate": "24 NOV 2017"
          },
          {
              "notification":  "Outlaw's Edge terms and condition document has beed uploaded.",
              "createdDate": "27 NOV 2017"
          },
          {
              "notification": "Link Shared - Outlaws All Stars (Australia) - Kelly Girls [2016 International Open All Girl 5 Finals]",
              "createdDate": "27 NOV 2017"
          }
      ]

      this.getLocationList()
  }
chatPerson(chat){
   // console.log(chat);
    this.chatPersonValue = chat;
    this.chatBoolean = true;
    this.chatRefreshService.sendMessage(chat);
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
  upload_Profile(event: any, res) {
    console.log('res', res);
    var reader = new FileReader();
    reader.onload = (e: FileReaderEvent) => {
        this.editProfilePhoto = true;
        this.profileUrl = e.target.result;
    };
    reader.readAsDataURL(event.target.files[0]);
    // this.coverImage = event.target.files[0];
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

  getLocationList(): void {
    this.SettingService.getLocationList().subscribe(data => {
        this.locations = data.result;
    }, err => {
        //handle error
    })
  }

  changeLocation(changedLocactionName: any){
    //location.reload();
      this.locationRefreshService.sendMessage({text:"Refresh"});
    this.locationName = changedLocactionName;
    this.locationId = this.locationName;
    localStorage.setItem('locationName',this.locationName);
    this.router.navigateByUrl('/home');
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

  }

    openNotifi(el){
      console.log("el",el);
      if(el._opened==true){
          if(this.tabMode == 'chat'){
              el.close();

              setTimeout(()=>{
                  this.tabMode = 'notifi';
                  el.open();
              },500);
          }
      }else{
          this.tabMode = 'notifi';
          el.open();
      }
    }

    openChat(el){
        if(el._opened==true){
            if(this.tabMode == 'notifi'){
                el.close();

                setTimeout(()=>{
                    this.tabMode = 'chat';
                    el.open();
                },500);
            }
        }else{
            this.tabMode = 'chat';
            el.open();
        }
    }
}
