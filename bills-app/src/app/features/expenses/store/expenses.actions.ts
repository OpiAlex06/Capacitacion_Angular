import { createAction, props } from '@ngrx/store';
import { Expense } from '../models/expense.model';

// --- Load ---
export const loadExpenses = createAction('[Expenses] Load Expenses');
export const loadExpensesSuccess = createAction(
  '[Expenses] Load Expenses Success',
  props<{ expenses: Expense[] }>()
);
export const loadExpensesFailure = createAction(
  '[Expenses] Load Expenses Failure',
  props<{ error: string }>()
);

// --- Add ---
export const addExpense = createAction(
  '[Expenses] Add Expense',
  props<{ expense: Omit<Expense, 'id'> }>()
);
export const addExpenseSuccess = createAction(
  '[Expenses] Add Expense Success',
  props<{ expense: Expense }>()
);

// --- Edit ---
export const editExpense = createAction(
  '[Expenses] Edit Expense',
  props<{ id: string; expense: Omit<Expense, 'id'> }>()
);
export const editExpenseSuccess = createAction(
  '[Expenses] Edit Expense Success',
  props<{ expense: Expense }>()
);

// --- Delete ---
export const deleteExpense = createAction(
  '[Expenses] Delete Expense',
  props<{ id: string }>()
);
export const deleteExpenseSuccess = createAction(
  '[Expenses] Delete Expense Success',
  props<{ id: string }>()
);

// --- Generic failure for mutations ---
export const expenseOperationFailure = createAction(
  '[Expenses] Operation Failure',
  props<{ error: string }>()
);
