import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookedLessonsComponent } from './booked-lessons.component';

describe('BookedLessonsComponent', () => {
  let component: BookedLessonsComponent;
  let fixture: ComponentFixture<BookedLessonsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BookedLessonsComponent]
    });
    fixture = TestBed.createComponent(BookedLessonsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
