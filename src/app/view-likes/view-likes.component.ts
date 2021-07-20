import { Component, Input, OnInit } from '@angular/core';
import { MdDialog, MdDialogConfig, MdDialogRef } from '@angular/material';
import { ErrorshowService } from 'app/services/error_show.service';
import { ViewLikesDialogueComponent } from './view-likes-dialogue.component';


@Component({
  selector: 'app-view-likes',
  templateUrl: './view-likes.component.html'
})
export class ViewLikesComponent implements OnInit {
  @Input() feedId?: string = null;
  @Input() commentId?: string = null;
  @Input() type?: "feed" | "comment";

  dialogRef: MdDialogRef<ViewLikesDialogueComponent>;
  lastCloseResult: string;
  component: string;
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
  apiLoader: any;
  constructor(public dialog: MdDialog, private ErrorshowService: ErrorshowService) {
    // TODO: implement amplitude event
  }


  ngOnInit() {
  }
  openModal() {
    this.config.data = {
      feedId: this.feedId,
      commentId: this.commentId,
      type: this.type
    }
    this.dialogRef = this.dialog.open(ViewLikesDialogueComponent, this.config);
    this.dialogRef.afterClosed().subscribe(result => {
      this.lastCloseResult = result;
      this.dialogRef = null;
    });
    console.log('triggerd model...')
  }
}
