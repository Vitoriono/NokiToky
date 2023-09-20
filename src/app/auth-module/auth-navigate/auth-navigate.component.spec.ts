import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthNavigateComponent } from './auth-navigate.component';

describe('AuthNavigateComponent', () => {
  let component: AuthNavigateComponent;
  let fixture: ComponentFixture<AuthNavigateComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AuthNavigateComponent]
    });
    fixture = TestBed.createComponent(AuthNavigateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
