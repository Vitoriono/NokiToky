import {Injectable} from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { UserService } from 'src/app/services/user.service';
import { EMPTY, catchError, exhaustMap, map } from 'rxjs';
import { RequestCurrentUser, changeActionsType } from './change.actions';


 @Injectable()
export class ChangeEffects{
	constructor(
			private actions$: Actions, 
			private userService: UserService,
		){}

		userRequest$ = createEffect(() => 
			this.actions$.pipe(
				ofType(changeActionsType.turnOn),
				exhaustMap(() => {
					return this.userService.getCurrentUserSettings().pipe(
						map((data) => {
							this.userService.saveUser(data);
							return new RequestCurrentUser({currentUser:data});
					}),
						catchError(() => EMPTY)
					)
				})
			)
		)
}