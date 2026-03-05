export type WidgetType = 'quote' | 'chart' | 'table' | 'watchlist';

export interface WidgetConfig {

    id:string;
    type: WidgetType;
    symbol: string;
    interval?: 'daily' | 'weekly' | 'monthly';
    title?: string;
}
