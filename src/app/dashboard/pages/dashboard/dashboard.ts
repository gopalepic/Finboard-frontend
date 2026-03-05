import { Component } from '@angular/core';
import { DashboardState } from '../../../core/services/dashboard-state'
@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {

  constructor(public dashboardState: DashboardState ){}
}
