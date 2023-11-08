import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScheduledLessonsComponent } from './scheduled-lessons.component';

describe('ScheduledLessonsComponent', () => {
  let component: ScheduledLessonsComponent;
  let fixture: ComponentFixture<ScheduledLessonsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ScheduledLessonsComponent]
    });
    fixture = TestBed.createComponent(ScheduledLessonsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
