import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { selectProgressAxis } from 'src/app/reducers/change-template/change.selectors';

@Component({
  selector: 'app-header-tutor-forms',
  templateUrl: './header-tutor-forms.component.html',
  styleUrls: ['./header-tutor-forms.component.scss'],
})
export class HeaderTutorFormsComponent {
  progressAxis!: Array<string>;

  constructor(private store$: Store<ChangeState>) {
    this.store$
      .select(selectProgressAxis)
      .subscribe((value) => (this.progressAxis = value));
  }

  ngOnInit() {}
}
