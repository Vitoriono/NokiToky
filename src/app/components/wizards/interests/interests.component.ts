import { Component } from '@angular/core';
import { AuthService } from 'src/app/auth-module/auth.service';

@Component({
  selector: 'app-interests',
  templateUrl: './interests.component.html',
  styleUrls: ['./interests.component.scss'],
})
export class InterestsComponent {
  constructor(private authServ: AuthService) {}
  ngOnInit(): void {}

  interests: Array<string> = [];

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

  swiched: boolean = false;

  index!: number;

  toggle(index: number) {
    this.selected++;
    this.index = index;
    this.swiched = !this.swiched;
    // this.swiched = true;
  }

  getBtn(btn: string) {
    this.interests.push(btn);
    console.log(btn);
  }

  complete() {
    let additional = {
      language: localStorage.getItem('language'),
      level: localStorage.getItem('level'),
      goal: localStorage.getItem('goal'),
      interests: this.interests,
    };

    let userData = {
      registration: this.authServ.getRegistration(),
      additional,
    };
    console.log('User Data!!', userData);
  }
}
