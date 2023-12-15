import { Component } from '@angular/core';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { Store } from '@ngrx/store';
import { selectChange } from 'src/app/reducers/change-template/change.selectors';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent {
  changeTemplate!: boolean;
  contentMobileBlock: boolean = false;

  constructor(
    private store$: Store<ChangeState>
  ) {
    this.store$
      .select(selectChange)
      .subscribe((value) => (this.changeTemplate = value));
    }
}
