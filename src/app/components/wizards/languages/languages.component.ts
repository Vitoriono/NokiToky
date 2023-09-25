import { Component } from '@angular/core';

@Component({
  selector: 'app-languages',
  templateUrl: './languages.component.html',
  styleUrls: ['./languages.component.scss'],
})
export class LanguagesComponent {
  constructor() {}
  ngOnInit(): void {}

  index!: number | undefined;

  goals: Array<string> = [
    'English',
    'French',
    'German',
    'Spanish',
    'Chinese',
    'Japanese',
  ];

  images: Array<string> = [
    'assets/images/english.svg',
    'assets/images/french.svg',
    'assets/images/german.svg',
    'assets/images/spanish.svg',
    'assets/images/chinese.svg',
    'assets/images/japanese.svg',
  ];

  getGoal(goal: string) {
    console.log(goal);
  }

  getIndex(index: any) {
    this.index = index;
  }

  dropIndex() {
    this.index = undefined;
  }

  some: boolean = true;
}
