import { Component } from '@angular/core';

@Component({
    selector: 'team',
    templateUrl: './teams.html',
    styleUrls: ['./teams.scss']
})
export class TeamComponent {

    rows = [];

    constructor() {
        this.fetch((data) => { this.rows = data; });
    }

    // project table
    fetch(cb) {
        const req = new XMLHttpRequest();
        req.open('GET', `assets/data/projects.json`);
        req.onload = () => {
            cb(JSON.parse(req.response));
        };
        req.send();
    }
}
