import {
  Component,
  EventEmitter,
  OnInit,
  Output,
  Renderer2,
} from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth-module/auth.service';
import { IRegistration, Levels } from 'src/app/interfaces/auth.interfaces';

@Component({
  selector: 'app-interests',
  templateUrl: './interests.component.html',
  styleUrls: ['./interests.component.scss'],
})
export class InterestsComponent implements OnInit {
  constructor(
    private authService: AuthService,
    private route: Router,
    private renderer: Renderer2
  ) {}

  selectedInterests: Array<number> = [];
  disabled: boolean = true;
  registration!: IRegistration;

  buttonLabels: Array<string> = [
    'Music',
    'Sports',
    'Food',
    'Movies',
    'Reading',
    'Art',
    'History',
    'Science',
    'Business',
    'Finance',
    'Medicine',
    'Technology',
    'Animals',
    'Games',
    'Travel',
    'Marketing',
    'Fashion',
    'Nature',
  ];

  ngOnInit(): void {}

  @Output() newItemEvent = new EventEmitter();

  resetColor(btn: number): void {
    const element: HTMLElement | null = document.getElementById(
      `${this.selectedInterests.splice(this.selectedInterests.indexOf(btn), 1)}`
    );
    this.renderer.removeClass(element, 'paint');
  }

  changeColor(button: number): void {
    if (!this.selectedInterests.includes(button)) {
      this.selectedInterests.push(button);
    } else if (this.selectedInterests.includes(button)) {
      this.resetColor(button);
    }
    this.selectedInterests.length == 5
      ? (this.disabled = false)
      : (this.disabled = true);
  }

  completeResult(): any {
    this.selectedInterests.forEach((elem, i) => {
      this.selectedInterests[i] += 1;
    });
    return {
      languageId: +localStorage.getItem('languageId')!,
      languageLevel: localStorage.getItem('languageLevel') as Levels,
      purpose: localStorage.getItem('purpose')!,
      interestIds: this.selectedInterests,
    };
  }

  submit() {
    this.authService.requestRegistration(this.completeResult());
    localStorage.clear();
    this.newItemEvent.emit();
  }
}
