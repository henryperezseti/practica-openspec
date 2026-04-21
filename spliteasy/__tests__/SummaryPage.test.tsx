import { render, screen, fireEvent } from '@testing-library/react';
import { AppProvider } from '@/context/AppContext';
import SummaryPage from '@/app/summary/page';
import { Participant, Expense } from '@/lib/types';

const mockPush = jest.fn();
jest.mock('next/navigation', () => ({ useRouter: () => ({ push: mockPush }) }));

const alice: Participant = { id: 'alice', name: 'Alice' };
const bob: Participant = { id: 'bob', name: 'Bob' };

const dinnerExpense: Expense = {
  id: 'e1',
  description: 'Dinner',
  amount: 30,
  payerId: 'alice',
};

global.URL.createObjectURL = jest.fn(() => 'blob:mock');
global.URL.revokeObjectURL = jest.fn();

const mockAnchorClick = jest.fn();
const originalCreateElement = document.createElement.bind(document);
jest.spyOn(document, 'createElement').mockImplementation((tag: string) => {
  if (tag === 'a') {
    const el = originalCreateElement('a');
    el.click = mockAnchorClick;
    return el;
  }
  return originalCreateElement(tag);
});

jest.mock('@/lib/exportUtils', () => ({
  generateTextSummary: jest.fn(() => 'summary text'),
  generatePDF: jest.fn(() => Promise.resolve()),
}));

function renderSummary(
  participants = [alice, bob],
  expenses: Expense[] = []
) {
  return render(
    <AppProvider initialState={{ participants, expenses }}>
      <SummaryPage />
    </AppProvider>
  );
}

describe('SummaryPage', () => {
  it('shows "No hay pagos pendientes" when there are no expenses', () => {
    renderSummary();
    expect(screen.getByText('No hay pagos pendientes.')).toBeInTheDocument();
  });

  it('export buttons are disabled when no expenses exist', () => {
    renderSummary();
    expect(screen.getByText('Exportar como texto')).toBeDisabled();
    expect(screen.getByText('Exportar como PDF')).toBeDisabled();
  });

  it('shows settlements when expenses exist', () => {
    renderSummary([alice, bob], [dinnerExpense]);
    expect(screen.getByText(/Bob le debe \$15\.00 a Alice/)).toBeInTheDocument();
  });

  it('export buttons are enabled when expenses exist', () => {
    renderSummary([alice, bob], [dinnerExpense]);
    expect(screen.getByText('Exportar como texto')).not.toBeDisabled();
    expect(screen.getByText('Exportar como PDF')).not.toBeDisabled();
  });

  it('clicking Export as Text triggers a download', () => {
    renderSummary([alice, bob], [dinnerExpense]);
    fireEvent.click(screen.getByText('Exportar como texto'));
    expect(mockAnchorClick).toHaveBeenCalled();
  });

  it('clicking Export as PDF calls generatePDF', async () => {
    const { generatePDF } = await import('@/lib/exportUtils');
    renderSummary([alice, bob], [dinnerExpense]);
    fireEvent.click(screen.getByText('Exportar como PDF'));
    expect(generatePDF).toHaveBeenCalled();
  });

  it('Nueva sesión clears state and navigates to home', () => {
    renderSummary([alice, bob], [dinnerExpense]);
    expect(screen.getByText(/Bob le debe/)).toBeInTheDocument();
    fireEvent.click(screen.getByText('Nueva sesión'));
    expect(screen.getByText('No hay pagos pendientes.')).toBeInTheDocument();
    expect(mockPush).toHaveBeenCalledWith('/');
  });
});
