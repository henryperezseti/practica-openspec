'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAppContext } from '@/context/AppContext';

export default function ExpensesPage() {
  const { participants, expenses, dispatch } = useAppContext();
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [payerId, setPayerId] = useState('');
  const [errors, setErrors] = useState<{ description?: string; amount?: string; payer?: string }>(
    {}
  );

  function validate(): boolean {
    const next: typeof errors = {};
    if (!description.trim()) next.description = 'La descripción es obligatoria.';
    const parsed = parseFloat(amount);
    if (!amount || isNaN(parsed) || parsed <= 0) next.amount = 'El monto debe ser mayor a 0.';
    if (!payerId) next.payer = 'Selecciona quién pagó.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function addExpense() {
    if (!validate()) return;
    dispatch({
      type: 'ADD_EXPENSE',
      expense: {
        id: crypto.randomUUID(),
        description: description.trim(),
        amount: parseFloat(parseFloat(amount).toFixed(2)),
        payerId,
      },
    });
    setDescription('');
    setAmount('');
    setPayerId('');
    setErrors({});
  }

  const payerName = (id: string) => participants.find((p) => p.id === id)?.name ?? id;

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-6 text-2xl font-bold">SplitEasy — Agregar gastos</h1>

      <div className="mb-6 space-y-3">
        <div>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Descripción del gasto"
            aria-label="Descripción del gasto"
            className="w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.description && (
            <p role="alert" className="mt-1 text-sm text-red-600">
              {errors.description}
            </p>
          )}
        </div>

        <div>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Monto"
            aria-label="Monto"
            min="0.01"
            step="0.01"
            className="w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.amount && (
            <p role="alert" className="mt-1 text-sm text-red-600">
              {errors.amount}
            </p>
          )}
        </div>

        <div>
          <select
            value={payerId}
            onChange={(e) => setPayerId(e.target.value)}
            aria-label="Quién pagó"
            className="w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">¿Quién pagó?</option>
            {participants.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          {errors.payer && (
            <p role="alert" className="mt-1 text-sm text-red-600">
              {errors.payer}
            </p>
          )}
        </div>

        <button
          onClick={addExpense}
          className="w-full rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Agregar gasto
        </button>
      </div>

      {expenses.length > 0 && (
        <ul className="mb-6 space-y-2">
          {expenses.map((e) => (
            <li
              key={e.id}
              className="flex items-center justify-between rounded border px-3 py-2"
            >
              <div>
                <span className="font-medium">{e.description}</span>
                <span className="ml-2 text-gray-500">
                  ${e.amount.toFixed(2)} — pagado por {payerName(e.payerId)}
                </span>
              </div>
              <button
                onClick={() => dispatch({ type: 'DELETE_EXPENSE', id: e.id })}
                className="text-sm text-red-500 hover:text-red-700"
                aria-label={`Eliminar ${e.description}`}
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}

      <Link
        href="/summary"
        className="block w-full rounded bg-green-600 px-4 py-2 text-center text-white hover:bg-green-700"
      >
        Ver resumen
      </Link>
    </main>
  );
}
