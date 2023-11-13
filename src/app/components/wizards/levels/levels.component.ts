import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { UserFormList } from 'src/app/shared/form-switch/form-list.enum';

@Component({
  selector: 'app-levels',
  templateUrl: './levels.component.html',
  styleUrls: ['./levels.component.scss'],
})
export class LevelsComponent implements OnInit {
  constructor(private formSwichService: FormSwichService) {}

  languageLevel!: string;
  index!: number | undefined;
  disabled: boolean = true;

  levelList: Array<{ img: string; item: string }> = [
    { img: 'assets/images/A1.svg', item: 'Beginner elementary' },
    { img: 'assets/images/A2.svg', item: 'Pre Intermediate' },
    { img: 'assets/images/B1.svg', item: 'Intermediate' },
    { img: 'assets/images/B2.svg', item: 'Upper Intermediate' },
    { img: 'assets/images/C1.svg', item: 'Advanced' },
    { img: 'assets/images/C2.svg', item: 'Proficient' },
  ];

  ngOnInit(): void {}

  @Output() newItemEvent = new EventEmitter();
  invokeParent() {
    this.newItemEvent.emit();
  }

  setLevel(languageLevel: string, index: number): void {
    this.languageLevel = languageLevel.slice(14, 16);
    this.index = index;
    this.disabled = false;
  }

  leadToGoals(): void {
    this.formSwichService.setFormUser(UserFormList.goals);
    localStorage.setItem('languageLevel', this.languageLevel);
  }
}
