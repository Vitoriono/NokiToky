import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompletedLessonsComponent } from './completed-lessons.component';

describe('CompletedLessonsComponent', () => {
  let component: CompletedLessonsComponent;
  let fixture: ComponentFixture<CompletedLessonsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CompletedLessonsComponent]
    });
    fixture = TestBed.createComponent(CompletedLessonsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
