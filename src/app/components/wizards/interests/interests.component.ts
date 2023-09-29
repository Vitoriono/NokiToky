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

  interests: Array<string> = [];
  disabled: boolean = true;

  buttons: Array<string> = [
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

  painted(btn: string): void {
    const painted: HTMLElement | null = document.getElementById(`${btn}`);
    this.renderer.setStyle(painted, 'background-color', '#323f51');
    this.renderer.setStyle(painted, 'color', 'white');
  }

  erased(btn: string): void {
    const erased: HTMLElement | null = document.getElementById(
      `${this.interests.splice(this.interests.indexOf(btn), 1)}`
    );
    this.renderer.setStyle(erased, 'background-color', 'white');
    this.renderer.setStyle(erased, 'color', '#323f51');
    this.renderer.setStyle(erased, 'outline', '1px solid #323f5174');
  }

  getBtn(button: string): void {
    if (!this.interests.includes(button)) {
      this.interests.push(button);
      this.painted(button);
    } else if (this.interests.includes(button)) {
      this.erased(button);
    }

    this.interests.length == 5
      ? (this.disabled = false)
      : (this.disabled = true);
  }

  complete(): void {
    let registration = {
      ...this.authService.getRegistration(),
      language: localStorage.getItem('language'),
      level: localStorage.getItem('level'),
      goal: localStorage.getItem('goal'),
      interests: this.interests,
    };

    localStorage.clear();
    this.authService.clearRegistration();

    this.route.navigate(['../']);
  }
}
