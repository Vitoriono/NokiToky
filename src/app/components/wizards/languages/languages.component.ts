import { Component, OnInit } from '@angular/core';
import { UserFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { Output, EventEmitter } from '@angular/core';
import { SharedService } from 'src/app/shared/services/shared.service';
import { IRequestLanguages } from 'src/app/interfaces/request-data.interfaces';

@Component({
  selector: 'app-languages',
  templateUrl: './languages.component.html',
  styleUrls: ['./languages.component.scss'],
})
export class LanguagesComponent implements OnInit {
  constructor(
    private formSwichService: FormSwichService,
    private sharedService: SharedService
  ) {}

  languageId!: number;
  index!: number | undefined;
  disabled: boolean = true;
  showLanguageList!: boolean;

  languageList!: Array<IRequestLanguages>;

  anotherLanguageList = ['Portuguese', 'Vietnamese', 'Greek', 'Italian'];

  ngOnInit(): void {
    this.sharedService.getAllLanguages()
      .subscribe(languages => {
        this.languageList = languages
      });
  }

  @Output() newItemEvent = new EventEmitter();
  invokeParent() {
    this.newItemEvent.emit();
  }

  setLanguage(id: number): void {
    this.languageId = id;
    this.index = id;
    this.disabled = false;
  }

  leadToLevels(): void {
    this.formSwichService.setFormUser(UserFormList.levels);
    localStorage.setItem('languageId', this.languageId.toString());
  }
}
