import { Component } from '@angular/core';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { Store } from '@ngrx/store';
import { selectChange } from 'src/app/reducers/change-template/change.selectors';

import { TeachersService } from 'src/app/services/teachers.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent {
  changeTemplate!: boolean;
  contentMobileBlock: boolean = false;

  constructor(
    private store$: Store<ChangeState>,
    private teachersService: TeachersService
  ) {
    this.store$
      .select(selectChange)
      .subscribe((value) => (this.changeTemplate = value));

    this.teachersService.hideItemValue$.subscribe((value) => {
      this.changeTemplate = value;
    });
  }
}
