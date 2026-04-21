import {
  calculateNetBalances,
  simplifyDebts,
  calculateSettlements,
} from '@/lib/debtCalculator';
import { Participant, Expense } from '@/lib/types';

const alice: Participant = { id: 'alice', name: 'Alice' };
const bob: Participant = { id: 'bob', name: 'Bob' };
const carol: Participant = { id: 'carol', name: 'Carol' };

describe('calculateNetBalances', () => {
  it('returns zero balances when there are no expenses', () => {
    const balances = calculateNetBalances([alice, bob], []);
    expect(balances.get('alice')).toBe(0);
    expect(balances.get('bob')).toBe(0);
  });

  it('computes correct balance for a simple two-person expense', () => {
    const expense: Expense = { id: 'e1', description: 'Dinner', amount: 30, payerId: 'alice' };
    const balances = calculateNetBalances([alice, bob], [expense]);
    expect(balances.get('alice')).toBeCloseTo(15);
    expect(balances.get('bob')).toBeCloseTo(-15);
  });

  it('accumulates balances across multiple expenses', () => {
    const e1: Expense = { id: 'e1', description: 'Lunch', amount: 30, payerId: 'alice' };
    const e2: Expense = { id: 'e2', description: 'Taxi', amount: 20, payerId: 'bob' };
    const balances = calculateNetBalances([alice, bob], [e1, e2]);
    expect(balances.get('alice')).toBeCloseTo(5);
    expect(balances.get('bob')).toBeCloseTo(-5);
  });
});

describe('simplifyDebts', () => {
  it('produces one settlement for a two-person debt', () => {
    const balances = new Map([
      ['alice', 15],
      ['bob', -15],
    ]);
    const settlements = simplifyDebts([alice, bob], balances);
    expect(settlements).toHaveLength(1);
    expect(settlements[0]).toMatchObject({
      fromId: 'bob',
      toId: 'alice',
      amount: 15,
    });
  });

  it('produces two settlements for three-person case where one paid everything', () => {
    const expense: Expense = { id: 'e1', description: 'Hotel', amount: 90, payerId: 'alice' };
    const balances = calculateNetBalances([alice, bob, carol], [expense]);
    const settlements = simplifyDebts([alice, bob, carol], balances);
    expect(settlements).toHaveLength(2);
    const fromNames = settlements.map((s) => s.fromName).sort();
    expect(fromNames).toEqual(['Bob', 'Carol']);
    settlements.forEach((s) => expect(s.amount).toBe(30));
  });

  it('returns empty list when all balances are zero', () => {
    const balances = new Map([
      ['alice', 0],
      ['bob', 0],
    ]);
    expect(simplifyDebts([alice, bob], balances)).toHaveLength(0);
  });
});

describe('calculateSettlements', () => {
  it('returns empty array when no expenses', () => {
    expect(calculateSettlements([alice, bob], [])).toHaveLength(0);
  });

  it('returns empty array when no participants', () => {
    const expense: Expense = { id: 'e1', description: 'Food', amount: 10, payerId: 'alice' };
    expect(calculateSettlements([], [expense])).toHaveLength(0);
  });

  it('rounds settlement amounts to two decimal places', () => {
    const expense: Expense = { id: 'e1', description: 'Coffee', amount: 10, payerId: 'alice' };
    const settlements = calculateSettlements([alice, bob, carol], [expense]);
    settlements.forEach((s) => {
      const decimals = s.amount.toString().split('.')[1]?.length ?? 0;
      expect(decimals).toBeLessThanOrEqual(2);
    });
  });
});
