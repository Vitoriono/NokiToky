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
  activeItem!: string;
  index!: number | undefined;
  preview!: number;
  disabled: boolean = true;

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

  getIndex(index: number): void {
    this.index = index;
  }

  dropIndex(): void {
    this.index = undefined;
  }

  getLang(language: string, index: number): void {
    this.preview = index;
    this.activeItem = language;
    this.disabled = false;
  }

  saveLang(): void {
    localStorage.setItem('language', this.activeItem);
  }
}
