import { generateTextSummary } from '@/lib/exportUtils';
import { Participant, Expense, Settlement } from '@/lib/types';

const participants: Participant[] = [
  { id: 'alice', name: 'Alice' },
  { id: 'bob', name: 'Bob' },
];

const expenses: Expense[] = [
  { id: 'e1', description: 'Dinner', amount: 30, payerId: 'alice' },
];

const settlements: Settlement[] = [
  { fromId: 'bob', fromName: 'Bob', toId: 'alice', toName: 'Alice', amount: 15 },
];

describe('generateTextSummary', () => {
  it('includes the app title', () => {
    const text = generateTextSummary(participants, expenses, settlements);
    expect(text).toContain('SplitEasy');
  });

  it('lists all participants', () => {
    const text = generateTextSummary(participants, expenses, settlements);
    expect(text).toContain('Alice');
    expect(text).toContain('Bob');
  });

  it('includes each expense with description, amount, and payer', () => {
    const text = generateTextSummary(participants, expenses, settlements);
    expect(text).toContain('Dinner');
    expect(text).toContain('$30.00');
    expect(text).toContain('pagado por Alice');
  });

  it('includes each settlement', () => {
    const text = generateTextSummary(participants, expenses, settlements);
    expect(text).toContain('Bob le debe $15.00 a Alice');
  });

  it('shows "No hay pagos pendientes" when settlements are empty', () => {
    const text = generateTextSummary(participants, expenses, []);
    expect(text).toContain('No hay pagos pendientes.');
  });
});
