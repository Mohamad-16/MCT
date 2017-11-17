import {Component, Input, Output,  OnInit, EventEmitter} from "@angular/core";

@Component({
    selector: 'text-area',
    templateUrl:'textarea.component.html'
})
export class TextareaComponent implements OnInit{
    @Output() eventEmitText: EventEmitter<any> = new EventEmitter();
    imageDetails:any;
    constructor(){}
    ngOnInit(){

    }
    addMyComment(list, feedIndex): void{
        var listIndex = {
            list : list,
            feedIndex: feedIndex
        }
        this.eventEmitText.emit(listIndex);
    }
    uploadImage(): void {
        this.imageDetails
    }
}