import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = () => {
  const router: Router = inject(Router);

  const estaLogueado: boolean = localStorage.getItem('sesion') === 'true';

  if (estaLogueado) {
    return true;
  }

  router.navigateByUrl('/login');
  return false;
};

