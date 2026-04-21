'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';
import { MIN_PARTICIPANTS } from '@/lib/types';

export default function GroupPage() {
  const { participants, expenses, dispatch } = useAppContext();
  const [nameInput, setNameInput] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const hasExpenses = expenses.length > 0;

  function addParticipant() {
    const trimmed = nameInput.trim();
    if (!trimmed) {
      setError('El nombre no puede estar vacío.');
      return;
    }
    const duplicate = participants.some(
      (p) => p.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (duplicate) {
      setError(`"${trimmed}" ya está en el grupo.`);
      return;
    }
    dispatch({
      type: 'ADD_PARTICIPANT',
      participant: { id: crypto.randomUUID(), name: trimmed },
    });
    setNameInput('');
    setError('');
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') addParticipant();
  }

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-6 text-2xl font-bold">SplitEasy — Crear grupo</h1>

      <div className="mb-4 flex gap-2">
        <input
          type="text"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Nombre del participante"
          className="flex-1 rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="Nombre del participante"
        />
        <button
          onClick={addParticipant}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Agregar
        </button>
      </div>

      {error && (
        <p role="alert" className="mb-4 text-sm text-red-600">
          {error}
        </p>
      )}

      {participants.length > 0 && (
        <ul className="mb-6 space-y-2">
          {participants.map((p) => (
            <li key={p.id} className="flex items-center justify-between rounded border px-3 py-2">
              <span>{p.name}</span>
              {!hasExpenses && (
                <button
                  onClick={() => dispatch({ type: 'REMOVE_PARTICIPANT', id: p.id })}
                  className="text-sm text-red-500 hover:text-red-700"
                  aria-label={`Eliminar ${p.name}`}
                >
                  Eliminar
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      <button
        onClick={() => router.push('/expenses')}
        disabled={participants.length < MIN_PARTICIPANTS}
        className="w-full rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Siguiente: Agregar gastos
      </button>
    </main>
  );
}
