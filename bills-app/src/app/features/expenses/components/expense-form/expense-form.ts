import { ChangeDetectionStrategy, Component, inject, input, OnInit, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Expense } from '../../models/expense.model';

/**
 * Formulario reutilizable para crear o editar un gasto.
 * Mantiene el estado del formulario y emite eventos de guardado o cancelación.
 */
@Component({
  selector: 'app-expense-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  templateUrl: './expense-form.html',
  styleUrl: './expense-form.css',
})
export class ExpenseForm implements OnInit {
  private readonly fb = inject(FormBuilder);

  readonly expense = input<Expense | null>(null);
  readonly save = output<Omit<Expense, 'id'>>();
  readonly cancel = output();

  readonly form = this.fb.nonNullable.group({
    description: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]],
    date: ['', Validators.required],
    category: ['', Validators.required],
  });

  ngOnInit() {
    const expense = this.expense();

    if (expense) {
      this.form.patchValue({
        description: expense.description,
        price: expense.price,
        date: expense.date,
        category: expense.category,
      });
    }
  }

  onSubmit() {
    if (this.form.invalid) {
      return;
    }

    this.save.emit(this.form.value as Omit<Expense, 'id'>);
  }

  onCancel() {
    this.cancel.emit();
  }
}
