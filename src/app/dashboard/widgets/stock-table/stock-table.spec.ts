import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StockTable } from './stock-table';

describe('StockTable', () => {
  let component: StockTable;
  let fixture: ComponentFixture<StockTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StockTable],
    }).compileComponents();

    fixture = TestBed.createComponent(StockTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
