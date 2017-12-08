import {Component, Input, OnDestroy} from '@angular/core';

@Component({
    selector: 'accordion',
    template:`
  <ng-content></ng-content>
          `,
    host: {
        'class': 'panel-group'
    },
    styleUrls: ['./expansion.scss']
})
export class AccordionIm {
    groups: Array<AccordionGroupIm> = [];

    addGroup(group: AccordionGroupIm): void {
        this.groups.push(group);
    }

    closeOthers(openGroup: AccordionGroupIm): void {
        this.groups.forEach((group: AccordionGroupIm) => {
            if (group !== openGroup) {
                group.isOpen = false;
            }
        });
    }

    removeGroup(group: AccordionGroupIm): void {
        const index = this.groups.indexOf(group);
        if (index !== -1) {
            this.groups.splice(index, 1);
        }
    }
}

@Component({
    selector: 'accordion-group',
    template:`
                <div class="panel panel-default" [ngClass]="{'panel-open': isOpen}">
                  <div class="panel-heading" (click)="toggleOpen($event)">
                    <h4 class="panel-title">
                        <a href tabindex="0"><span class="hide-content fn-size-13px"><span class="glyphicon glyphicon-chevron-right" *ngIf="!isOpen"></span><span class="glyphicon glyphicon-chevron-down" *ngIf="isOpen"></span>&nbsp;{{heading}}</span>
                            <span *ngIf="status == 'rejected'"><img src="../../../assets/cheerTribeImages/inactive1.png" class="pull-right"></span>
                            <span *ngIf="status == 'approved'"><img src="../../../assets/cheerTribeImages/statusActive.png" class="pull-right"></span>
                            <span *ngIf="status == 'pending'"><img src="../../../assets/cheerTribeImages/statusMaybe.png" class="pull-right"></span></a>
                    </h4>
                  </div>
                  <div class="panel-collapse" [hidden]="!isOpen">
                    <div class="panel-body">
                        <ng-content></ng-content>
                    </div>
                  </div>
                </div>
          `,
   styleUrls: ['./expansion.scss']
})
export class AccordionGroupIm implements OnDestroy {
    private _isOpen:boolean = false;

    @Input() heading: string;
    @Input() team: string;
    @Input() status: string;

    @Input()
    set isOpen(value: boolean) {
        this._isOpen = value;
        if (value) {
            this.accordion.closeOthers(this);
        }
    }

    get isOpen() {
        return this._isOpen;
    }

    constructor(private accordion: AccordionIm) {
        this.accordion.addGroup(this);
    }

    ngOnDestroy() {
        this.accordion.removeGroup(this);
    }

    toggleOpen(event: MouseEvent): void {
        event.preventDefault();
        this.isOpen = !this.isOpen;
    }
}