import { Component } from '@angular/core';
import * as $ from "jquery";
import * as moment from "moment";
import _date = moment.unitOfTime._date;


@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {

  rows = [];
  selectedTabIndx : number = 0;
  currentSession : string = '';
  currentDateTime : any;
    public line_ChartData = [
        ['Year', 'Sales', 'Expenses'],
        ['2004', 1000, 400],
        ['2005', 1170, 460],
        ['2006', 660, 1120],
        ['2007', 1030, 540]];

    globalChartOptions: any = {
        responsive: true,
        legend: {
            display: false,
            position: 'bottom'
        }
    };

    pieChartLabels: string[] = ['Download Sales', 'In-Store Sales', 'Mail Sales'];
    pieChartData: number[] = [300, 500, 100];
    pieChartType = 'pie';
    doughnutChartColors: any[] = [{
        backgroundColor: ['#f44336', '#3f51b5', '#ffeb3b', '#4caf50', '#2196f']
    }];
    appUsersChartColors: any[] = [{
        backgroundColor: ['#7ee4d6', '#fcbbc1', '#a7adff']
    }];
    appUsersChartLabels: string[] = ['Athletes', 'Coaches', 'Receptionist'];
    activNInactivChartLabels: string[] = ['ACTIVE', 'INACTIVE'];
    activNInactivChartColors: any[] = [{
        backgroundColor: ['#f9da49', '#66d2f1']
    }];
    locationWiseChartLabels: string[] = ['ATHLETES ENROLLED', 'SEATS LEFT '];
    locationWiseChartColors: any[] = [{
        backgroundColor: ['#7ed367', '#a793f1']
    }];
    appUsersChartData: number[] = [120, 23, 2];
    activNInactivChartData: number[] = [120, 23];
    locationWiseChartData: number[] = [88, 40];
    doughnutChartLabels: string[] = ['Download Sales', 'In-Store Sales', 'Mail-Order Sales'];
    doughnutChartData: number[] = [350, 450, 100];
    doughnutChartType = 'doughnut';
    doughnutOptions: any = Object.assign({
        elements: {
            arc: {
                borderWidth: 0
            }
        }
    }, this.globalChartOptions);


  constructor() {
    this.fetch((data) => { this.rows = data; });
  }

  ngOnInit(){
      this.findTime();
  }

  findTime(){
      this.currentDateTime = new Date();
      var today = new Date()
      var curHr = today.getHours();
        console.log('curHr' , curHr);
      if (curHr < 12) {
          this.currentSession = 'Good Morning'
      } else if (curHr < 18) {
          this.currentSession = 'Good Afternoon';
      } else {
          this.currentSession = 'Good Evening';
      }
  }


    onChangeTab(){
        $('material-datepicker .datepicker').append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-10"></span>');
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

    ngAfterViewInit(){
      /*let lHeight =   $('.loction-container').outerHeight();
      $('.QkAcess-container').css({'height': lHeight+'px'});*/
      $('material-datepicker .datepicker').append('<span class="miconcalender1 dtePicIconClr pos-absolute pointerNone rit-15px btm-10"></span>');
  }
}
