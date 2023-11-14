import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { ChangeSwitchOffAction, ChangeTurnOnAction } from 'src/app/reducers/change-template/change.actions';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { CurrentUserService } from 'src/app/services/current-user.service';

@Component({
  selector: 'app-personal-page',
  templateUrl: './personal-page.component.html',
  styleUrls: ['./personal-page.component.scss']
})
export class PersonalPageComponent {
  
  constructor(
    private store$: Store<ChangeState>,
    private currentUserService: CurrentUserService
    ){}

  ngOnInit(){
    this.store$.dispatch(new ChangeTurnOnAction());
    let user = this.currentUserService.getUserFromSession();
    console.log('USER', user);
  }

  ngOnDestroy(){
   this.store$.dispatch(new ChangeSwitchOffAction());
  }
}
