import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ExpensesState } from './expenses.state';

export const selectExpensesState =
  createFeatureSelector<ExpensesState>('expenses');

export const selectExpensesList = createSelector(
  selectExpensesState,
  (state) => state.expensesList
);

export const selectTotalExpenses = createSelector(
  selectExpensesState,
  (state) => state.total
);
