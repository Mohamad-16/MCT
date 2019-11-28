// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev environment which uses `environment.ts`, but if you do
// `ng build --env=prod` then `environment.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `angular-cli.json`.

export const environment = {
  production: false,
  apiHost: 'https://api.qa.mycheertribe.com.au/',
  // apiHost: "http://192.168.11.68:3000/",
  cdnHost: '',
  chatHost: 'https://api.mycheertribe.com.au:7443/http-bind/',
  chatUserDomain: 'mct.com',
  chatGroupDomain: 'testroom.mct.com', // for QA
  //chatGroupDomain : 'mctgroupchatserivce.mct.com' // for production
  firebase: {
    apiKey: 'AIzaSyAOvx9Q4eVwBRsFIc-Z61fXAYC-2P9RgeU',
    projectId: 'dev-my-cheer-tribe',
    messagingSenderId: 'AAAAWc-iXZ8:APA91bFeV7yhq5MP5X9petdrUxA31g7rLSKIgwU305S3_2zgttkpwwm3l1U_mF5veFK5F8x1PQszM5SMV0gu9tmFT3ztCWsPcXJibGdbNAFQ_QWeXhiYxODPbAvioRG0OR3-2712URKa'
  }
  // firebase: {
  //   apiKey: 'AIzaSyBoCmo46fBiYoZLrAajf6hJGC8N19Brepg',
  //   projectId: 'my-cheer-tribe',
  //   messagingSenderId: 'AAAAWBzIyWo:APA91bFpHlYsCnARHXnbAW-jsX74WpUSf6ju4Gupr80B1kDOM_bukE-fhz6KJvolmIA-SXkrvejlbpKXMhqlPqnW9QUZb7VZZbs8fp-XKpGkchKEG4iP_ZGua47Jo1ghPxZJyfw4_Cev'
  // }
};
