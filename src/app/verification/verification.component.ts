import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
  import { from } from 'rxjs/observable/from';
import { VerificationService } from 'app/services/verification.service';

@Component({
  selector: 'app-verification',
  templateUrl: './verification.component.html',
  styleUrls: ['./verification.component.scss']
})
export class VerificationComponent implements OnInit {
  private verificationCode: any;
  private decodedObj: any;
  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private verificationService: VerificationService
  ) {
    this.verificationCode = activatedRoute.snapshot.params? activatedRoute.snapshot.params.verificationCode: false;
    if (this.verificationCode) {
      this.decodedObj = window.atob(this.verificationCode);
      this.verifyEmail(this.decodedObj);
    } else {
      this.router.navigateByUrl('/login');
    }
  }
  ngOnInit() {
  }

  verifyEmail(verificationData) {
    this.verificationService.verifyEmail(verificationData).subscribe(res => {

    }, err => {

    });
  };

}
