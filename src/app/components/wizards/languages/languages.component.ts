import { Component, OnDestroy, OnInit } from '@angular/core';
import { Modal } from 'bootstrap';

@Component({
  selector: 'app-languages',
  templateUrl: './languages.component.html',
  styleUrls: ['./languages.component.scss'],
})
export class LanguagesComponent implements OnInit, OnDestroy {
  constructor() {}

  modal!: Modal;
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

  ngOnInit(): void {
    this.modal = new window.bootstrap.Modal(
      document.getElementById('language') as HTMLElement
    );
    this.modal.show();
  }

  setLanguage(language: string, index: number): void {
    this.language = language;
    this.index = index;
    this.disabled = false;
  }

  saveLanguage(): void {
    localStorage.setItem('language', this.language);
  }

  ngOnDestroy() {
    this.modal.hide();
  }
}
