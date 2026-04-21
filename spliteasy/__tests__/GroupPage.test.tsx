import { render, screen, fireEvent } from '@testing-library/react';
import { AppProvider } from '@/context/AppContext';
import GroupPage from '@/app/page';

const mockPush = jest.fn();
jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush }),
}));

function renderGroupPage() {
  return render(
    <AppProvider>
      <GroupPage />
    </AppProvider>
  );
}

describe('GroupPage', () => {
  beforeEach(() => mockPush.mockClear());

  it('shows error for empty name submission', () => {
    renderGroupPage();
    fireEvent.click(screen.getByText('Agregar'));
    expect(screen.getByRole('alert')).toHaveTextContent('El nombre no puede estar vacío.');
  });

  it('shows error for duplicate name (case-insensitive)', () => {
    renderGroupPage();
    const input = screen.getByLabelText('Nombre del participante');
    fireEvent.change(input, { target: { value: 'Alice' } });
    fireEvent.click(screen.getByText('Agregar'));
    fireEvent.change(input, { target: { value: 'alice' } });
    fireEvent.click(screen.getByText('Agregar'));
    expect(screen.getByRole('alert')).toHaveTextContent('alice');
  });

  it('adds a participant and clears the input', () => {
    renderGroupPage();
    const input = screen.getByLabelText('Nombre del participante');
    fireEvent.change(input, { target: { value: 'Alice' } });
    fireEvent.click(screen.getByText('Agregar'));
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(input).toHaveValue('');
  });

  it('Next button is disabled with fewer than 2 participants', () => {
    renderGroupPage();
    const button = screen.getByText('Siguiente: Agregar gastos');
    expect(button).toBeDisabled();

    const input = screen.getByLabelText('Nombre del participante');
    fireEvent.change(input, { target: { value: 'Alice' } });
    fireEvent.click(screen.getByText('Agregar'));
    expect(button).toBeDisabled();
  });

  it('Next button is enabled with 2 or more participants and navigates', () => {
    renderGroupPage();
    const input = screen.getByLabelText('Nombre del participante');
    const button = screen.getByText('Siguiente: Agregar gastos');

    fireEvent.change(input, { target: { value: 'Alice' } });
    fireEvent.click(screen.getByText('Agregar'));
    fireEvent.change(input, { target: { value: 'Bob' } });
    fireEvent.click(screen.getByText('Agregar'));

    expect(button).not.toBeDisabled();
    fireEvent.click(button);
    expect(mockPush).toHaveBeenCalledWith('/expenses');
  });

  it('adds participant on Enter key', () => {
    renderGroupPage();
    const input = screen.getByLabelText('Nombre del participante');
    fireEvent.change(input, { target: { value: 'Carol' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getByText('Carol')).toBeInTheDocument();
  });
});
