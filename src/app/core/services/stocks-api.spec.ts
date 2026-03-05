import { TestBed } from '@angular/core/testing';

import { StocksApi } from './stocks-api';

describe('StocksApi', () => {
  let service: StocksApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StocksApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
