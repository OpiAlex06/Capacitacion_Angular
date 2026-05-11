import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideStore } from '@ngrx/store';

import { ExpenseEdit } from './expense-edit';

describe('ExpenseEdit', () => {
  let component: ExpenseEdit;
  let fixture: ComponentFixture<ExpenseEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseEdit],
      providers: [provideStore()],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpenseEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
