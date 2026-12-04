import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  
  // Si está logueado pasa, si no, lo mandamos al login
  return auth.isLoggedIn() ? true : router.createUrlTree(['/login']);
};