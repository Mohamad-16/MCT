import { Component, OnInit, Input, OnChanges, ElementRef, ViewChild } from '@angular/core';
import { style } from '@angular/core/src/animation/dsl';
import * as $ from 'jquery';
@Component({
  selector: 'app-read-more',
  templateUrl: './read-more.component.html',
  styleUrls: ['./read-more.component.scss']
})
export class ReadMoreComponent {
  @Input() content: any;
  maxLength: number = 500;
  currentText: String;
  hideToggle: boolean = true;

  public isCollapsed: boolean = true;
  text: String;

  constructor(private elementRef: ElementRef) {

  }
  ngOnInit() {
  }
  toggleView() {
    this.isCollapsed = !this.isCollapsed;
    this.determineView();
  }
  determineView() {
    // console.log("this.text.length ", this.text.length);

    if (!this.text || (this.text.length <= this.maxLength)) {

      this.currentText = this.text;
      this.isCollapsed = false;
      this.hideToggle = true;
      return;
    }
    this.hideToggle = false;
    if (this.isCollapsed == true) {
      this.currentText = this.text.substring(0, this.maxLength) + "...";
    } else if (this.isCollapsed == false) {
      this.currentText = this.text;
    }

  }
  ngOnChanges() {
    if (!this.content.createdBy[0].isAdmin && !this.content.isCommunity) {
      const doc = new DOMParser().parseFromString(this.content.desc, "text/html")
      const match = doc.querySelectorAll('body').item(0)
      this.text = match.innerText;
    }
    else {
      const doc = new DOMParser().parseFromString(this.content.desc, "text/html")
      this.text = ""
      const match = doc.querySelectorAll('p')
      for (let i = 0; i < match.length; i++) {
        this.text = this.text + match.item(0).innerText
      }
    }
    this.determineView();
  }
}
