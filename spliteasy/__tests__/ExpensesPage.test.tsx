import { render, screen, fireEvent } from '@testing-library/react';
import { AppProvider } from '@/context/AppContext';
import ExpensesPage from '@/app/expenses/page';
import { Participant } from '@/lib/types';

jest.mock('next/navigation', () => ({ useRouter: () => ({ push: jest.fn() }) }));

const alice: Participant = { id: 'alice', name: 'Alice' };
const bob: Participant = { id: 'bob', name: 'Bob' };

function renderWithParticipants(participants = [alice, bob]) {
  return render(
    <AppProvider initialState={{ participants, expenses: [] }}>
      <ExpensesPage />
    </AppProvider>
  );
}

describe('ExpensesPage — validation', () => {
  it('shows validation errors when submitting empty form', () => {
    renderWithParticipants();
    fireEvent.click(screen.getByText('Agregar gasto'));
    const alerts = screen.getAllByRole('alert');
    expect(alerts.length).toBeGreaterThanOrEqual(2);
  });

  it('shows error for zero amount', () => {
    renderWithParticipants();
    fireEvent.change(screen.getByLabelText('Monto'), { target: { value: '0' } });
    fireEvent.click(screen.getByText('Agregar gasto'));
    expect(screen.getByText('El monto debe ser mayor a 0.')).toBeInTheDocument();
  });

  it('shows error for negative amount', () => {
    renderWithParticipants();
    fireEvent.change(screen.getByLabelText('Monto'), { target: { value: '-5' } });
    fireEvent.click(screen.getByText('Agregar gasto'));
    expect(screen.getByText('El monto debe ser mayor a 0.')).toBeInTheDocument();
  });

  it('shows error when no payer selected', () => {
    renderWithParticipants();
    fireEvent.change(screen.getByLabelText('Descripción del gasto'), { target: { value: 'Cena' } });
    fireEvent.change(screen.getByLabelText('Monto'), { target: { value: '30' } });
    fireEvent.click(screen.getByText('Agregar gasto'));
    expect(screen.getByText('Selecciona quién pagó.')).toBeInTheDocument();
  });
});

describe('ExpensesPage — add and delete expense', () => {
  it('adds a valid expense and shows it in the list', () => {
    renderWithParticipants();
    fireEvent.change(screen.getByLabelText('Descripción del gasto'), { target: { value: 'Cena' } });
    fireEvent.change(screen.getByLabelText('Monto'), { target: { value: '30' } });
    fireEvent.change(screen.getByLabelText('Quién pagó'), { target: { value: 'alice' } });
    fireEvent.click(screen.getByText('Agregar gasto'));
    expect(screen.getByText('Cena')).toBeInTheDocument();
    expect(screen.getByText(/\$30\.00/)).toBeInTheDocument();
    expect(screen.getByText(/pagado por Alice/)).toBeInTheDocument();
  });

  it('resets form fields after successful add', () => {
    renderWithParticipants();
    fireEvent.change(screen.getByLabelText('Descripción del gasto'), { target: { value: 'Taxi' } });
    fireEvent.change(screen.getByLabelText('Monto'), { target: { value: '20' } });
    fireEvent.change(screen.getByLabelText('Quién pagó'), { target: { value: 'bob' } });
    fireEvent.click(screen.getByText('Agregar gasto'));
    expect(screen.getByLabelText('Descripción del gasto')).toHaveValue('');
    expect(screen.getByLabelText('Monto')).toHaveValue(null);
  });

  it('deletes an expense when delete button is clicked', () => {
    renderWithParticipants();
    fireEvent.change(screen.getByLabelText('Descripción del gasto'), { target: { value: 'Almuerzo' } });
    fireEvent.change(screen.getByLabelText('Monto'), { target: { value: '15' } });
    fireEvent.change(screen.getByLabelText('Quién pagó'), { target: { value: 'alice' } });
    fireEvent.click(screen.getByText('Agregar gasto'));
    expect(screen.getByText('Almuerzo')).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText('Eliminar Almuerzo'));
    expect(screen.queryByText('Almuerzo')).not.toBeInTheDocument();
  });

  it('Ver resumen link is present', () => {
    renderWithParticipants();
    expect(screen.getByText('Ver resumen')).toBeInTheDocument();
  });
});
