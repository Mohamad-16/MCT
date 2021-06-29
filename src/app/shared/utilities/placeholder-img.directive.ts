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
    this.placeholderImg = this.placeholderImg.trim().toLowerCase()

    switch (this.placeholderImg) {
      case 'no-pic':
        element.src = '../../../assets/cheerTribeImages/no-pic.jpg'
        break
      case 'admin':
        element.src = '../../../assets/images/avatar.png'
        break
      default:
        element.src = '../../../assets/cheerTribeImages/no-img.png'
    }
  }
}