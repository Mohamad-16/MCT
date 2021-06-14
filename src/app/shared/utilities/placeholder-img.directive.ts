import { Directive, Input, HostListener, ElementRef } from "@angular/core";

@Directive({
  selector: '[placeholderImg]'
})
export class PlaceholderImg {
  @Input() placeholderImg: string

  constructor(private elementRef: ElementRef){
  }

  @HostListener('error')
  setDefaultImg(){
    const element: HTMLImageElement = this.elementRef.nativeElement
    element.src = '../../../assets/cheerTribeImages/no-pic.jpg'
  }
}