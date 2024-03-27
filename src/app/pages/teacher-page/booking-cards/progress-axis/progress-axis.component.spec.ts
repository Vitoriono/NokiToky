import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgressAxisComponent } from './progress-axis.component';

describe('ProgressAxisComponent', () => {
  let component: ProgressAxisComponent;
  let fixture: ComponentFixture<ProgressAxisComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProgressAxisComponent]
    });
    fixture = TestBed.createComponent(ProgressAxisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
