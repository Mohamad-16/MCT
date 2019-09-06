import { Component, ViewContainerRef, Directive } from '@angular/core';
import { TranslateService } from 'ng2-translate/ng2-translate';
import { ToastsManager } from 'ng2-toastr/ng2-toastr';
import { MessagingService } from './services/message.service';
import { from } from 'rxjs/observable/from';
@Component({
  selector: 'app-root',
  template: '<router-outlet></router-outlet>',
})
export class AppComponent {
  constructor(messagingService: MessagingService, translate: TranslateService, public toastr: ToastsManager, vRef: ViewContainerRef) {
    this.toastr.setRootViewContainerRef(vRef);
    translate.addLangs(['en', 'fr']);
    translate.setDefaultLang('en');

    const browserLang: string = translate.getBrowserLang();
    translate.use(browserLang.match(/en|fr/) ? browserLang : 'en');
  }
}
