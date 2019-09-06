import { NgModule } from '@angular/core';

import { MenuItems } from './menu-items/menu-items';
import { AccordionAnchorDirective, AccordionLinkDirective, AccordionDirective } from './accordion';
import { ToggleFullscreenDirective } from './fullscreen/toggle-fullscreen.directive';
//import { TeamService } from '../services/team.service';
import { RespMsgComponent } from './dialouges/resp-msg/resp-msg';
import { from } from 'rxjs/observable/from';

@NgModule({
  declarations: [
    AccordionAnchorDirective,
    AccordionLinkDirective,
    AccordionDirective,
    ToggleFullscreenDirective,
    RespMsgComponent,
    //TeamService
  ],
  exports: [
    AccordionAnchorDirective,
    AccordionLinkDirective,
    AccordionDirective,
    ToggleFullscreenDirective,
    RespMsgComponent
    //TeamService
   ],
   entryComponents: [RespMsgComponent],
  providers: [ MenuItems ]
})
export class SharedModule { }
