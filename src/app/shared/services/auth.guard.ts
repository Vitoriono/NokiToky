import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { CurrentUserService } from 'src/app/services/current-user.service';

// It is fixed in another branch!

export const authGuard: CanActivateFn = (): boolean => {
  const currentUserService = inject(CurrentUserService);
  return currentUserService.isLoggedIn();
};
