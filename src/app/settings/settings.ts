import { Component,ChangeDetectorRef , ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import {MapService} from '../services/errMapServices/errMapService';
import {MESSAGES} from "../services/messages/messages.services";
import {REGEX} from "../services/regx.service";
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { trigger,state,style,transition,animate,keyframes } from '@angular/animations';
import {FileReaderEvent} from "../interface/fileReader.interface";
import * as $ from "jquery";
import * as moment from 'moment';
import {MdSnackBar} from '@angular/material';


@Component({
    selector: 'setting',
    templateUrl: './settings.html',
    styleUrls: ['./settings.scss'],
    animations: [
        trigger('visibilityChanged',
            [
                state('visible', style({ right: '0' })),
                state('hidden', style({ right: '-400px' })),
                state('void', style({ right: '-400px' })),
                transition('visible <=> hidden', animate(300))
            ])
    ]
  /*  animations: [
        trigger('doAnimation', [
            state('slideIn', style({
                transform: 'scale(1)',
            })),
            state('slideOut', style({
                transform: 'scale(1.2)',
            })),
            transition('slideIn <=> slideOut', animate('300ms ease-in', style({
                transform: 'translateY(40px)'})))
        ]),
    ]*/
})
export class SettingComponent {

    state: string = 'slideOut';

    errorMap : any;
    selectedTabIndx : number = 0;
    count = 0;
    rows = [];
    globalColumnList : any;
    columnList : any;
    totalCount:number = 0;
    filterQuery:any;
    metaJsonfile : any;
    drawAgain : boolean  = true;
    loading: boolean = false;
    currentPage : number = 0;
    columnList_musicDoc : any;
    rowList_musicDoc : any;
    @ViewChild(NgxDatatableModule) datatable;


    location_datas :any;
    document_datas :any;
    music_datas :any;
    openRightContainer : boolean = false;
    isNewDoc : boolean = true;
    cIndex : any;
    clubLogo : any;
    content : any;

    fileTypes_music : any = ['mp3'];
    fileTypes_doc : any = ['pdf', 'doc'];
    fileType_logo : any = ["jpg","gif","bmp","png","jpeg"];
    clubInfo : any;
    selected = [];

    status_rigthNav : boolean = false;
    visibility:string = 'hidden';

    public editor;
    public editor_privacyPolicy = `<h3>I am Example content</h3>`;
    public editor_absenceP = `<h3>I am Example content</h3>`;
    public editor_aboutUs = `<h3>I am Example content</h3>`;
    /*
       Options for editor
     */
    public editorOptions = {
        placeholder: "insert content...",
        modules: {
            toolbar: [
                ['bold', 'italic', 'underline', 'strike'],
                [{ 'list': 'ordered'}, { 'list': 'bullet' }],
               // [{ 'direction': 'rtl' }],
              //  [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
                [{ 'color': [] }, { 'background': [] }],
                [{ 'script': 'sub'}, { 'script': 'super' }],
             //   [{'indent': -1}, {'indent': +1}],
             //   ['blockquote', 'code-block'],
                [{ 'font': [] }],
                [{ 'align': [] }],
                ['link', 'image'],
                ['clean']
            ]
        }
    };

    @ViewChild('sidemenus') sidemenus;

    constructor(private router: Router , private cd: ChangeDetectorRef, public snackBar: MdSnackBar) {
      //  this.fetch((data) => { this.rows = data; });
        this.errorMap = new MapService();
        this.content = `<p>My HTML</p>`;
    }

    animateMe() {
        this.state = (this.state === 'slideOut' ? 'slideIn' : 'slideOut');
    }


    onEditorBlured(quill) {
        console.log('editor blur!', quill);
    }

    onEditorFocused(quill) {
        console.log('editor focus!', quill);
    }

    onEditorCreated(quill) {
        this.editor = quill;
        console.log('quill is ready! this is current quill instance object', quill);
    }

    onContentChanged({ quill, html, text }) {
        console.log('quill content is changed!', quill, html, text);
    }

    ngOnInit(){

        setTimeout(() => {
            this.editor_privacyPolicy = '<p>We collect information to provide better services to all of our users – from figuring out basic stuff like which language you speak, to more complex things like which ads you’ll find most useful,' +
                ' the people who matter most to you online, or which YouTube videos you might like.</p>';
            this.editor_absenceP = '<p>Excused absences are those designated by outlaws-edge law, State Board of Education policy, and Forsyth County School Board policy</p>';
            this.editor_aboutUs = '<p>The story of Outlaws All Stars actually starts at Dancers Edge… Born from a dance school, but destined to become a home to many students,' +
                ' coaches, and families from all over the world.</p>';

            // this.editor.disable();
        }, 2800)

        this.clubInfo = {
            clubname : 'Outlaws Edge',
            abn : '99 106 378 741 ',
            contact : '03 9729 4539',
            web : 'http://www.outlawsedge.com',
            address : '11 Ricdanic Drive,Bayswater,VIC 3153'
        }

        this.metaJsonfile = [
            'assets/data/location/locationList.json',
            'assets/data/setup/document.json',
            'assets/data/setup/music.json',
            'assets/data/setup/club.json'
        ];
        console.log(this.metaJsonfile);
        this.filterQuery= {
            "index": 0,
            "limit": 10,
            "filters":[]
        };

        this.globalColumnList = [
            {
                list : [
                    {
                        label: '#',
                        key:'setindex',
                        width : 30,
                        dynamicClass : 'width60px'
                    },
                    {
                        label: 'ID',
                        key:'id',
                        width : 40
                    },
                    {
                        label: 'Name',
                        key:'name'
                    },
                    {
                        label: 'Created On',
                        key:'cDate'
                    },
                   /* {
                        label: 'Action',
                        key:'deleteAction',
                        dynamicClass : 'width60px'
                    }*/
                ],
            },
            {
                list : [
                    {
                        label: '#',
                        key:'setindex',
                        width : 30,
                        dynamicClass : 'width60px'
                    },
                    {
                        label: 'ID',
                        key:'id',
                        width : 40
                    },
                    {
                        label: 'File Name',
                        key:'fileName'
                    },
                    {
                        label: 'Club share status',
                        key:'sharedStatus'
                    },
                    {
                        label: 'Uploaded On',
                        key:'cDate'
                    },
                   /* {
                        label: 'Action',
                        key:'deleteAction',
                        dynamicClass : 'width60px'
                    }*/
                ]
            },
            {
                list : [
                    {
                        label: '#',
                        key:'setindex',
                        width : 30,
                        dynamicClass : 'width60px'
                    },
                    {
                        label: 'ID',
                        key:'id',
                        width : 40
                    },
                    {
                        label: 'File Name',
                        key:'fileName'
                    },
                    {
                        label: 'Club share status',
                        key:'sharedStatus'
                    },
                    {
                        label: 'Uploaded On',
                        key:'cDate'
                    },
                  /*  {
                        label: 'Action',
                        key:'deleteAction',
                        dynamicClass : 'width60px'
                    }*/
                ]
            }
        ];

        this.columnList_musicDoc = [
            {
                label: '#',
                key:'setindex',
                width : 30,
                dynamicClass : 'width60px'
            },
            {
                label: 'File Name',
                key:'fileName'
            },
            {
                label: 'Share it to club',
                key:'sharedStatus'
            },
            {
                label: 'Action',
                key:'deleteAction',
                dynamicClass : 'width60px'
            }
        ];

        this.rowList_musicDoc = [
           /* {
                setindex : 1,
                fileName : "static file",
                sharedStatus : true
            }*/
        ];

        this.location_datas = {
            name : "",
            cDate :new Date(),
            id : '',
            setindex : ''
        };
        this.music_datas = {
            fileName : '',
            cDate : new Date(),
            isShared : false
        };
        this.document_datas = {
            fileName : '',
            cDate : new Date(),
            isShared : false
        }

      this.onChangeTab();


    };


    getInitialData(cb) {
        const req = new XMLHttpRequest();
        req.open('GET', this.metaJsonfile[this.selectedTabIndx]);
        req.onload = () => {
            cb(JSON.parse(req.response));
        };
        req.send();
    }
    /*
     Select the tab in location(in:0), Documents(in:1), Music(in:2), ClubInfo(in:3) in table view
     in column list and data (respective to set the data)
     Fired function : getInitialData
     */
    onChangeTab(){
        //console.log(this.selectedTabIndx);
        this.openRightContainer = false;
        this.visibility = 'hidden';
        this.currentPage = 0;
        this.cIndex = '';
        this.rowList_musicDoc = [];
        if(this.selectedTabIndx != 3){
            this.columnList = this.globalColumnList[this.selectedTabIndx]['list'];
            this.getInitialData((data) => {
                console.log('data' , data)
                var i = 1;
                this.rows = [];
                for(let obj of data){
                    obj['setindex'] = i;
                    this.rows.push(obj);
                    i++;
                }
            });
        }
        else {

        }


        console.log('this.rows', this.rows);
        /*
            In setTimeout function 1.datePicker and 3 class(quill-editor)(properties-backgroundColor,
            border-radius
         */
        setTimeout(()=>{
            var myDom = $('material-datepicker .datepicker');
            if(!myDom.hasClass( "dtePicIconClr" )){
                myDom.append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-5"></span>');
            }
            $('.ql-snow').css({
                "background-color": "#ffffff",
               // "border-radius": "4px"
            });
            $('.ql-snow:first-child').css({
                "background-color": "#ffffff",
                "border-radius": "4px 4px 0px 0px"
            });
            $('.ql-snow:last-child').css({
                "background-color": "#ffffff",
                "border-radius": "0px 0px 4px 4px"
            });
        }, 100)
       // $('material-datepicker .datepicker').append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-10"></span>');
    }

    viewDetail(){

    }

    deleteAction(res){
        var afterDelete =  JSON.parse(JSON.stringify(this.rows));
        afterDelete.splice(res-1,1);
        this.rows = [];
        for(let i=0; i < afterDelete.length; i++ ){
            afterDelete[i]['setindex'] = i+1;
            this.rows.push( afterDelete[i]);
        }
        this.toShowRightContainer('new');
    }

    delete_musicDoc(res){
        this.rowList_musicDoc.splice(res,1);
    }

    setDynamicClass(prm){
        return prm;
    }

    ngAfterViewInit(){
        this.appendDatePickerIcon();
    }
    /*

     */
    fileUpload1(res){
        console.log('res',res);
        var obj = {
            fileName : res.target.files[0].name,
            cDate : new Date(),
            setindex : this.rowList_musicDoc.length + 1

        }
        this.rowList_musicDoc.push(obj)
        //rowList_musicDoc
        //this.contractFiles.push(res.target.files[0].name);
    }

    fileUpload_clubLogo(event: any,res){
        console.log('res',res);
        var reader = new FileReader();
        reader.onload = (e: FileReaderEvent)=> {
            this.clubLogo = e.target.result;
        };
        reader.readAsDataURL(event.target.files[0]);

    }

    toShowRightContainer(obj, index?:any){
        console.log(obj , index);
        this.openRightContainer = true;
        this.visibility = 'visible';
        this.isNewDoc = obj == 'new' ? true : false;
        this.cIndex = index ? index-1 : '';

        if(this.selectedTabIndx == 0){
            if(obj == 'new'){
                this.location_datas = {
                    name : "",
                    cDate : new Date(),
                    id : '',
                    setindex : ''
                }
            }
            else {
                this.location_datas = {
                    name : obj.name,
                    cDate : new Date(obj.cDate),
                    id : obj.id,
                    setindex : obj.setindex
                }
            }
        }
        else if(this.selectedTabIndx == 1) {
            if(obj == 'new'){
                this.document_datas = {
                    fileName : '',
                    cDate : new Date(),
                    sharedStatus : false,
                    id : obj.id,
                    setindex : obj.setindex
                }
            }
            else {
                this.document_datas = {
                    fileName : obj.fileName,
                    cDate : new Date(obj.cDate),
                    sharedStatus : obj.sharedStatus,
                    id : obj.id,
                    setindex : obj.setindex
                }
            }
        }
        else if(this.selectedTabIndx == 2){
            if(obj == 'new'){
                this.music_datas = {
                    fileName : '',
                    cDate : new Date(),
                    sharedStatus : false,
                    id : obj.id,
                    setindex : obj.setindex
                }
            }
            else {
                this.music_datas = {
                    fileName : obj.fileName,
                    cDate : new Date(obj.cDate),
                    sharedStatus : obj.sharedStatus,
                    id : obj.id,
                    setindex : obj.setindex
                }
            }
        }
        else {

        }
        this.appendDatePickerIcon();
        console.log(this.music_datas , this.document_datas, this.location_datas);
    }

    savefun() {
        console.log('savefunc In');
        if (this.selectedTabIndx == 0) {
            if (this.validations(0)) {
                this.saveLoaction();
            }
        }
        else if(this.selectedTabIndx == 1){
            if (this.validations(1)) {
                this.saveDocument();
            }
        }
        else if(this.selectedTabIndx == 2){
            console.log('savefunc sent valdidation');
            if (this.validations(2)) {
                console.log('savefunc succ valdidation');
                this.saveMusic();
            }
        }
    }

    saveLoaction(){
        console.log('this.cIndex', this.cIndex, typeof this.cIndex);
        if(typeof this.cIndex == 'string' ){
            this.location_datas['setindex'] = this.rows.length + 1;
            this.location_datas['id'] = 'L00' + (this.rows.length + 1);
            this.location_datas['cDate'] = moment().format('DD MMM YYYY');
            this.rows.push(this.location_datas);
            console.log('added as new reccc', this.rows)
            this.updateMainTable();
        }
        else {
            console.log('this.location_datas' , this.location_datas);
            this.rows[this.cIndex] = this.location_datas;
            this.updateMainTable();
        }


        this.location_datas = {
            name : "",
            cDate : new Date(),
            id : "",
            setindex : ""
        }
    }

    saveDocument(){
        if(typeof this.cIndex == 'string' ){
            console.log('!this.cIndex', this.cIndex , this.rowList_musicDoc);
            for(let list of this.rowList_musicDoc){
                list['setindex'] = this.rows.length + 1;
                list['id'] = 'D00' + (this.rows.length + 1);
                list['cDate'] = moment().format('DD MMM YYYY');
                this.rows.push(list);
                this.updateMainTable();
            }
        }
        else {

            console.log('this.cIndex - > true..', this.document_datas , this.cIndex);
            this.rows[this.cIndex] = this.document_datas;
            this.updateMainTable();
        }


        this.document_datas = {
            name : "",
            cDate : new Date(),
            id : ""
        }
    }

    saveMusic(){
        console.log('saveMusic In');
        if(typeof this.cIndex == 'string' ){
            console.log('musiccc', this.cIndex);
            for(let list of this.rowList_musicDoc){
                list['setindex'] = this.rows.length + 1;
                list['id'] = 'D00' + (this.rows.length + 1);
                list['cDate'] = moment().format('DD MMM YYYY');
                this.rows.push(list);
                this.updateMainTable();
            }
        }
        else {
            console.log('musiccc else', this.music_datas , this.cIndex);
            this.rows[this.cIndex] = this.music_datas;
            this.updateMainTable();
        }

        this.music_datas = {
            fileName : '',
            cDate : new Date(),
            isShared : false
        };

    }

    updateMainTable(){
        // just to refresh table data, if we using api we can remove it.
        var copyRow = JSON.parse(JSON.stringify(this.rows));
        this.rows = [];
        this.rows = copyRow;
        this.cIndex = '';
        this.rowList_musicDoc = [];
    }

    cancelfun(){
        this.openRightContainer = false;
    }


    validations(vCode){
        this.errorMap = new MapService();
        console.log('this.isNewDoc' , this.isNewDoc);
        var regexp_empty = new RegExp(REGEX.replaceEmpty);
        if(this.selectedTabIndx == 0){

            this.location_datas.name = this.location_datas.name.replace(regexp_empty , '');

            if(!this.location_datas['name'] || this.location_datas['name'] == ''){
                this.errorMap.put("locationName",MESSAGES.msg["ERR5"]);
            }
        }
        else if(this.selectedTabIndx == 1 && this.isNewDoc){
            if(this.rowList_musicDoc.length == 0){
                console.log('errrr found...')
                this.errorMap.put("emptyArr",MESSAGES.msg["ERR10"]);
            }
        }
        else if(this.selectedTabIndx == 2 && this.isNewDoc){
            console.log('errrr...')
            if(this.rowList_musicDoc.length == 0){
                this.errorMap.put("emptyArr",MESSAGES.msg["ERR10"]);
            }
        }

        console.log('this.errorMap', this.errorMap);
        if(this.errorMap.isEmpty()){
            return true;
        }else{
            return false;
        }
    }

    appendDatePickerIcon(){
        setTimeout(()=>{
            var myDom = $('material-datepicker .datepicker');
            if(!myDom.hasClass( "dtePicIconClr" )){
                myDom.append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-5"></span>');
            }
            var leftpanHeight = $('.tab-container').height();
            $('.custom-height').css({height:leftpanHeight+"px"})
        }, 100)
    }

    updateClubInfo(){
        this.snackBar.open(MESSAGES.msg["ERR15"],'', {
            duration: 1500
        });
    }

    onSelect({ selected }) {
        console.log('Select Event', selected, this.selected);

        this.selected.splice(0, this.selected.length);
        this.selected.push(...selected);
    }

    onActivate(event) {
        console.log('Activate Event', event);
    }
    onChange(event: any): void {
        this.currentPage = event.offset;
    }

    trysetActive(e, ids){
        console.log('trysetActive',e);
       // e.css({'background': 'red'});
        $(".datatable-row-center.datatable-row-group").removeClass('highlightRow-custom');
        $(".link-click."+ids).parent().parent().parent().parent().addClass('highlightRow-custom');
    }

    closeRightNav(){
        this.visibility = this.visibility == 'hidden' ? 'visible' : 'hidden';
    }
}
