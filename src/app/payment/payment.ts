import { Component, ElementRef, OnInit, ViewChild } from '@angular/core'
import { loadScript } from '@paypal/paypal-js'

import { SubscriptionService } from 'app/services/subscription.service'
import { ErrorshowService } from '../services/error_show.service'

@Component({
  templateUrl: './payment.html',
  styleUrls: ['./payment.scss'],
  selector: 'payment'
})
export class PaymentComponent implements OnInit {
  tenantInfo: any = {
    maxAthletes: 75,
    maxLocations: 1,
    subscribed: true
  }
  subscriptionHistory: Array<any> = []
  subscriptionPaypal
  athletePaypal
  locationPaypal
  loading: boolean = false
  plan_id: string
  athlete_addonCount: number = 1
  location_addonCount: number = 1
  showSubscription: boolean = false
  subscription_plans: Array<any> = []
  @ViewChild('athlete_addon') athlete_addon: ElementRef
  @ViewChild('location_addon') location_addon: ElementRef
  button: string = 'Buy'

  constructor(public ErrorshowService: ErrorshowService, public subscriptionService: SubscriptionService) {}

  async ngOnInit() {
    this.loading = true
    await this.getSubscriptionPlans()
    // await this.getsubscriptionHistory()
    this.initiateAthleteAddon()
    this.initialLocationAddon()
    this.loading = false
    if(this.tenantInfo.subscribed){
      this.button = 'Update'
    }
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
              let res = await this.subscriptionService.createOrder({ planId: '61e4383b2e569c0370c06ce1' }).toPromise()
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
                        statusMessage: 'Success',
                        result: 'Problem with processing payment'
                      })
                    }
                  )
                })
                .catch((error) => {
                  console.log(error)
                  this.loading = false
                })
            }
          })
          .render(this.athlete_addon.nativeElement)
      } catch (error) {
        console.error('failed to render the PayPal Buttons', error)
      }
    }
  }
  async initiateAthleteAddon() {
    // this.getSubscriptionPlans()
    this.athletePaypal = await loadScript({
      'client-id': 'AQo3Ru0WWU2qBJqLCZstNrQIioCIe-jI4i8FLXK_vKvPhXrl-FBP5EYX2FuYGIvSJxFUC8kQXkMvWV1g',
      currency: 'AUD',
      'disable-funding': 'card'
    })
    if (this.athletePaypal) {
      try {
        await this.athletePaypal
          .Buttons({
            createOrder: async () => {
              this.loading = true
              let res = await this.subscriptionService.createOrder({ planId: '62b1136ac1a7df3b8ceccbea' }).toPromise()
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
                        statusMessage: 'Success',
                        result: 'Problem with processing payment'
                      })
                    }
                  )
                })
                .catch((error) => {
                  console.log(error)
                  this.loading = false
                })
            }
          })
          .render(this.athlete_addon.nativeElement)
      } catch (error) {
        console.error('failed to render the PayPal Buttons', error)
      }
    }
  }
  async initialLocationAddon() {
    this.locationPaypal = await loadScript({
      'client-id': 'AQo3Ru0WWU2qBJqLCZstNrQIioCIe-jI4i8FLXK_vKvPhXrl-FBP5EYX2FuYGIvSJxFUC8kQXkMvWV1g',
      currency: 'AUD',
      'disable-funding': 'card'
    })
    if (this.locationPaypal) {
      try {
        await this.locationPaypal
          .Buttons({
            createOrder: async () => {
              this.loading = true
              let res = await this.subscriptionService.createOrder({ planId: '62b113b6c1a7df3b8ceccbeb' }).toPromise()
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
                        statusMessage: 'Success',
                        result: 'Problem with processing payment'
                      })
                    }
                  )
                })
                .catch((error) => {
                  console.log(error)
                  this.loading = false
                })
            }
          })
          .render(this.location_addon.nativeElement)
      } catch (error) {
        console.error('failed to render the PayPal Buttons', error)
      }
    }
  }

  async getSubscriptionPlans() {
    this.subscriptionService.getSubscriptionPlan().subscribe(
      (res) => {
        this.subscription_plans = res.data
      },
      (err) => {
        this.subscription_plans = []
      }
    )
  }

  async getsubscriptionHistory() {
    this.subscriptionService.getSubscriptionHistory().subscribe(
      (res) => {
        this.subscriptionHistory = res.data
      },
      (err) => {
        this.subscriptionHistory = []
      }
    )
  }
}
