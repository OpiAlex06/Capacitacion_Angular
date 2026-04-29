import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of, switchMap } from 'rxjs';
import { ExpenseService } from '../services/expense.service';
import {
  loadExpenses,
  loadExpensesSuccess,
  loadExpensesFailure,
  addExpense,
  addExpenseSuccess,
  editExpense,
  editExpenseSuccess,
  deleteExpense,
  deleteExpenseSuccess,
  expenseOperationFailure,
} from './expenses.actions';

@Injectable()
export class ExpensesEffects {
  private readonly actions$ = inject(Actions);
  private readonly expenseService = inject(ExpenseService);

  /** Carga la lista completa de gastos desde la API */
  loadExpenses$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadExpenses),
      switchMap(() =>
        this.expenseService.getExpensesList().pipe(
          map((expenses) => loadExpensesSuccess({ expenses })),
          catchError((error: Error) =>
            of(loadExpensesFailure({ error: error.message }))
          )
        )
      )
    )
  );

  /** Envía un nuevo gasto a la API y actualiza el store con la respuesta */
  addExpense$ = createEffect(() =>
    this.actions$.pipe(
      ofType(addExpense),
      mergeMap(({ expense }) =>
        this.expenseService.addExpense(expense).pipe(
          map((newExpense) => addExpenseSuccess({ expense: newExpense })),
          catchError((error: Error) =>
            of(expenseOperationFailure({ error: error.message }))
          )
        )
      )
    )
  );

  /** Actualiza un gasto existente en la API y refleja el cambio en el store */
  editExpense$ = createEffect(() =>
    this.actions$.pipe(
      ofType(editExpense),
      mergeMap(({ id, expense }) =>
        this.expenseService.updateExpense(id, expense).pipe(
          map((updatedExpense) => editExpenseSuccess({ expense: updatedExpense })),
          catchError((error: Error) =>
            of(expenseOperationFailure({ error: error.message }))
          )
        )
      )
    )
  );

  /** Elimina un gasto en la API y lo remueve del store */
  deleteExpense$ = createEffect(() =>
    this.actions$.pipe(
      ofType(deleteExpense),
      mergeMap(({ id }) =>
        this.expenseService.deleteExpense(id).pipe(
          map(() => deleteExpenseSuccess({ id })),
          catchError((error: Error) =>
            of(expenseOperationFailure({ error: error.message }))
          )
        )
      )
    )
  );
}
