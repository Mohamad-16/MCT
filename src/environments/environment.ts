// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev environment which uses `environment.ts`, but if you do
// `ng build --env=prod` then `environment.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `angular-cli.json`.

export const environment = {
  production: false,
  apiHost: 'http://192.168.31.106:3000/',//'https://api.qa.mycheertribe.com.au/',
  cdnHost: '',
  chatHost: 'https://api.mycheertribe.com.au:7443/http-bind/',
  chatUserDomain: 'mct.com',
  chatGroupDomain: 'testroom.mct.com' // for QA
  //chatGroupDomain : 'mctgroupchatserivce.mct.com' // for production
};
