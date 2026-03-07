import { Component } from '@angular/core';
import { DashboardState } from '../../../core/services/dashboard-state';
import { WidgetType } from '../../../core/models/widget.model';
@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header{

  constructor(private dashboardState: DashboardState){}

  addWidget(){

    const newWidget = {
      id: Date.now().toString(),
      type: 'quote' as WidgetType,
      symbol: 'IBM',
      title: 'American multinational technology corporation'
    }
    this.dashboardState.addWidget(newWidget);
  }
}
