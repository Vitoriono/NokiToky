import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { CurrentUserService } from 'src/app/services/current-user.service';


// Cookie for auth are not available in this domain 
// ,so CanActivate is commented out in router module!

export const authGuard: CanActivateFn = (): boolean => {
  const currentUserService = inject(CurrentUserService);
  return currentUserService.isLoggedIn();
};
