import { Component, OnInit } from '@angular/core';
import { UserFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-languages',
  templateUrl: './languages.component.html',
  styleUrls: ['./languages.component.scss'],
})
export class LanguagesComponent implements OnInit {
  constructor(private formSwichService: FormSwichService) {}

  languageId!: number;
  index!: number | undefined;
  disabled: boolean = true;
  showLanguageList!: boolean;

  languageList: Array<string> = [
    'English',
    'French',
    'German',
    'Spanish',
    'Chinese',
    'Japanese',
  ];

  anotherLanguageList = ['Portuguese', 'Vietnamese', 'Greek', 'Italian'];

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
    this.formSwichService.setFormUser(UserFormList.levels);
    localStorage.setItem('languageId', this.languageId.toString());
  }
}
