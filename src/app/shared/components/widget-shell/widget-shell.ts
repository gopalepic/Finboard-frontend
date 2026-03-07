import { Component, Input } from '@angular/core';
import { WidgetConfig } from '../../../core/models/widget.model';
import { DashboardState } from '../../../core/services/dashboard-state';
import { widgetRegistry } from '../../../dashboard/widgets/widget-Registry';
@Component({
  selector: 'app-widget-shell',
  standalone: false,
  templateUrl: './widget-shell.html',
  styleUrl: './widget-shell.scss',
})
export class WidgetShell {
  @Input() widget!: WidgetConfig;

  constructor(private dashboardState:DashboardState) {}

   get component() {
    return widgetRegistry[this.widget.type];
  }

  removeWidget() {
    this.dashboardState.removeWidget(this.widget.id);
  }
}
