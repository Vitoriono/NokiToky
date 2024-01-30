import {Injectable} from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { CurrentUserService } from 'src/app/services/current-user.service';
import { EMPTY, catchError, exhaustMap, map } from 'rxjs';
import { RequestCurrentUser, changeActionsType } from './change.actions';


 @Injectable()
export class ChangeEffects{
	constructor(
			private actions$: Actions, 
			private currentUserService: CurrentUserService,
		){}

		userRequest$ = createEffect(() => 
			this.actions$.pipe(
				ofType(changeActionsType.turnOn),
				exhaustMap(() => {
					return this.currentUserService.getCurrentUserSettings().pipe(
						map((data) => {
							this.currentUserService.saveUser(data);
							return new RequestCurrentUser({currentUser:data});
					}),
						catchError(() => EMPTY)
					)
				})
			)
		)
}