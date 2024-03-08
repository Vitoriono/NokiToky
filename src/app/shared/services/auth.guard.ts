import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { UserService } from 'src/app/services/user.service';

export const authGuard: CanActivateFn = () => {
  const userService = inject(UserService);
  return userService.isLoggedIn();
  
};







