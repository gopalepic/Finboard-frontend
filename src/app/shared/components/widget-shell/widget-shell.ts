import { Component, Input } from '@angular/core';
import { WidgetConfig } from '../../../core/models/widget.model';
@Component({
  selector: 'app-widget-shell',
  standalone: false,
  templateUrl: './widget-shell.html',
  styleUrl: './widget-shell.scss',
})
export class WidgetShell {
  @Input() widget!: WidgetConfig;
}
