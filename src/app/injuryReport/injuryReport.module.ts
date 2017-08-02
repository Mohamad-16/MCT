import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {InjuryReportComponent} from '../injuryReport/injuryReport';
import {InjuryReportRoutes} from '../injuryReport/injuryReport.routing'


@NgModule({
    imports : [
        RouterModule.forChild(InjuryReportRoutes),
    ],
    declarations:  [InjuryReportComponent],
    entryComponents : []
})


export class InjuryReportModule {}