import { NgModule , Component , ViewChild , Output , ElementRef , EventEmitter , Input} from '@angular/core';
import { MdDialog, MdDialogRef, MdDialogConfig } from '@angular/material';
import * as _ from 'underscore';
import { TeamService } from '../../services/team.service';

@Component({
    selector : "newTeam",
    templateUrl : "newteamDialouge.html"
})

export class NewTeamModel  {

    dialogRef: MdDialogRef<NewTeamModelDialoueComponet>;
    lastCloseResult: string;
    config: MdDialogConfig = {
        disableClose: false,
        height: '500px',
        width: '700px',
        position: {
            top: '',
            bottom: '',
            left: '',
            right: ''
        }
    };

    @Input() alreadySelectedTeam: any = [];
    @Input() selectedLocation: any;

    @Output() emitfun = new EventEmitter()

    ngOnInit(){

    }

    constructor(public dialog: MdDialog,private TeamService:TeamService){}

    openExportModel(){
        // this.config.data = {
        //     alreadySelectedTeam: 
        // };
        console.log('alreadySelectedTeam' , this.alreadySelectedTeam);
        this.config.data = {
            deafultTeams: this.alreadySelectedTeam,
            selectedLocation: this.selectedLocation
        }
        this.dialogRef = this.dialog.open(NewTeamModelDialoueComponet, this.config);
        
        // this.dialogRef.componentInstance.deafultTeams = this.alreadySelectedTeam;
        this.dialogRef.afterClosed().subscribe(result => {
            this.lastCloseResult = result;
            this.dialogRef = null;
        });
        console.log('this.dialogRef', this.dialogRef);
        
        this.dialogRef.componentInstance.emitParent.subscribe(res =>{
            console.log('res' , res);
            this.emitfun.emit(res);
        });
        console.log('triggerd model...')
    }
}

@Component({
    selector: 'dialog-overview-example-dialog',
    templateUrl: 'dialougecontent.html',
})

export class NewTeamModelDialoueComponet {
    teamLoader=false;
    teamListArr : any;
    selectedTeams : any;
    @Input() deafultTeams : any;
    @Output() emitParent = new EventEmitter();
    selectedLocation: any;
    locationsFilter: any = false;
    addLocFilter: any = localStorage.getItem("locationName") !== "All Club" ? localStorage.getItem("locationName") : false;
    locFilter: any = {
        "key": "location._id",
        "value": localStorage.getItem("locationName")
    };

    

    constructor(public dialogRef: MdDialogRef <NewTeamModelDialoueComponet>, 
        private TeamService:TeamService) {
            let parentData = this.dialogRef._containerInstance.dialogConfig.data;
        console.log('parentData', parentData);
        
        console.log('location', parentData.selectedLocation);
        this.selectedTeams = parentData.deafultTeams
            if (parentData.selectedLocation && parentData.selectedLocation.length>0) {
                this.locationsFilter = [];
                this.addLocFilter = false;
                parentData.selectedLocation.forEach(locId => {
                    if (locId) {
                        this.locationsFilter.push(
                            {
                                "key": "location._id",
                                "value": locId
                        }
                        );
                    }
                });
            }
        }
    
    closeModel(){
        this.dialogRef.close();
    }

    ngOnInit(){        
        this.teamLoader = true;
        let filter = {
            "searchKey": "",
            "sort": [
                ""
            ],
            "pagination": {
                "page": 0,
                "limit": 0
            },
            "filters": {
                "type": "VALUE",
                "valueFilters": []
              }
        };
        if (this.addLocFilter) {
            filter.filters.valueFilters.push(this.locFilter)
        }
        if (this.locationsFilter && this.locationsFilter.length>0) {
            filter.filters.valueFilters = filter.filters.valueFilters.concat(this.locationsFilter);
        }
        this.TeamService.getTeamList(filter).subscribe(
            data=>{
                this.teamListArr = data.result.data;
                this.formUiData()
                this.teamLoader = false;
            },err=>{
                this.teamLoader = false;
            }
        )

    }

    //form  data for checkbox
    formUiData() {
        if (this.selectedTeams && this.selectedTeams.length>0) {
            for (let i = 0; i < this.teamListArr.length; i++) {
                if (this.selectedTeams.findIndex(t => t._id==this.teamListArr[i]._id)>-1) {
                    this.teamListArr[i].status=true;
                }
            }
        }
    };

    fetch(cb) {
        const req = new XMLHttpRequest();
        req.open('GET', 'assets/data/teamLists/teamLists.json');

        req.onload = () => {
            cb(JSON.parse(req.response));
        };

        req.send();

    };

    saveFun(){
        this.selectedTeams = [];
        var finalTeam = {
            selectedTeams: [],
            removedTeams: []
        };
        this.teamListArr.filter(list =>{
            if(list.status == true){
                finalTeam.selectedTeams.push(list);
            } else if (list.status == false) {
                finalTeam.removedTeams.push(list)
            }

        });
        this.emitParent.emit(finalTeam);
        this.dialogRef.close();
    }
}
