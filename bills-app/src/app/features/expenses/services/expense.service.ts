import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Expense } from '../models/expense.model';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ExpenseService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/expenses`;

  getExpensesList() {
    return this.http.get<Expense[]>(this.apiUrl);
  }

  addExpense(expense: Omit<Expense, 'id'>) {
    return this.http.post<Expense>(this.apiUrl, expense);
  }

  updateExpense(id: string, updatedExpense: Omit<Expense, 'id'>) {
    return this.http.put<Expense>(`${this.apiUrl}/${id}`, { ...updatedExpense, id });
  }

  deleteExpense(id: string) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}

