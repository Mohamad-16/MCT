import { Injectable } from '@angular/core';
import * as firebase from 'firebase';
import { environment } from '../../environments/environment';
import { CommonService } from './commonService';
import { Http, Response } from '@angular/http';
@Injectable()

export class MessagingService {
  messaging: any;
  constructor(private http: Http) {
    //initialize firebase
    firebase.initializeApp(environment.firebase);
    this.messaging = firebase.messaging();

    this.getPermission();
    // this.messaging.onMessage((payload) => {
    //   //console.log("Message received. ", payload);
    // })
  }

  getPermission(): void {
    //console.log("Get Notification Permission")
    this.messaging.requestPermission()
      .then(() => {
        //console.log('Notification permission granted.');
        return this.messaging.getToken()
      })
      .then(token => {
        //console.log(token)
        //   this.updateToken(token)

        if (!localStorage.getItem('pushToken') || (localStorage.getItem('pushToken') != token)) {
          localStorage.setItem('pushToken', token);
          //console.log('Push token obtained and stored');
          if (localStorage.getItem('authorization')) {
            this.updateToken(token).subscribe();
          }

        }
      })
      .catch((err) => {
        //console.log('Unable to get permission to notify.', err);
      });
  }

  updateToken(token) {
    console.log("--->tokend", token)
    var obj = { "pushToken": token }
    var respData = CommonService.authReq('api/v1/user/update/fcm');
    return this.http.patch(respData.url, obj, { headers: respData.headers }).map(res => res.json())

  }

}