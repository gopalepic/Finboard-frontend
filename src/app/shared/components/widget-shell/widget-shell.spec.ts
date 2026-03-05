import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WidgetShell } from './widget-shell';

describe('WidgetShell', () => {
  let component: WidgetShell;
  let fixture: ComponentFixture<WidgetShell>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WidgetShell],
    }).compileComponents();

    fixture = TestBed.createComponent(WidgetShell);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
