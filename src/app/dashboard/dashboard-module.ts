import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Dashboard } from './pages/dashboard/dashboard';
import { AddWidgetPanel } from './components/add-widget-panel/add-widget-panel';
import { QuoteCard } from './widgets/quote-card/quote-card';
import { CandleChart } from './widgets/candle-chart/candle-chart';
import { StockTable } from './widgets/stock-table/stock-table';
import { Watchlist } from './widgets/watchlist/watchlist';
import { SharedModule } from '../shared/shared.module';
@NgModule({
  declarations: [Dashboard, AddWidgetPanel, QuoteCard, CandleChart, StockTable, Watchlist],
  imports: [CommonModule, SharedModule],
})
export class DashboardModule {}
