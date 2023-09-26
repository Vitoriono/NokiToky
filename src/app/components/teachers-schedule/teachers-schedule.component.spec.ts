import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeachersScheduleComponent } from './teachers-schedule.component';

describe('TeachersScheduleComponent', () => {
  let component: TeachersScheduleComponent;
  let fixture: ComponentFixture<TeachersScheduleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TeachersScheduleComponent]
    });
    fixture = TestBed.createComponent(TeachersScheduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
