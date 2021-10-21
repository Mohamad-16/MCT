// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev environment which uses `environment.ts`, but if you do
// `ng build --env=prod` then `environment.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `angular-cli.json`.

export const environment = {
  production: false,
  apiHost: 'https://qaapi.mycheertribe.com.au/',
  // apiHost: 'https://8e0f23dd0d7c.ngrok.io/',
  // apiHost: 'https://ec9324495fda.ngrok.io/',
  // apiHost: 'https://6a6e7f5bb6c0.ngrok.io/',
  // apiHost: "http://192.168.11.179:3000/",
  // apiHost: 'https://e51f370e8bf2.ngrok.io/',
  cdnHost: 'https://asset.mycheertribe.com.au/qa/',
  chatHost: 'https://schat.mycheertribe.com.au:7443/http-bind/',
  chatUserDomain: 'mct.com',
  chatGroupDomain: 'testroom.mct.com',

  firebase: {
    apiKey: "AIzaSyBXapTvoHnYO030UY5P5qQUqh2xJmjGinY",
    authDomain: "mycheertribe-a094c.firebaseapp.com",
    databaseURL: "https://mycheertribe-a094c.firebaseio.com",
    projectId: "mycheertribe-a094c",
    storageBucket: "mycheertribe-a094c.appspot.com",
    messagingSenderId: "533469556039",
    appId: "1:533469556039:web:3b853cb526c041cb8d3062",
    measurementId: "G-5EYJ5E92ZT"
  }

  // {
  //   apiKey: 'AIzaSyAOvx9Q4eVwBRsFIc-Z61fXAYC-2P9RgeU',
  //   projectId: 'dev-my-cheer-tribe',
  //   messagingSenderId: 'AAAAWc-iXZ8:APA91bFeV7yhq5MP5X9petdrUxA31g7rLSKIgwU305S3_2zgttkpwwm3l1U_mF5veFK5F8x1PQszM5SMV0gu9tmFT3ztCWsPcXJibGdbNAFQ_QWeXhiYxODPbAvioRG0OR3-2712URKa'
  // }
};
