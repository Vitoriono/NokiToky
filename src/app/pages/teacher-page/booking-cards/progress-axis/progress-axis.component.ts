import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { selectProgressAxis } from 'src/app/reducers/change-template/change.selectors';

@Component({
  selector: 'app-progress-axis',
  templateUrl: './progress-axis.component.html',
  styleUrls: ['./progress-axis.component.scss']
})
export class ProgressAxisComponent {
  progressAxis!: Array<string>;

  constructor(private store$: Store<ChangeState>) {
    this.store$
      .select(selectProgressAxis)
      .subscribe((value) => (this.progressAxis = value.slice(0, 3)));
      console.log(this.progressAxis);
  }

  ngOnInit() {}
}
