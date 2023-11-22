import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SettingsBalanceComponent } from './settings-balance.component';

describe('SettingsBalanceComponent', () => {
  let component: SettingsBalanceComponent;
  let fixture: ComponentFixture<SettingsBalanceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SettingsBalanceComponent]
    });
    fixture = TestBed.createComponent(SettingsBalanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
