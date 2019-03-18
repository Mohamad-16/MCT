import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { MdSnackBar } from '@angular/material';
import { MapService } from '../services/errMapServices/errMapService';
import { MESSAGES } from "../services/messages/messages.services";
import { REGEX } from "../services/regx.service";
import { ErrorshowService } from '../services/error_show.service';
import { ToastsManager } from 'ng2-toastr/ng2-toastr';
import { TeamService } from '../services/team.service';
import { SettingService } from '../services/settingService';
import * as $ from 'jquery';
import * as _ from 'underscore';
import { Location } from '@angular/common';
import { from } from 'rxjs/observable/from';

@Component({
    changeDetection: ChangeDetectionStrategy.OnPush,
    selector: 'newTeam',
    templateUrl: './newTeam.html',
    styleUrls: ['./newTeam.scss']
})

export class NewTeamComponent {

    reportObj: any = {};
    createDOM: boolean = false;
    param: any;
    totalCount: number = 0;
    filterQuery: any;
    metaJsonfile: any;
    metaColumnList: any;
    count = 0;
    rows = [];
    drawAgain: boolean = true;
    editLoader: boolean=false;
    tabListArr: any = ['Athletes', 'Coaches', 'Events'];
    toEnableEditLink: any = [0, 1, 2];
    selectedTabIndx: number = 0;
    columnList: any;
    locationListArr: any;

    //floorListArr = [];
    //floorBol = false;
    teamdata: any;
    editOrNew: string = 'new';
    errorMap: any;
    athleteListArr: any = [];
    coachListArr: any = [];
    allArrList: any;
    selected = [];
    locations: any = [];
    addLocFilter: any = localStorage.getItem("locationName") !== "All Club" ? localStorage.getItem("locationName") : false;
    locFilter: any = {
        "key": "prefLocationId._id",
        "value": localStorage.getItem("locationName")
    };
    selectedLocation: any = this.addLocFilter;
    constructor(public ErrorshowService: ErrorshowService, private SettingService: SettingService, private TeamService: TeamService, public toastr: ToastsManager, private router: Router, private route: ActivatedRoute, public snackBar: MdSnackBar,  private location: Location) {

    }
    ngOnInit() {
        this.errorMap = new MapService();
        $('.mat-list-item').removeClass('open');  // remoce active class
        $('.Teams_state').addClass('open');

        this.route.params.subscribe(params =>
            this.param = params);
        console.log('this.param', this.param);
        this.teamdata = {
            name: '',
            location: this.addLocFilter? localStorage.getItem("locationName"): '',
            maxAthelte: '',
            maxCoach: ''
        };
        if (this.param.teamlId) {
            // this.editOrNew = 'edit';
            // this.teamdata.name = 'Bullets';
            // this.teamdata.location = 'L006';
            // this.teamdata.floor = "";
            this.getTeamDetail(this.param.teamlId);
        }

        this.filterQuery = {
            "index": 0,
            "limit": 5,
            "filters": []
        };

        this.metaJsonfile = [
            'assets/data/newTeam/athlete.json',
            'assets/data/newTeam/coach.json',
            'assets/data/event/eventList.json'
        ];

        this.allArrList = ['athleteListArr', 'coachListArr'];

        this.metaColumnList = [
            {
                mycolumn: [
                    {
                        label: '#',
                        key: 'setindex',
                        width: 10,
                        dynamicClass: 'width60px'
                    },
                    // {
                    //     label: 'ID',
                    //     key: '_id',
                    //     width: 40
                    // },
                    {
                        label: 'Name',
                        key: 'firstName'
                    },
                    {
                        label: 'Action',
                        key: 'deleteAction',
                        width: 30
                    },
                ]
            },
            {
                mycolumn: [
                    {
                        label: '#',
                        key: 'setindex',
                        width: 10,
                        dynamicClass: 'width60px'
                    },
                    // {
                    //     label: 'ID',
                    //     key: '_id',
                    //     width: 30
                    // },
                     {
                        label: 'Name',
                        key: 'firstName'
                    },
                    {
                        label: 'Action',
                        key: 'deleteAction',
                        width: 30
                    },
                ]
            },
            {
                mycolumn: [
                    {
                        label: '#',
                        key: 'setindex',
                        width: 10,
                        dynamicClass: 'width60px'
                    },
                    // {
                    //     label: 'ID',
                    //     key: 'id',
                    //     width: 30
                    // },
                    {
                        label: 'Date',
                        key: 'date'
                    },
                    {
                        label: 'Name',
                        key: 'name'
                    },
                    {
                        label: 'Type',
                        key: 'type'
                    },
                ]
            }
        ];

        this.athleteDetailTabChange();
        this.locationList();

    }



    fetch(cb) {
        const req = new XMLHttpRequest();

        req.open('GET', this.metaJsonfile[this.selectedTabIndx]);

        req.onload = () => {
            cb(JSON.parse(req.response));
        };

        req.send();

    };
    getTeamDetail(id) {
        this.editLoader = true
        this.TeamService.getTeamDetail(id).subscribe(
            data => {
                this.editOrNew = 'edit';
                this.teamdata.name = data.result.name;
                this.teamdata.maxAthelte = data.result.maxAthlets;
                this.teamdata.maxCoach = data.result.maxCoaches;
                this.teamdata.location = data.result.location[0]._id;
                //this.teamdata.floor = data.result.floor._id;
                this.athleteListArr = data.result.athlets;
                this.coachListArr = data.result.coaches;
                console.log('this.teamdata', this.teamdata);
                this.editLoader = false
                this.athleteDetailTabChange()
                
            },
            err => {
                this.editLoader = false
                // let showerror = JSON.parse(err._body);
                // this.ErrorshowService.Showerror(showerror); 
             }
        )
    }
    updateTeam() {
        this.editLoader = true;
        let dataObj = {
            "teamId":this.param.teamlId,
            "name": this.teamdata.name,
            "locationId": this.teamdata.location,
            "maxAthlet": this.teamdata.maxAthelte,
            "maxCoach": this.teamdata.maxCoach,
            "athlets": _.pluck(this.athleteListArr, '_id'),
            "coaches": _.pluck(this.coachListArr, '_id')
        }
        this.TeamService.updateDetail(dataObj).subscribe(
            data =>{
                this.editLoader = false;
                this.ErrorshowService.showRespMesg(data);            },
            err =>{
                this.editLoader = false;
                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            }
        )
        //add selectetd athlete to team
        this.addAthleteToTeam(this.athleteListArr, this.param.teamlId);

        //add selectetd staff to team
        this.addStaffToTeam(this.coachListArr, this.param.teamlId);
    }
    athleteDetailTabChange() {
        this.drawAgain=false;
        console.log(this.selectedTabIndx);
        console.log(this.allArrList[this.selectedTabIndx]);
        console.log(this[this.allArrList[this.selectedTabIndx]]);

        var init = {
            offset: 0
        };
        this.filterQuery = {
            "index": 0,
            "limit": 5,
            "filters": []
        };
        this.getColumnList();
        if (typeof this[this.allArrList[this.selectedTabIndx]] == 'undefined') {
            if (this.editOrNew == 'edit') {
                this.getMoreRecords(init);
            }
        }
        else {
            console.log('in else partttt');
            this.rows = this[this.allArrList[this.selectedTabIndx]]
        }
        this.drawAgain=true;

    }

    getColumnList() {
        this.columnList = this.metaColumnList[this.selectedTabIndx]['mycolumn'];
        console.log('this.columnList', this.columnList);
    }

    getMoreRecords(event) {
        this.fetch((data) => {
            var i = 1;
            this.rows = [];
            for (let obj of data) {
                obj['setindex'] = i;
                this.rows.push(obj);
                i++;
            }
            this[this.allArrList[this.selectedTabIndx]] = JSON.parse(JSON.stringify(this.rows));
        });
    }


    deleteAction_list(res) {
        var afterDelete = JSON.parse(JSON.stringify(this.rows));
        afterDelete.splice(res - 1, 1);
        // this.totalCount = afterDelete.length;
        this.rows = [];
        for (let i = 0; i < afterDelete.length; i++) {
            afterDelete[i]['setindex'] = i + 1;
            this.rows.push(afterDelete[i]);
        }
        this[this.allArrList[this.selectedTabIndx]] = JSON.parse(JSON.stringify(this.rows));
        console.log('  this.rows', this.rows)
    }

    deleteTeam(res) {
        this.snackBar.open(MESSAGES.msg["delete_success"], '', {
            duration: 1500
        });

        setTimeout(() => {
            this.router.navigate(['Teams']);
        }, 1500)
    }

    locationList() {
        // const req = new XMLHttpRequest();
        // req.open('GET', 'assets/data/location/locationList1.json');

        // req.onload = () => {
        //     console.log('req.response',(JSON.parse(req.response)));
        //     this.locationListArr = JSON.parse(req.response);
        // };

        // req.send();
        this.SettingService.getLocationList().subscribe(
            data => {
                this.locationListArr = data.result;
                // if(this.editOrNew == 'edit' && this.teamdata) {
                //     this.floorList(this.teamdata.location);
                // }
                
            },
            err => {
                this.ErrorshowService.showRespMesg(JSON.parse(err._body)); 
            }
        )
    }
    // floorList(selectedLocation): void {
    //     this.floorListArr = [];
    //     console.log('this.locationListArr',  this.locationListArr);
        
    //     for (var i = 0; i < this.locationListArr.length; i++) {
    //         console.log('check', this.locationListArr[i].id == selectedLocation)
    //         if (this.locationListArr[i].id == selectedLocation) {
    //             this.floorBol = true;
    //             this.floorListArr = this.locationListArr[i].floors;
    //             console.log('floor list', this.floorListArr);
    //             this.floorBol = true;
    //             this.selectedLocation = selectedLocation;

    //         } else {
    //             this.floorBol = false;
    //         }
    //     }
    // }

    copyEmailId() {
        this.snackBar.open(MESSAGES.msg["copyMailIds"], '', {
            duration: 3000
        });
    }


    addNewAthlete(res) {
        console.log('addNewAthlete emiteddd', res);
        this.addAction(res);
    }

    addNewCoach(res) {
        console.log('addNewCoach emiteddd', res);
        this.addAction(res);
    }

    addAction(res) {
        console.log('res', res);
        if (res.length > 0) {
            this.rows.length=0;
            for (let list of res) {
                if (typeof list =="object") {
                    list['setindex'] = this.rows.length + 1;
                    // this.rows.push(list);       
                    //console.log('check',  this[this.allArrList[this.selectedTabIndx]]);
                            
                    this[this.allArrList[this.selectedTabIndx]].push(list)
                }
            }
            console.log('this.rows', this.rows);
            
            //this[this.allArrList[this.selectedTabIndx]] = JSON.parse(JSON.stringify(this.rows));
            console.log();
            this.rows = this[this.allArrList[this.selectedTabIndx]];
            // this.totalCount = this.rows.length;
            console.log('addAction..', this[this.allArrList[this.selectedTabIndx]], this.athleteListArr)
        }
    }

    saveTeam() {
        console.log('this.athleteListArr', this.athleteListArr,  this.coachListArr);
        
        if (this.validation_saveTeam(0)) {
            let dataObj = {
                "name": this.teamdata.name,
                "locationId": this.teamdata.location,
                //"floorId": this.teamdata.floor,
                "maxAthlet": +this.teamdata.maxAthelte,
                "maxCoach": +this.teamdata.maxCoach
            }
            this.drawAgain = false;
            this.TeamService.SaveTeam(dataObj).subscribe(
                data => {
                    this.drawAgain = true;
                    console.log('data',data);
                    if (data.statusCode == 201) {
                        this.ErrorshowService.showRespMesg(data);
                        this.location.back();
                        this.teamdata = {
                            name: '',
                            location: '',
                            maxAthelte: '',
                            maxCoach: ''
                        };
                        this.athleteListArr.length = 0
                        this.coachListArr.length = 0;
                    }
                },
                err => {
                    this.drawAgain = true;
                    this.ErrorshowService.showRespMesg(JSON.parse(err._body));
                }
            )
        }
    }

    //add athlete to selected teams
    addAthleteToTeam(selectedAthletes, teamId) {        
            let reqObj = {
                "teamId": teamId,
                "athletsIds": _.pluck(selectedAthletes, '_id')
              }
            this.TeamService.addAthleteToTeam(reqObj).subscribe(res => {
            },  err => {
                console.log('add err', err);
                this.ErrorshowService.showRespMesg(JSON.parse(err._body));
            })
    }

    //add athlete to selected teams
    addStaffToTeam(selectedStaff, teamId) {        
        let reqObj = {
            "teamId": teamId,
            "coachesIds": _.pluck(selectedStaff, '_id')
          }
        this.TeamService.addStaffToTeam(reqObj).subscribe(res => {
        },  err => {
            console.log('add err', err);
            this.ErrorshowService.showRespMesg(JSON.parse(err._body));
        })
    }

    validation_saveTeam(vCode) {
        this.errorMap = new MapService();
        var regexp_empty = new RegExp(REGEX.replaceEmpty);
        var regexp_number = new RegExp(REGEX.number);
        this.teamdata.name = this.teamdata.name.replace(regexp_empty, '');
        this.teamdata.location = this.teamdata.location.replace(regexp_empty, '');

        if (!this.teamdata.name || this.teamdata.name == '') {
            this.errorMap.put("teamName", MESSAGES.msg["ERR5"]);
        }

        if (!this.teamdata.location || this.teamdata.location == '') {
            this.errorMap.put("teamLocation", MESSAGES.msg["ERR9"]);
        }
        if (!this.teamdata.maxAthelte || this.teamdata.maxAthelte == '' || !regexp_number.test(this.teamdata.maxAthelte)) {
            this.errorMap.put("maxAthelte", MESSAGES.msg["ERR11"]);
        }
        else {
            // console.log('loggini', parseInt(this.teamdata.maxAthelte) > this.athleteListArr, this.teamdata.maxAthelte, this.athleteListArr)
            if (typeof this.athleteListArr != 'undefined' && parseInt(this.teamdata.maxAthelte) < this.athleteListArr.length) {
                this.errorMap.put("athleteListLonger", MESSAGES.msg["ERR12"]);
            }
        }
        if (!this.teamdata.maxCoach || this.teamdata.maxCoach == '' || !regexp_number.test(this.teamdata.maxCoach)) {
            this.errorMap.put("maxCoach", MESSAGES.msg["ERR11"]);
        }
        else {
            if (typeof this.coachListArr != 'undefined' && parseInt(this.teamdata.maxCoach) < this.coachListArr.length) {
                this.errorMap.put("coachlistLonger", MESSAGES.msg["ERR13"]);
            }
        }

        if (this.errorMap.isEmpty()) {
            return true;
        } else {
            return false;
        }
    }

    cancelFun() {
        this.router.navigate(['Teams']);
    }


    setDynamicClass(prm) {
        return prm;
    }

    onSelect({ selected }) {
        console.log('Select Event', selected, this.selected);

        this.selected.splice(0, this.selected.length);
        this.selected.push(...selected);
    }

    onActivate(event) {
        console.log('Activate Event', event);
    }

    existingEvent() {
        // this.router.navigate([])
        this.router.navigate(['/eventDetail/' + 'E0092017112420171127']);
    }
    // addExistingEvent(){
    //      this.router.navigate(['/newEvent']]);
    // }

}