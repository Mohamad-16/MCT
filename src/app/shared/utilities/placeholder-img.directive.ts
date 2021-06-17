import { Directive, Input, HostListener, ElementRef } from "@angular/core";

@Directive({
  selector: 'img[placeholderImg]'
})
export class PlaceholderImg {
  @Input() placeholderImg: string

  constructor(private elementRef: ElementRef){
  }

  @HostListener('error')
  setDefaultImg(){
    const element: HTMLImageElement = this.elementRef.nativeElement

    if(this.placeholderImg.trim().toLowerCase() == 'no-pic'){
      element.src = '../../../assets/cheerTribeImages/nopreview1.jpeg'
      return
    }
    if(this.placeholderImg.trim().toLowerCase() == 'admin'){
      element.src = '../../../assets/images/avatar.png'
      return
    }
    element.src = '../../../assets/cheerTribeImages/no-img.png'
  }
}