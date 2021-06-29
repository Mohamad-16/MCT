/**
 * use this directive for element which has less number of childs
 */

import { Directive, Input, OnInit, ElementRef, Renderer2, AfterViewInit } from "@angular/core";
import { isEmpty } from 'underscore'

@Directive({
    selector: '[disableAll]'
})
export class DisableAll implements OnInit, AfterViewInit{

    @Input() disableAll: boolean = true

    constructor(private elementRef: ElementRef, private renderer: Renderer2){    }
    ngAfterViewInit(): void {
        this.disableElement(this.elementRef.nativeElement)
    }

    ngOnInit(): void {
        this.disableElement(this.elementRef.nativeElement)
    }

    private disableElement(element: any){
        if( !isEmpty(element)&& this.disableAll){
            this.renderer.setAttribute(element, 'disabled', 'true')
        }
        if(element.children){
            for(let el of element.children){
                this.disableElement(el)
            }
        }
    }

}