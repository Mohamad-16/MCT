import {Component, Input, Output,  OnInit, EventEmitter} from "@angular/core";
import { FileReaderEvent } from '../../interface/fileReader.interface';
import {MapService} from '../../services/errMapServices/errMapService';
import {REGEX} from '../../services/regx.service';
import {MESSAGES} from '../../services/messages/messages.services';
@Component({
    selector: 'text-area',
    templateUrl:'textarea.component.html',
    styleUrls: ['textarea.component.scss']
})
export class TextareaComponent implements OnInit{
    @Output() eventEmitText: EventEmitter<any> = new EventEmitter();
    // @Input() Comment: any;
    @Input() list: any;
    @Input() feedIndex: any;
    @Input() listIndex: any;
    FileType: any = ["jpg","gif","bmp","png","jpeg"];
    FileSize: any = [5, 20];
    comment: any;
    userComment: any = [];
    imageName : any = [];
    imageDetails:any;
    errorMap: any;

    constructor(){
        this.errorMap = new MapService();
        //debugger;
    }

    ngOnInit(){

    }
    addMyComment1(event: any): void {
        console.log(this.list);
        console.log(this.feedIndex);
        this.userComment[this.feedIndex] = this.userComment[this.feedIndex] ? this.userComment[this.feedIndex] : '';
        var imageDetails1  = this.imageDetails;
        var list1 = this.list;
        var feedIndex1 = this.feedIndex;
        var comment1 = this.userComment[this.feedIndex];
        var image1 = this.imageDetails;
        this.errorMap = new MapService();
        var regexp_empty = new RegExp(REGEX.replaceEmpty);
        this.userComment[this.feedIndex] = this.userComment[this.feedIndex] ? this.userComment[this.feedIndex] : '';
        this.userComment[this.feedIndex] = this.userComment[this.feedIndex].replace(regexp_empty , '');
        if(!this.userComment[this.feedIndex] || this.userComment[this.feedIndex] == '' ) {
            this.errorMap.put("commentBox"+this.feedIndex,MESSAGES.msg["ERR17"]);
        }
        else {
            if(image1){
                this.eventEmitText.emit({list1, feedIndex1,comment1,image1});
                this.imageDetails[this.feedIndex] = '';
            }else{
                this.eventEmitText.emit({list1, feedIndex1,comment1});
            }

           // this.imageDetails[this.feedIndex]
            this.userComment[this.feedIndex] = '';
        }


    }
    uploadImage1(event: any, res: any): void {
        console.log(this.list);
        console.log(this.feedIndex);
        console.log('res',res);
        console.log(this.feedIndex);
        this.errorMap = new MapService();
        var regexp_empty = new RegExp(REGEX.replaceEmpty);
        this.imageName[this.feedIndex] = this.imageName[this.feedIndex] ? this.imageName[this.feedIndex] : '';
        this.imageName[this.feedIndex] = this.imageName[this.feedIndex].replace(regexp_empty , '');
        var reader = new FileReader();
        reader.onload = (e: FileReaderEvent)=> {
            this.imageDetails = e;
            console.log(e);
           this.imageName[this.feedIndex] = e.target.result;
        };
        reader.readAsDataURL(event.target.files[0]);
    }
}