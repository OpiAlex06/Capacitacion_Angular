import { createReducer, on } from '@ngrx/store';
import {
  loadExpenses,
  loadExpensesSuccess,
  loadExpensesFailure,
  addExpenseSuccess,
  editExpenseSuccess,
  deleteExpenseSuccess,
  expenseOperationFailure,
} from './expenses.actions';
import { initialState } from './expenses.state';

const calcTotal = (expenses: { price: number }[]) =>
  expenses.reduce((acc, e) => acc + e.price, 0);

export const expensesReducer = createReducer(
  initialState,

  // Load
  on(loadExpenses, (state) => ({ ...state, loading: true, error: null })),
  on(loadExpensesSuccess, (state, { expenses }) => ({
    ...state,
    expensesList: expenses,
    total: calcTotal(expenses),
    loading: false,
  })),
  on(loadExpensesFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // Add
  on(addExpenseSuccess, (state, { expense }) => {
    const expensesList = [...state.expensesList, expense];
    return { ...state, expensesList, total: calcTotal(expensesList) };
  }),

  // Edit
  on(editExpenseSuccess, (state, { expense }) => {
    const expensesList = state.expensesList.map((e) =>
      e.id === expense.id ? expense : e
    );
    return { ...state, expensesList, total: calcTotal(expensesList) };
  }),

  // Delete
  on(deleteExpenseSuccess, (state, { id }) => {
    const expensesList = state.expensesList.filter((e) => e.id !== id);
    return { ...state, expensesList, total: calcTotal(expensesList) };
  }),

  // Generic mutation failure
  on(expenseOperationFailure, (state, { error }) => ({ ...state, error }))
);
