import { CanMatchFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanMatchFn = () => {
  const authService: AuthService = inject(AuthService);
  const router: Router = inject(Router);

  if (authService.estaLogueado() && authService.obtenerRol() === 'ROLE_ADMIN') {
    return true;
  }

  router.navigateByUrl('/');
  return false;
};

