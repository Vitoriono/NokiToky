import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { ChangeSwitchOffAction, ChangeTurnOnAction } from 'src/app/reducers/change-template/change.actions';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';

@Component({
  selector: 'app-personal-page',
  templateUrl: './personal-page.component.html',
  styleUrls: ['./personal-page.component.scss']
})
export class PersonalPageComponent {
  
  constructor(
    private store$: Store<ChangeState>,
   
    ){}

  ngOnInit(){
    this.store$.dispatch(new ChangeTurnOnAction());
  }

  ngOnDestroy(){
   this.store$.dispatch(new ChangeSwitchOffAction());
  }
}
