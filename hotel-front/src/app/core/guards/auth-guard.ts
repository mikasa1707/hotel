import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  if (typeof localStorage === 'undefined') {
    return router.createUrlTree(['/auth/login']);
  }

  const token = localStorage.getItem('hotel_token');

  if (!token) {
    return router.createUrlTree(['/auth/login']);
  }

  return true;
};