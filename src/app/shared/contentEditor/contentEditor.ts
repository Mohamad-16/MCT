import {Component, Directive, ElementRef, Input, Output , EventEmitter } from "@angular/core";
/*import {EventEmitter} from "angular2/src/facade/async";*/
import { OnChanges } from '@angular/core';
/*import {isPropertyUpdated} from "angular2/src/common/forms/directives/shared";*/

@Component({
    selector: '[contenteditableModel]',
    template : '<ng-content></ng-content>',
    host: {
        '(blur)': 'onBlur()'
    }
})
export class ContenteditableModel implements OnChanges {
    @Input('contenteditableModel') model: any;
    @Output('contenteditableModelChange') update = new EventEmitter();

    private lastViewModel: any;


    public message  = '';

    private _state = this.model;
    public get state() { return this._state; }
    public set state(value:string) {
        this._state = value;
        console.log('state changed', this._state);
    }


    constructor(private elRef: ElementRef) {
    }

    ngOnInit(){
        console.log('this.model' , this.model);
    }

    ngOnChanges(changes) {
      /*  if (isPropertyUpdated(changes, this.lastViewModel)) {
            this.lastViewModel = this.model
            this.refreshView()
        }*/
    }

    onBlur() {
        var value = this.elRef.nativeElement.innerText
        this.lastViewModel = value
        this.update.emit(value)
    }

    private refreshView() {
        this.elRef.nativeElement.innerText = this.model
    }
}