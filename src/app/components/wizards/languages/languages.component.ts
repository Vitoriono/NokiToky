import { Component } from '@angular/core';

@Component({
  selector: 'app-languages',
  templateUrl: './languages.component.html',
  styleUrls: ['./languages.component.scss'],
})
export class LanguagesComponent {
  constructor() {}
  ngOnInit(): void {}

  language!: string;
  index!: number | undefined;

  languages: Array<string> = [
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

  getIndex(index: any) {
    this.index = index;
  }

  dropIndex() {
    this.index = undefined;
  }

  getLang(language: string) {
    this.language = language;
  }

  saveLang() {
    localStorage.setItem('language', this.language);
  }
}
