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
  disabled: boolean = true;

  languageList: Array<string> = [
    'English',
    'French',
    'German',
    'Spanish',
    'Chinese',
    'Japanese',
  ];

  setLanguage(language: string, index: number): void {
    this.language = language;
    this.index = index;
    this.disabled = false;
  }

  saveLanguage(): void {
    localStorage.setItem('language', this.language);
  }
}
