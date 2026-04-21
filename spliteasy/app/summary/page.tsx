'use client';

import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';
import { calculateSettlements } from '@/lib/debtCalculator';
import { generateTextSummary, generatePDF } from '@/lib/exportUtils';

export default function SummaryPage() {
  const { participants, expenses, dispatch } = useAppContext();
  const router = useRouter();
  const settlements = calculateSettlements(participants, expenses);
  const hasContent = expenses.length > 0;

  function downloadText() {
    const text = generateTextSummary(participants, expenses, settlements);
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'spliteasy-summary.txt';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-6 text-2xl font-bold">SplitEasy — Resumen</h1>

      <section className="mb-6">
        <h2 className="mb-2 text-lg font-semibold">Liquidaciones</h2>
        {settlements.length === 0 ? (
          <p className="text-gray-500">No hay pagos pendientes.</p>
        ) : (
          <ul className="space-y-2">
            {settlements.map((s, i) => (
              <li key={i} className="rounded border px-3 py-2">
                {s.fromName} le debe ${s.amount.toFixed(2)} a {s.toName}
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="mb-4 flex gap-3">
        <button
          onClick={downloadText}
          disabled={!hasContent}
          className="flex-1 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Exportar como texto
        </button>
        <button
          onClick={() => generatePDF(participants, expenses, settlements)}
          disabled={!hasContent}
          className="flex-1 rounded bg-purple-600 px-4 py-2 text-white hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Exportar como PDF
        </button>
      </div>

      <button
        onClick={() => { dispatch({ type: 'RESET' }); router.push('/'); }}
        className="w-full rounded border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100"
      >
        Nueva sesión
      </button>
    </main>
  );
}
