import { Routes } from '@angular/router';
import { ExpenseList } from './components/expense-list/expense-list';
import { canDeactivateGuard } from '../../core/guards/can-deactivate.guard';

export const expensesRoutes: Routes = [
  {
    path: '',
    component: ExpenseList,
    canDeactivate: [canDeactivateGuard],
  },
];
