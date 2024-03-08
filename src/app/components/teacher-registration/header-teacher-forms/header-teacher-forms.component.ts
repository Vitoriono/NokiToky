import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { selectProgressAxis } from 'src/app/reducers/change-template/change.selectors';

@Component({
  selector: 'app-header-teacher-forms',
  templateUrl: './header-teacher-forms.component.html',
  styleUrls: ['./header-teacher-forms.component.scss'],
})
export class HeaderTeacherFormsComponent {
  progressAxis!: Array<string>;

  constructor(private store$: Store<ChangeState>) {
    this.store$
      .select(selectProgressAxis)
      .subscribe((value) => (this.progressAxis = value));
  }

  ngOnInit() {}
}
