import { Component , Input, effect, signal  } from '@angular/core';
import { StocksApi , Quote} from '../../../core/services/stocks-api';
import { WidgetConfig } from '../../../core/models/widget.model';
@Component({
  selector: 'app-quote-card',
  standalone: false,
  templateUrl: './quote-card.html',
  styleUrl: './quote-card.scss',
})
export class QuoteCard {

  @Input() widget!: WidgetConfig;

  quote = signal<Quote | null>(null);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  constructor(private stockApi : StocksApi){}

  ngOnInit(){

    if(this.widget?.symbol){
      this.fetchQuote();
    }
  }

  fetchQuote(){

    this.loading.set(true);
    this.error.set(null);

    this.stockApi.getQuote(this.widget.symbol).
    subscribe({
      next: (data:any) => {
        this.quote.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.message);
        this.loading.set(false);
      }
    })
  }




}
