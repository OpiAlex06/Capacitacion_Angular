import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideStore } from '@ngrx/store';
import { provideRouter } from '@angular/router';
import { expensesReducer } from '../../store/expenses.reducer';
import { loadExpensesSuccess } from '../../store/expenses.actions';
import { Store } from '@ngrx/store';

import { ExpenseList } from './expense-list';

describe('ExpenseList', () => {
  let component: ExpenseList;
  let fixture: ComponentFixture<ExpenseList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseList],
      providers: [
        provideRouter([]),
        provideStore({ expenses: expensesReducer }),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpenseList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display expenses from the store', async () => {
    const store = TestBed.inject(Store);

    store.dispatch(loadExpensesSuccess({
      expenses: [
        { id: '1', description: 'Almuerzo', price: 15000, date: '2026-05-08', category: 'comida' },
        { id: '2', description: 'Bus', price: 3500, date: '2026-05-08', category: 'transporte' },
      ]
    }));

    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const rows = compiled.querySelectorAll('tbody tr');

    expect(rows.length).toBe(2);
    expect(rows[0].textContent).toContain('Almuerzo');
    expect(rows[1].textContent).toContain('Bus');
  });
});
