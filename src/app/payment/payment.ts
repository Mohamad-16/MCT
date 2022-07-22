import { Component, ElementRef, OnInit, ViewChild } from '@angular/core'
import { loadScript } from '@paypal/paypal-js'
import { MdDialog, MdDialogRef, MdDialogConfig, MdTooltip } from '@angular/material';

import { SubscriptionService } from 'app/services/subscription.service'
import { ErrorshowService } from '../services/error_show.service'
import { SubscriptionList } from "./subscriptionList/subscriptionlist";

@Component({
  templateUrl: './payment.html',
  styleUrls: ['./payment.scss'],
  selector: 'payment'
})
export class PaymentComponent implements OnInit {
  tenantInfo: any = {
    currentAthletes: 0,
    maxAthletes: 0,
    currentLocations: 0,
    maxLocations: 0,
    currentPlan: [],
  }
  subscriptionHistory: Array<any> = []
  addLoadScript = loadScript
  subscriptionPaypal
  athletePaypal
  locationPaypal
  loading: boolean = false
  planId: string
  athlete_addonCount: number = 1
  location_addonCount: number = 1
  showSubscription: boolean = true
  subscription_plans: Array<any> = []
  @ViewChild('athlete_addon_el') athlete_addon_el: ElementRef
  @ViewChild('location_addon_el') location_addon_el: ElementRef
  @ViewChild('subscription_paypal_el') subscription_paypal_el: ElementRef
  buttonString: string = 'Buy'
  athlete_addon: {
    pricing: [
      {
        currency: 'AUD',
        value: 0
      }
    ],
    maxAthletes: 0
  }
  location_addon: {
    pricing: [
      {
        currency: 'AUD',
        value: 0
      }
    ],
    maxLocations: 0
  }

  constructor(public ErrorshowService: ErrorshowService, public subscriptionService: SubscriptionService) {
    this.athlete_addon = {
      pricing: [
        {
          currency: 'AUD',
          value: 0
        }
      ],
      maxAthletes: 0
    }
    this.location_addon = {
      pricing: [
        {
          currency: 'AUD',
          value: 0
        }
      ],
      maxLocations: 0
    }
  }

  async ngOnInit() {
    this.loading = true
    // await this.getsubscriptionHistory()
    this.initiateAthleteAddon()
    this.initialLocationAddon()
    this.initiateSubscriptionPaypal()
    await this.getSubscriptionPlans()
    this.loading = false
    if (this.tenantInfo.subscribed) {
      this.buttonString = 'Update'
    }
  }

  async getTenantSubscriptionStatus (){
    this.subscriptionService.getSubscriptionStatus().subscribe(
      (res) => {
        this.tenantInfo = res.result
      },
      (err) => {
        this.ErrorshowService.showRespMesg({
          statusCode: 400,
          statusMessage: 'Error',
          result: 'Error while fetching tenant info.'
        })
      }
    )
  }

  showTooltip(){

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
              let res = await this.subscriptionService
                .createOrder({ planId: '62b1136ac1a7df3b8ceccbea' })
                .toPromise()
                .catch(() => (this.loading = false))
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
                  details.planId = '62b1136ac1a7df3b8ceccbea'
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
            },
            style: {
              shape: 'pill'
            },
            onInit: (data, actions) => {
              if(!this.tenantInfo.subscribed) actions.disable()
            }
          })
          .render(this.athlete_addon_el.nativeElement)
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
                  details.planId = '62b113b6c1a7df3b8ceccbeb'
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
            },
            style: {
              shape: 'pill'
            },
            onInit: (data, actions) => {
              if(!this.tenantInfo.subscribed) actions.disable()
            }
          })
          .render(this.location_addon_el.nativeElement)
      } catch (error) {
        console.error('failed to render the PayPal Buttons', error)
      }
    }
  }
  async initiateSubscriptionPaypal() {
    // this.getSubscriptionPlans()
    this.subscriptionPaypal = await this.addLoadScript({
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

  async getSubscriptionPlans() {
    this.subscriptionService.getSubscriptionPlan().subscribe(
      (res) => {
        res.result.forEach(e => {
          if(e.type == 'SUBSCRIPTION') this.subscription_plans.push(e)
          else if(e.type == 'ADDON' && e.code == 'AAO') this.athlete_addon = e
          else if(e.type == 'ADDON' && e.code == 'LAO') this.location_addon = e 
        });
        console.log('plans:::::',this.subscription_plans);
        console.log('AAO:::::',this.athlete_addon);
        console.log('LAO:::::',this.location_addon);
        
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

  async getsubscriptionHistory() {
    this.subscriptionService.getSubscriptionHistory().subscribe(
      (res) => {
        this.subscriptionHistory = res.data
      },
      (err) => {
        this.subscriptionHistory = []
        this.ErrorshowService.showRespMesg({
          statusCode: 400,
          statusMessage: 'Error',
          result: 'Error while fetching subscription history!'
        })
      }
    )
  }

  openSubscription(){
    console.log(this.showSubscription);
    this.showSubscription = true
  }
}
