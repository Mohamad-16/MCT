import { Component, OnInit, OnDestroy, ViewChild, HostListener, TemplateRef } from '@angular/core';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { MenuItems } from '../../shared/menu-items/menu-items';
import { Subscription } from 'rxjs/Subscription';
import { BsModalService } from 'ngx-bootstrap';
import { BsModalRef } from 'ngx-bootstrap/modal/bs-modal-ref.service';
import { Location } from '@angular/common';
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
import { ChatService, Message } from "../../services/chat.service"
import * as moment from "moment"
import 'rxjs/add/observable/interval';
import { Observable } from 'rxjs';
import { AbsenceReqModel, ApprovRejComponent } from "../../shared/dialouges/adsence_approvNreject/approvRejectDialouge";
import { CasualClassBookingModel, CasualClassBookingComponent } from "../../shared/dialouges/casualClassBooking/casualClassBookingDialogue";
import { MessagingService } from 'app/services/message.service';
import { ErrorshowService } from 'app/services/error_show.service';
@Component({
  selector: 'app-layout',
  templateUrl: './admin-layout.component.html',
  styleUrls: ["./admin-layout.component.scss"]
})
export class AdminLayoutComponent implements OnInit, OnDestroy {
  rootUrl: string = environment.apiHost;

  private _router: Subscription;
  locationId = 'All Club';
  editProfilePhoto = false;
  profileUrl = '';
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
  tempMenuArr: any;
  locations: any = [];
  locationName: string = "All Club";
  subscription: Subscription;
  teamlistRefreshSubscription: Subscription;
  chatList: any = [];
  chatPersonValue: any;
  chatBoolean: boolean = false;
  @ViewChild('sidemenu') sidemenu;
  tabMode: string = 'chat';
  notificationList: any = [];
  loginUser: any;
  clubName: any;
  profileImage: any;
  filterQuery = {
    "searchKey": "",
    "sort": [
    ],
    "pagination": {
      "page": 0,
      "limit": 0
    }
  };
  filterQuery1: any;
  showLocationFilter = true;
  teamListLoading: boolean;
  loading: boolean = false;
  @ViewChild(AbsenceReqModel) absenceReqModel: AbsenceReqModel;
  @ViewChild(CasualClassBookingModel) casualClassBookingModel: CasualClassBookingModel;
  notificationSubscription: Subscription
  seasonData: any;
  seasonId: any;
  chatListCopy: any;
  reqForNotificationList: { page: number; limit: number; };
  notificationCount: any;
  notificationLoader: boolean = false
  constructor(private messagingService: MessagingService, private TeamService: TeamService, private modalService: BsModalService, private router: Router, public menuItems: MenuItems, public location: Location, public translate: TranslateService,
    public locationService: LocationService, public locationRefreshService: LocationRefreshService, public chatRefreshService: ChatRefreshService, private SettingService: SettingService, public chatService: ChatService, public ErrorshowService: ErrorshowService) {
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
      ////console.log(val);

    });
    if (!localStorage.getItem('locationName')) {
      localStorage.setItem('locationName', this.locationName);
    }
    this.subscription = this.locationService.getResult().subscribe(message => {
      this.locationsModification(message)
    })
    this.teamlistRefreshSubscription = this.TeamService.refreshChatList().subscribe(refresh => {
      this.getTeamList();
    })
    this.SettingService.getClubInformation().subscribe(
      data => {
        //console.log('datatta', data.result.imageId);
        this.profileImage = data.result.imageId;
        localStorage.setItem('clubImage', this.profileImage);
      }, err => {

      }
    )
    this.SettingService.refreshClubNameInHeader().subscribe(refresh => {
      this.clubName = localStorage.getItem('clubName');
    })

    router.events.subscribe(val => {
      //console.log(location.path())
      if (location.path() != "/Settings") {
        this.showLocationFilter = true
      } else {
        this.showLocationFilter = false
      }
    });
  }

  navigateComponent(type) {
    if (type == 'password') {
      this.router.navigate(['./changePassword/', { type: 'changePassword' }]);

    } else {
      this.router.navigate(['./createTenant']);

    }

  }
  getImageUrl(id) {
    if (id) {
      return this.rootUrl + 'file/' + id + '?authorization=' + localStorage.getItem('authorization') + '&docType=USER';
    }
    return '../../../assets/images/avatar.png'
  }
  openModal(template: TemplateRef<any>) {
    this.modalRef = this.modalService.show(template);
  }
  getTeamList() {
    this.teamListLoading = true

    this.SettingService.getLocationList().subscribe(
      data => {
        this.locations = data.result;

        this.TeamService.getTeamList(this.filterQuery).subscribe(
          data => {
            this.chatList = data.result.data;
            let staffGroups = this.locations.map((location) => { return { _id: location.id, name: location.name + " Staff Group" } })
            staffGroups.forEach(obj => obj.isStaffGroup = true)
            this.chatList = this.chatList.concat(staffGroups)
            this.chatService.connect(this.chatList);
            this.chatList.forEach(element => {
              element['Fletter'] = element['name'].charAt(0);
            });
            this.teamListLoading = false
            this.chatListCopy = this.chatList
          },
          err => {

          }
        )
      },
      err => {

      }
    )
  }

  ngOnInit(): void {
    this.getSeasonsList()
    if (localStorage.getItem('locationName')) {
      this.locationName = localStorage.getItem('locationName');
    }
    //console.log(this.locationName);
    const elemSidebar = <HTMLElement>document.querySelector('.app-inner > .sidebar-panel');
    const elemContent = <HTMLElement>document.querySelector('.app-inner > .mat-sidenav-content');

    if (window.matchMedia(`(min-width: 960px)`).matches && !this.isMac() && !this.compactSidebar) {
      Ps.initialize(elemSidebar, { wheelSpeed: 2, suppressScrollX: true });
      Ps.initialize(elemContent, { wheelSpeed: 2, suppressScrollX: true });
    }

    this._router = this.router.events.filter(event => event instanceof NavigationEnd).subscribe((event: NavigationEnd) => {
      this.url = event.url;

      if (this.isOver()) {
        this.sidemenu.close();
      }

      if (window.matchMedia(`(min-width: 960px)`).matches && !this.isMac() && !this.compactSidebar) {
        Ps.update(elemContent);
      }
    });

    this.notificationList = []
    this.reqForNotificationList = {
      page: 0,
      limit: 15
    }
    this.getLocationList()
    // this.getNotificationList()
    // this.notificationSubscription = Observable.interval(1000 * 30)
    //   .subscribe(() => { this.reqForNotificationList.page = 0; this.getNotificationList() });


  }
  chatPerson(chat) {
    // //console.log(chat);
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
    //console.log('res', res);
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
    // this.notificationList = []
    // this.notificationSubscription = Observable.interval(1000 * 30)
    //   .subscribe(() => { this.reqForNotificationList.page = 0; this.getNotificationList() });

    if (window.matchMedia(`(min-width: 960px)`).matches && this.collapseSidebar) {
      this.sidemenu.mode = 'side';
    }
  }

  signOut() {
    this.SettingService.logout().subscribe(data => {
      // this.notificationSubscription.unsubscribe()
      localStorage.clear();
      this.messagingService.getPermission()
      this.router.navigate(['']);
    }, err => {
      // this.notificationSubscription.unsubscribe()
      localStorage.clear();
      this.messagingService.getPermission()
      this.router.navigate(['']);
    })

  }

  getLocationList(): void {
    this.SettingService.getLocationList().subscribe(data => {
      this.locations = data.result;
    }, err => {
      //handle error
    })
  }

  getNotificationList() {


    this.SettingService.getNotificationList(this.reqForNotificationList).subscribe(data => {
      // if (this.reqForNotificationList.page == 0) {
      //   this.notificationList = []
      // }
      this.notificationLoader = true;
      this.notificationCount = data.result[0].paginationData[0].totalCount;
      //console.log("this.notificationCount", this.notificationCount);
      // data.result = data.result[0].data.sort((notification1, notification2) => (moment(notification2.createdAt).valueOf() - moment(notification1.createdAt).valueOf()))

      data.result[0].data.forEach(notification => {

        var notificationDate = moment(notification.createdAt)
        var formattedDate = ""
        if (notificationDate.isSame(moment(), 'day')) {
          formattedDate = 'Today ' + notificationDate.format('hh:mm A').toString();
        }
        else if (notificationDate.isSame(moment().subtract(1, 'days'), 'day')) {
          formattedDate = 'Yesterday ' + notificationDate.format('hh:mm A').toString();
        }
        else {
          formattedDate = notificationDate.format('DD MMM YYYY hh:mm A').toString();
        }
        this.notificationList.push({
          notification: notification.notification.notification.title + " - " + notification.notification.notification.body,
          createdDate: formattedDate,
          data: notification.notification.data
        })
      });

    }, err => {
      //handle error
      this.notificationLoader = true;
    });
    //console.log("this.notificationList", this.notificationList);

  }

  navigateTo(notification) {
    switch (notification.data.flag) {
      case "EVENT": {
        //console.log("Event notification")
        if (notification.data.eventId) {
          this.router.navigate(['eventDetail/' + notification.data.eventId]);
        }
        break
      }
      case "ABS_REQ": {
        //console.log("Absent request notification")
        if (notification.data.abId) {
          var absenceRequestdata = { getAbsenceRequest: notification.data.abId }
          this.absenceReqModel.openExportModel('coah', absenceRequestdata);
        }
        break
      }
      case "FEED": {
        //console.log("Feed notification")
        break
      }
      case "POLL": {
        //console.log("Poll notification")
        break
      }
      case "INJ_RPT": {
        //console.log("Injury report notification")
        if (notification.data.injId) {
          this.router.navigate(['/injuryReport/athlete/' + notification.data.injId]);
        }
        break
      }
      case "CASUALCLASS": {
        //console.log("Casual class notification")
        if (notification.data.bookingId) {
          var bookingData = { getBookingRequest: notification.data.bookingId }
          this.casualClassBookingModel.openExportModel(bookingData);
        }
        break
      }

    }
  }

  changeLocation(changedLocactionName: any) {
    //location.reload();
    this.locationRefreshService.sendMessage({ text: "Refresh" });
    this.locationName = changedLocactionName;
    this.locationId = this.locationName;
    localStorage.setItem('locationName', this.locationName);

    if (this.router.url === '/home') {
      this.router.navigateByUrl('/home-refreshed');
    }
    else {
      this.router.navigateByUrl('/home');
    }
  }
  locationsModification(message): void {
    if (message.action == "Save") {
      this.locations.push(message);
    } else if (message.action == "Edit") {
      for (var i = 0; i < this.locations.length; i++) {
        if (message.id == this.locations[i].id) {
          this.locations[i].name = message.name;
          break;
        }
      }
    } else if (message.action == "Delete") {
      for (var j = 0; j < this.locations.length; j++) {
        if (message[0].id == this.locations[j].id) {
          //console.log(this.locations[j], message);
          this.locations.splice(j, 1);
        }
      }
    } else if (message.action == "DeleteAll") {
      //console.log(message);
    }
  }
  deactiveClass(name: string) {

  }

  openNotifi(el) {
    // // this.notificationSubscription.unsubscribe()
    // // this.reqForNotificationList.page = 0;
    this.notificationList = [];
    this.reqForNotificationList.page = 0;
    this.notificationLoader = false
    this.getNotificationList()
    //console.log("el", el);
    if (el._opened == true) {
      if (this.tabMode == 'chat') {
        el.close();

        setTimeout(() => {
          this.tabMode = 'notifi';
          el.open();
        }, 500);
      }
    } else {
      this.tabMode = 'notifi';
      el.open();
    }
  }

  openChat(el) {
    if (el._opened == true) {
      if (this.tabMode == 'notifi') {
        el.close();

        setTimeout(() => {
          this.tabMode = 'chat';
          el.open();
        }, 500);
      }
    } else {
      this.tabMode = 'chat';
      el.open();
    }
  }
  getSeasonsList(): void {
    this.loading = true;
    const filters = {
      "pagination": {
        "page": 0,
        "index": 0,
        "limit": 0
      },
      "filters": {
        "type": "VALUE",
        "valueFilters": []
      },
      "sort": [
        "+startDate"
      ]
    }
    this.SettingService.getSeasonDatesList(filters).subscribe(res => {
      this.loading = false;
      if (res && res['result'] && res['result']['data']) {
        this.seasonData = res['result']['data'];
        this.seasonId = 'All Season';
      }
    }, err => {
      //console.log("err++", err)
      this.loading = false;
      let showerror = JSON.parse(err._body);
      this.ErrorshowService.Showerror(showerror);
    });
  }
  changeSeason(seasonIdVal) {
    if (seasonIdVal == 'All Season') {
      this.chatList = this.chatListCopy
    } else {
      this.chatList = this.chatListCopy.filter((obj) => (obj.season == seasonIdVal || obj.isStaffGroup))
    }
  }
  onScroll() {
    //console.log("scrolled");
    if (this.reqForNotificationList.page <= this.notificationCount / this.reqForNotificationList.limit && this.notificationList.length < this.notificationCount) {
      this.reqForNotificationList.page = this.reqForNotificationList.page + 1
      this.notificationLoader = false
      this.getNotificationList()
    }

  }

}
