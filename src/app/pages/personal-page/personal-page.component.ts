import { Component } from '@angular/core';
import { Store, select } from '@ngrx/store';
import { Observable } from 'rxjs';
import { ChangeSwitchOffAction, ChangeTurnOnAction } from 'src/app/reducers/change-template/change.actions';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { selectChange } from 'src/app/reducers/change-template/change.selectors';

@Component({
  selector: 'app-personal-page',
  templateUrl: './personal-page.component.html',
  styleUrls: ['./personal-page.component.scss']
})
export class PersonalPageComponent {
  public change$: Observable<boolean> = this.store$.pipe(select(selectChange));

  constructor(private store$: Store<ChangeState>){}

  change!: boolean;

  ngOnInit(){
    this.store$.dispatch(new ChangeTurnOnAction())
    this.change$.subscribe(data => this.change = data);
    console.log(this.change);
  }

  ngOnDestroy(){
   this.store$.dispatch(new ChangeSwitchOffAction())
    this.change$.subscribe(data => this.change = data);
    console.log(this.change);
  }
}
