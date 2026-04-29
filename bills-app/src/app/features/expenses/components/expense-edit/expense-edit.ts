import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { Store } from '@ngrx/store';
import { ExpenseForm } from '../expense-form/expense-form';
import { Expense } from '../../models/expense.model';
import { editExpense } from '../../store/expenses.actions';

/**
 * Componente responsable de actualizar un gasto existente.
 * Despacha la acción al store; el Effect maneja la llamada HTTP.
 */
@Component({
  selector: 'app-expense-edit',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExpenseForm],
  templateUrl: './expense-edit.html',
  styleUrl: './expense-edit.css',
})
export class ExpenseEdit {
  private readonly store = inject(Store);

  readonly expense = input<Expense | null>(null);
  readonly close = output();

  onSave(updatedExpense: Omit<Expense, 'id'>) {
    const expense = this.expense();

    if (!expense) {
      return;
    }

    this.store.dispatch(editExpense({ id: expense.id, expense: updatedExpense }));
    this.close.emit();
  }

  onCancel() {
    this.close.emit();
  }
}
