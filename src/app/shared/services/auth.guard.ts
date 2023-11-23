import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { CurrentUserService } from 'src/app/services/current-user.service';


export const authGuard: CanActivateFn = () => {
  const currentUserService = inject(CurrentUserService);
  return currentUserService.isLoggedIn();
  
};







