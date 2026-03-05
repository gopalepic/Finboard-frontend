import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddWidgetPanel } from './add-widget-panel';

describe('AddWidgetPanel', () => {
  let component: AddWidgetPanel;
  let fixture: ComponentFixture<AddWidgetPanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddWidgetPanel],
    }).compileComponents();

    fixture = TestBed.createComponent(AddWidgetPanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
