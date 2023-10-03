import { Component, ElementRef, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth-module/auth.service';

@Component({
  selector: 'app-interests',
  templateUrl: './interests.component.html',
  styleUrls: ['./interests.component.scss'],
})
export class InterestsComponent {
  constructor(
    private authService: AuthService,
    private route: Router,
    private renderer: Renderer2
  ) {}

  selectedInterests: Array<string> = [];
  disabled: boolean = true;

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

  ngOnInit(): void {}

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
      ...this.authService.getRegistration(),
      language: localStorage.getItem('language'),
      level: localStorage.getItem('level'),
      goal: localStorage.getItem('goal'),
      interests: this.selectedInterests,
    };

    localStorage.clear();
    this.authService.clearRegistration();

    this.route.navigate(['../']);
  }
}
