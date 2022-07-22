import { Component, ElementRef, OnInit, ViewChild } from '@angular/core'
import { MdDialog, MdDialogConfig, MdDialogRef } from '@angular/material'
import { loadScript } from '@paypal/paypal-js'


import { ErrorshowService } from '../../services/error_show.service'
import { SubscriptionService } from '../../services/subscription.service'
@Component({
  selector: 'SubscriptionList',
  template: `<span (click)="openExportModel()">
    <ng-content></ng-content>
  </span> `
})
export class SubscriptionList {
  dialogRef: MdDialogRef<Subscription>
  config: MdDialogConfig = {
    disableClose: false,
    height: '400px',
    width: '700px',
    position: {
      top: '',
      bottom: '',
      left: '',
      right: ''
    }
  }

  constructor(public dialog: MdDialog) {}

  openExportModel() {
    this.dialogRef = this.dialog.open(Subscription, this.config)
    this.dialogRef.afterClosed().subscribe(() => {
      this.dialogRef = null
    })
  }
}

@Component({
  templateUrl: './subscription.html',
  styleUrls: ['./subscription.scss']
})
export class Subscription implements OnInit {
  subscription_plans: Array<any> = []
  loading: boolean = false
  @ViewChild('subscription_el') subscription_paypal_el: ElementRef
  subscriptionPaypal
  planId: string = ''

  constructor(
    private ErrorshowService: ErrorshowService,
    public subscriptionService: SubscriptionService,
    public dialogRef: MdDialogRef<Subscription>
  ) {}

  async ngOnInit() {
    this.loading = true
    await this.getSubscriptionPlans()
    this.initiateSubscriptionPaypal()
    this.loading = false
  }

  async getSubscriptionPlans() {
    this.subscriptionService.getSubscriptionPlan().subscribe(
      (res) => {
        res.result.forEach((e) => {
          if (e.type == 'SUBSCRIPTION') this.subscription_plans.push(e)
        })
        console.log('plans:::::', this.subscription_plans)
      },
      (err) => {
        this.subscription_plans = []
        this.ErrorshowService.showRespMesg({
          statusCode: 400,
          statusMessage: 'Error',
          result: 'Error while fetching subscription plans!'
        })
      }
    )
  }

  async initiateSubscriptionPaypal() {
    // this.getSubscriptionPlans()
    this.subscriptionPaypal = await loadScript({
      'client-id': 'AQo3Ru0WWU2qBJqLCZstNrQIioCIe-jI4i8FLXK_vKvPhXrl-FBP5EYX2FuYGIvSJxFUC8kQXkMvWV1g',
      currency: 'AUD',
      'disable-funding': 'card'
    })
    if (this.subscriptionPaypal) {
      try {
        await this.subscriptionPaypal
          .Buttons({
            createOrder: async () => {
              this.loading = true
              let res = await this.subscriptionService.createOrder({ planId: this.planId }).toPromise()
              console.log('res:::', res)
              this.loading = false
              return res.result.order_id
            },
            onApprove: (data, actions) => {
              this.loading = true
              console.log('data', data)
              console.log('actions', actions)
              return actions.order
                .capture()
                .then(async (details) => {
                  details.planId = this.planId
                  this.subscriptionService.addSubscription(details).subscribe(
                    (res) => {
                      console.log('details::::', details)
                      this.loading = false
                      this.ErrorshowService.showRespMesg({
                        statusCode: 200,
                        statusMessage: 'Success',
                        result: 'Payment Processed Successfully'
                      })
                    },
                    (err) => {
                      console.log('details::::', details)
                      this.loading = false
                      this.ErrorshowService.showRespMesg({
                        statusCode: 400,
                        statusMessage: 'Error',
                        result: 'Problem with processing payment'
                      })
                    }
                  )
                })
                .catch((error) => {
                  console.log(error)
                  this.loading = false
                })
            },
            style: {
              shape: 'pill'
            }
          })
          .render(this.subscription_paypal_el.nativeElement)
      } catch (error) {
        console.error('failed to render the PayPal Buttons', error)
      }
    }
  }

  closeModel() {
    this.dialogRef.close()
  }
}
