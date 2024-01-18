import {Injectable} from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { CurrentUserService } from 'src/app/services/current-user.service';
import { EMPTY, catchError, exhaustMap, map } from 'rxjs';
import { RequestCurrentUser, changeActionsType } from './change.actions';
import { Router } from '@angular/router';

 @Injectable()
export class ChangeEffects{
	constructor(
			private actions$: Actions, 
			private currentUserService: CurrentUserService,
			private router: Router,
		){}

		userRequest$ = createEffect(() => 
			this.actions$.pipe(
				ofType(changeActionsType.turnOn),
				exhaustMap(() => {
					return this.currentUserService.getCurrentUserSettings().pipe(
						map((data) => {
							this.router.navigate(['/personal']);
							this.currentUserService.saveUser(data);
							return new RequestCurrentUser({currentUser:data});
					}),
						catchError(() => EMPTY)
					)
				})
			)
		)
}