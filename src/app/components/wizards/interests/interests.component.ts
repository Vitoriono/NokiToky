import { Component, OnDestroy, OnInit, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth-module/auth.service';
import { Modal } from 'bootstrap';
import { skipLast } from 'rxjs';
import { IRegistration, Levels } from 'src/app/interfaces/auth.interfaces';

@Component({
  selector: 'app-interests',
  templateUrl: './interests.component.html',
  styleUrls: ['./interests.component.scss'],
})
export class InterestsComponent implements OnInit, OnDestroy {
  constructor(
    private authService: AuthService,
    private route: Router,
    private renderer: Renderer2
  ) {}

  modal!: Modal;
  selectedInterests: Array<string> = [];
  disabled: boolean = true;
  registration!: IRegistration;

  buttonLabels: Array<string> = [
    'Music',
    'Sports',
    'Food',
    'Movies',
    'Reading',
    'Art',
    'History',
    'Science',
    'Business',
    'Finance',
    'Medicine',
    'Technology',
    'Animals',
    'Games',
    'Travel',
    'Marketing',
    'Fashion',
    'Nature',
  ];

  subject() {
    return this.authService.value$.subscribe(
      (value) => (this.registration = value)
    );
  }

  ngOnInit(): void {
    this.modal = new window.bootstrap.Modal(
      document.getElementById('interests') as HTMLElement
    );
    this.modal.show();
    this.subject();
  }

  resetColor(btn: string): void {
    const element: HTMLElement | null = document.getElementById(
      `${this.selectedInterests.splice(this.selectedInterests.indexOf(btn), 1)}`
    );
    this.renderer.removeClass(element, 'paint');
  }

  changeColor(button: string): void {
    if (!this.selectedInterests.includes(button)) {
      this.selectedInterests.push(button);
    } else if (this.selectedInterests.includes(button)) {
      this.resetColor(button);
    }

    this.selectedInterests.length == 5
      ? (this.disabled = false)
      : (this.disabled = true);
  }

  complete(): void {
    let registration = {
      ...this.registration,
      language: localStorage.getItem('language')!,
      level: localStorage.getItem('level') as Levels,
      goal: localStorage.getItem('goal')!,
      interests: this.selectedInterests,
    };

    this.authService.registration(registration).subscribe((data) => data);
    localStorage.clear();
    this.route.navigate(['../']);
  }

  ngOnDestroy() {
    this.modal.hide();
    this.subject().unsubscribe();
  }
}
