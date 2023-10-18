import {
  Component,
  EventEmitter,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import { AuthService } from '../../../auth-module/auth.service';
import { FormSwichService } from 'src/app/auth-module/form-swich/form-swich.service';
import { FormList } from 'src/app/auth-module/form-swich/form-list.enum';

@Component({
  selector: 'app-levels',
  templateUrl: './levels.component.html',
  styleUrls: ['./levels.component.scss'],
})
export class LevelsComponent implements OnInit {
  constructor(
    private authService: AuthService,
    private formSwichSerfice: FormSwichService
  ) {}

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
    this.formSwichSerfice.setForm(FormList.goals);
    localStorage.setItem('languageLevel', this.languageLevel);
  }
}
