import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  // replaceUrl: true para que /login reemplace la ruta protegida en el historial
  return router.createUrlTree(['/login'], { queryParams: {}, replaceUrl: true } as any);
};

/**
 * Guard inverso: redirige al dashboard si el usuario ya está autenticado.
 * Evita que un usuario logueado acceda a /login.
 */
export const publicGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isAuthenticated()) {
    return true;
  }

  return router.createUrlTree(['/dashboard']);
};
