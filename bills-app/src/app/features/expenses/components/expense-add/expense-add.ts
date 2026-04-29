import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { Store } from '@ngrx/store';
import { ExpenseForm } from '../expense-form/expense-form';
import { Expense } from '../../models/expense.model';
import { addExpense } from '../../store/expenses.actions';

/**
 * Componente encargado de mostrar el formulario para crear un gasto nuevo.
 * Despacha la acción al store; el Effect maneja la llamada HTTP.
 */
@Component({
  selector: 'app-expense-add',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExpenseForm],
  templateUrl: './expense-add.html',
  styleUrl: './expense-add.css',
})
export class ExpenseAdd {
  private readonly store = inject(Store);

  readonly close = output();

  onSave(expense: Omit<Expense, 'id'>) {
    this.store.dispatch(addExpense({ expense }));
    this.close.emit();
  }

  onCancel() {
    this.close.emit();
  }
}

// Definir las categorías disponibles fuera de la clase
export const EXPENSE_CATEGORIES = [
  'deporte',
  'salud',
  'comida',
  'hogar',
  'otros'
];
