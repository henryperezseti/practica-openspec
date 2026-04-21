import { Participant, Expense, Settlement, ROUNDING_PRECISION } from './types';

function round(value: number): number {
  return Math.round(value * 10 ** ROUNDING_PRECISION) / 10 ** ROUNDING_PRECISION;
}

export function calculateNetBalances(
  participants: Participant[],
  expenses: Expense[]
): Map<string, number> {
  const balances = new Map<string, number>(participants.map((p) => [p.id, 0]));

  for (const expense of expenses) {
    const share = expense.amount / participants.length;
    for (const participant of participants) {
      const current = balances.get(participant.id) ?? 0;
      if (participant.id === expense.payerId) {
        balances.set(participant.id, current + expense.amount - share);
      } else {
        balances.set(participant.id, current - share);
      }
    }
  }

  return balances;
}

export function simplifyDebts(
  participants: Participant[],
  balances: Map<string, number>
): Settlement[] {
  const credits: { id: string; name: string; amount: number }[] = [];
  const debts: { id: string; name: string; amount: number }[] = [];

  for (const participant of participants) {
    const balance = round(balances.get(participant.id) ?? 0);
    if (balance > 0) credits.push({ id: participant.id, name: participant.name, amount: balance });
    if (balance < 0) debts.push({ id: participant.id, name: participant.name, amount: -balance });
  }

  const settlements: Settlement[] = [];

  while (credits.length > 0 && debts.length > 0) {
    credits.sort((a, b) => b.amount - a.amount);
    debts.sort((a, b) => b.amount - a.amount);

    const creditor = credits[0];
    const debtor = debts[0];
    const transferAmount = round(Math.min(creditor.amount, debtor.amount));

    settlements.push({
      fromId: debtor.id,
      fromName: debtor.name,
      toId: creditor.id,
      toName: creditor.name,
      amount: transferAmount,
    });

    creditor.amount = round(creditor.amount - transferAmount);
    debtor.amount = round(debtor.amount - transferAmount);

    if (creditor.amount === 0) credits.shift();
    if (debtor.amount === 0) debts.shift();
  }

  return settlements;
}

export function calculateSettlements(
  participants: Participant[],
  expenses: Expense[]
): Settlement[] {
  if (participants.length === 0 || expenses.length === 0) return [];
  const balances = calculateNetBalances(participants, expenses);
  return simplifyDebts(participants, balances);
}
