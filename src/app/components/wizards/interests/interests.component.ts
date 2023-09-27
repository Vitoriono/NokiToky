import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth-module/auth.service';

@Component({
  selector: 'app-interests',
  templateUrl: './interests.component.html',
  styleUrls: ['./interests.component.scss'],
})
export class InterestsComponent {
  constructor(private authServ: AuthService, private route: Router) {}
  ngOnInit(): void {}

  interests: Array<string> = [];
  swiched: boolean = false;
  index!: number;
  selected: number = 0;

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

  toggle(index: number): void {
    this.selected++;
    this.index = index;
    this.swiched = !this.swiched;
  }

  getBtn(btn: string): void {
    this.interests.push(btn);
  }

  complete(): void {
    let additional = {
      language: localStorage.getItem('language'),
      level: localStorage.getItem('level'),
      goal: localStorage.getItem('goal'),
      interests: this.interests,
    };

    let userRegistration = {
      registration: this.authServ.getRegistration(),
      additional,
    };

    localStorage.clear();
    this.authServ.clearRegistration();

    this.route.navigate(['../']);
  }
}
