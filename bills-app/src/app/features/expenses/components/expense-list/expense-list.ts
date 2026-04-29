import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { AsyncPipe, DecimalPipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { Expense } from '../../models/expense.model';
import { ExpenseAdd } from '../expense-add/expense-add';
import { ExpenseEdit } from '../expense-edit/expense-edit';
import { selectExpensesList, selectTotalExpenses } from '../../store/expenses.selector';
import { deleteExpense, loadExpenses } from '../../store/expenses.actions';
import { CanDeactivateComponent } from '../../../../core/guards/can-deactivate.guard';

/**
 * Componente principal de gastos. Solo gestiona la vista y despacha acciones
 * al store. Toda la lógica HTTP se delega a ExpensesEffects.
 */
@Component({
  selector: 'app-expense-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExpenseAdd, ExpenseEdit, AsyncPipe, DecimalPipe],
  templateUrl: './expense-list.html',
  styleUrl: './expense-list.css',
})
export class ExpenseList implements OnInit, CanDeactivateComponent {
  private readonly store = inject(Store);

  readonly expensesList = this.store.select(selectExpensesList);
  readonly total = this.store.select(selectTotalExpenses);

  readonly selectedExpense = signal<Expense | null>(null);
  readonly showForm = signal(false);

  ngOnInit() {
    this.store.dispatch(loadExpenses());
  }

  onCreate() {
    this.selectedExpense.set(null);
    this.showForm.set(true);
  }

  onEdit(expense: Expense) {
    this.selectedExpense.set(expense);
    this.showForm.set(true);
  }

  onDelete(id: string) {
    this.store.dispatch(deleteExpense({ id }));
  }

  onFormClose() {
    this.showForm.set(false);
    this.selectedExpense.set(null);
  }

  /** Permite salir si el formulario no está abierto */
  canDeactivate(): boolean {
    return !this.showForm();
  }
}

