import { Routes } from '@angular/router';
import { Layout } from './layout/layout/layout';
import { authGuard, publicGuard } from './core/guards/auth.guard';
import { canDeactivateGuard } from './core/guards/can-deactivate.guard';

export const routes: Routes = [
  // Ruta pública: solo accesible si NO está autenticado
  {
    path: 'login',
    canActivate: [publicGuard],
    loadComponent: () =>
      import('./features/auth/components/login/login').then((m) => m.Login),
  },
  // Rutas protegidas por authGuard
  {
    path: '',
    component: Layout,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'gastos',
        loadChildren: () =>
          import('./features/expenses/expenses.routes').then(
            (m) => m.expensesRoutes
          ),
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
    ],
  },
  // Ruta comodín
  {
    path: '**',
    redirectTo: 'login',
  },
];
