import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CountersBlockComponent } from './counters-block.component';

describe('CountersBlockComponent', () => {
  let component: CountersBlockComponent;
  let fixture: ComponentFixture<CountersBlockComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CountersBlockComponent]
    });
    fixture = TestBed.createComponent(CountersBlockComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
