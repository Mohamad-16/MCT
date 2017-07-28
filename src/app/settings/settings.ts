import { Component } from '@angular/core';

@Component({
    selector: 'setting',
    templateUrl: './settings.html',
    styleUrls: ['./settings.scss']
})
export class SettingComponent {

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
