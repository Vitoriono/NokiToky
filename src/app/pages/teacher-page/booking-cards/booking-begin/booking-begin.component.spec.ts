import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingBeginComponent } from './booking-begin.component';

describe('BookingBeginComponent', () => {
  let component: BookingBeginComponent;
  let fixture: ComponentFixture<BookingBeginComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BookingBeginComponent]
    });
    fixture = TestBed.createComponent(BookingBeginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
