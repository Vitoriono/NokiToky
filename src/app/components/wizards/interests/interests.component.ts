import { Component } from '@angular/core';

@Component({
  selector: 'app-interests',
  templateUrl: './interests.component.html',
  styleUrls: ['./interests.component.scss'],
})
export class InterestsComponent {
  constructor() {}
  ngOnInit(): void {}

  select: number = 0;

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

  getBtn(btn: string) {
    console.log(btn);
  }

  swiched: boolean = false;

  index!: number;

  some: Array<number> = [1, 5, 7, 2, 6];

  toggle(index: number) {
    this.select++;
    this.index = index;
    console.log(index);
    this.swiched = !this.swiched;
    // this.swiched = true;
  }
}
