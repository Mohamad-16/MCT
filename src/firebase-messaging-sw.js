  // Give the service worker access to Firebase Messaging.
// Note that you can only use Firebase Messaging here, other Firebase libraries
// are not available in the service worker.
importScripts('https://www.gstatic.com/firebasejs/3.9.0/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/3.9.0/firebase-messaging.js');

// Initialize the Firebase app in the service worker by passing in the
// messagingSenderId.

const messagingSenderKeys = {
  qa: 'AAAAWc-iXZ8:APA91bFeV7yhq5MP5X9petdrUxA31g7rLSKIgwU305S3_2zgttkpwwm3l1U_mF5veFK5F8x1PQszM5SMV0gu9tmFT3ztCWsPcXJibGdbNAFQ_QWeXhiYxODPbAvioRG0OR3-2712URKa',
  prod: 'AAAAWBzIyWo:APA91bFpHlYsCnARHXnbAW-jsX74WpUSf6ju4Gupr80B1kDOM_bukE-fhz6KJvolmIA-SXkrvejlbpKXMhqlPqnW9QUZb7VZZbs8fp-XKpGkchKEG4iP_ZGua47Jo1ghPxZJyfw4_Cev'
}
const env = location.host.includes('web')? "prod": "qa";
const messagingSenderId = messagingSenderKeys[env];

// const messagingSenderId = 'AAAAWc-iXZ8:APA91bFeV7yhq5MP5X9petdrUxA31g7rLSKIgwU305S3_2zgttkpwwm3l1U_mF5veFK5F8x1PQszM5SMV0gu9tmFT3ztCWsPcXJibGdbNAFQ_QWeXhiYxODPbAvioRG0OR3-2712URKa'

firebase.initializeApp({
  'messagingSenderId': messagingSenderId
});

// Retrieve an instance of Firebase Messaging so that it can handle background
// messages.
const messaging = firebase.messaging();