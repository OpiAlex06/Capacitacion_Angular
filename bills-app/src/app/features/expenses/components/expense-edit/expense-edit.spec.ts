import { render } from '@testing-library/angular';
import { ExpenseEdit } from './expense-edit';

describe('ExpenseEdit', () => {
  it('should render the edit component', async () => {
    const component = await render(ExpenseEdit, {
      componentProperties: {
        expense: null,
      },
      imports: [],
    });

    expect(component.fixture.nativeElement.querySelector('h3').textContent).toContain('Editar Gasto');
  });
});
