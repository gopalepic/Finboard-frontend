import { Type } from '@angular/core';

import { QuoteCard } from './quote-card/quote-card';

export const widgetRegistry: Record<string, Type<any>> = {

  quote: QuoteCard

};