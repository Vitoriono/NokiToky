import { Component, OnInit } from '@angular/core';
import { FormList } from 'src/app/auth-module/form-swich/form-list.enum';
import { FormSwichService } from 'src/app/auth-module/form-swich/form-swich.service';
import { Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-languages',
  templateUrl: './languages.component.html',
  styleUrls: ['./languages.component.scss'],
})
export class LanguagesComponent implements OnInit {
  constructor(private formSwichSerfice: FormSwichService) {}

  languageId!: number;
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

  ngOnInit(): void {}

  @Output() newItemEvent = new EventEmitter();
  invokeParent() {
    this.newItemEvent.emit();
  }

  setLanguage(index: number): void {
    this.languageId = index + 1;
    this.index = index;
    this.disabled = false;
  }

  leadToLevels(): void {
    this.formSwichSerfice.setForm(FormList.levels);
    localStorage.setItem('languageId', this.languageId.toString());
  }
}
