import { Component, OnInit } from '@angular/core'
import { from } from "rxjs/observable/from";
import { MatDialog, MatDialogRef, MatDialogConfig } from '@angular/material';

@Component({
  selector: 'app-resp-mesg',
  templateUrl: './resp-msg.html'
})

export class RespMsgComponent implements OnInit {

  header: string;
  message: string;
  data: any;
  constructor(public dialogRef: MatDialogRef<RespMsgComponent>, private dialog: MatDialog) {
    //console.log(this.dialogRef.componentInstance);
  }

  ngOnInit() {
    //console.log(this.dialogRef.componentInstance.data);
    this.openMesgDialog();
  }

  openMesgDialog() {
    if (this.dialogRef.componentInstance && this.dialogRef.componentInstance.data) {
      this.header = this.dialogRef.componentInstance.data ? this.dialogRef.componentInstance.data.header : "Success";
      this.message = this.dialogRef.componentInstance.data ? this.dialogRef.componentInstance.data.message : "Done"
    } else {
      this.closeModel();
    }
  }

  closeModel() {
    this.dialogRef.close();
  }

}