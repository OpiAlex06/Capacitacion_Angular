import { Expense } from '../models/expense.model';

export interface ExpensesState {
  expensesList: Expense[];
  total: number;
  loading: boolean;
  error: string | null;
}

export const initialState: ExpensesState = {
  expensesList: [],
  total: 0,
  loading: false,
  error: null,
};
