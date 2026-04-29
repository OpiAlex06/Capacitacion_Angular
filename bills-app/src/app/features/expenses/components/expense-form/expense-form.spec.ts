import { render } from '@testing-library/angular';
import { ExpenseForm } from './expense-form';

describe('ExpenseForm', () => {
  it('renders the expense form fields correctly', async () => {
    const component = await render(ExpenseForm, {
      componentProperties: {
        expense: null,
      },
      imports: [],
    });

    expect(component.fixture.nativeElement.querySelector('label[for="description"]').textContent).toContain('Descripción');
    expect(component.fixture.nativeElement.querySelector('button[type="submit"]').textContent).toContain('Agregar');
  });
});
