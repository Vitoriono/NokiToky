import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeachersReviewsComponent } from './teachers-reviews.component';

describe('TeachersReviewsComponent', () => {
  let component: TeachersReviewsComponent;
  let fixture: ComponentFixture<TeachersReviewsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TeachersReviewsComponent]
    });
    fixture = TestBed.createComponent(TeachersReviewsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
