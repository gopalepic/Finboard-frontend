import { Injectable,signal } from '@angular/core';
import { WidgetConfig } from '../models/widget.model';
@Injectable({
  providedIn: 'root',
})
export class DashboardState {

  widgets = signal<WidgetConfig[]>([]);

  constructor() {
    this.load();
  }

  addWidget(widget: WidgetConfig){
    this.widgets.update(list => [...list, widget])
    this.persist();
  }

  removeWidget(id: string){
    this.widgets.update(list => 
      list.filter (w => w.id !== id)
    )
    this.persist();
  }

  persist(){
    localStorage.setItem('dashboard', JSON.stringify(this.widgets()));
  }

  load(){
    const saved = localStorage.getItem('dashboard');
    if (saved) {
      this.widgets.set(JSON.parse(saved));
    } 
    
  }
  
}
