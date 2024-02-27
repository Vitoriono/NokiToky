import { Component, EventEmitter, Output, Renderer2 } from '@angular/core';
import { LangChangeEvent, TranslateService } from '@ngx-translate/core';
import { AuthService } from 'src/app/auth-module/auth.service';
import { SUCCESS_REGIST_ALERT } from 'src/app/constants/ids-modal-constants';
import { IRegistration, Levels } from 'src/app/interfaces/auth.interfaces';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { SharedService } from 'src/app/shared/services/shared.service';

@Component({
  selector: 'app-interests',
  templateUrl: './interests.component.html',
  styleUrls: ['./interests.component.scss'],
})
export class InterestsComponent {
  constructor(
    private authService: AuthService, 
    private renderer: Renderer2,
    private alertService: AlertService,
    private sharedService: SharedService,
    // private translate: TranslateService
    ) {
      // this.translate.onLangChange.subscribe((event: LangChangeEvent) => {
      //   console.log('Current Language', event.lang);
      // }) 
    }

   alertTypes = AlertType;  
  selectedInterests: Array<number> = [];
  disabled: boolean = true;
  registration!: IRegistration;

  buttonLabels!: Array<{id: number, name: string}>;

  ngOnInit(): void {
    this.sharedService.getAllInterests()
      .subscribe(interests => this.buttonLabels = interests);
  }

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
    return {
      language: { 
                  languageId: +localStorage.getItem('languageId')!,
                  level: localStorage.getItem('languageLevel') as Levels,
                  purpose: localStorage.getItem('purpose')!,
                },
      interestIds: this.selectedInterests,
    };
  }

  submit() {
    this.authService.requestRegistration(this.completeResult())
      .subscribe(
        () => {
          this.alertService.setAlert({
            type: this.alertTypes.success,
            text: SUCCESS_REGIST_ALERT
          })
            localStorage.clear();
            this.newItemEvent.emit();
          },
        (error) => {
          this.alertService.setAlert({
            type: this.alertTypes.danger,
            text: error.message,
          });
        },
        () => {}
      );
  }
}
