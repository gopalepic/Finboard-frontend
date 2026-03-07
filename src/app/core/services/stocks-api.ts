import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { map } from 'rxjs';

interface apiResponse<T> {

  status: "success" | "error";
  data?: T;
  message?: string;
}

export interface Quote {
  symbol: string;
  price: number;
  changePercent: string;
}   
@Injectable({
  providedIn: 'root',
})

export class StocksApi {

  constructor(private http: HttpClient) {}

  getQuote(symbol:string){

    return this.http.get<apiResponse<Quote>>(`${environment.apiUrl}/quote/${symbol}`)
    .pipe(
      map(response => {
         if(response.status !== 'success') {
          throw new Error(response.message || 'Failed to fetch quote');
         }
         return response.data;
      })
    )
  }


}
