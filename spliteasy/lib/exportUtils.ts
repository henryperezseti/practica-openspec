import { Participant, Expense, Settlement } from './types';

export function generateTextSummary(
  participants: Participant[],
  expenses: Expense[],
  settlements: Settlement[]
): string {
  const payerName = (id: string) => participants.find((p) => p.id === id)?.name ?? id;

  const lines: string[] = [
    'SplitEasy — Resumen de gastos',
    '==============================',
    '',
    'Participantes:',
    ...participants.map((p) => `  - ${p.name}`),
    '',
    'Gastos:',
    ...expenses.map((e) => `  - ${e.description}: $${e.amount.toFixed(2)} (pagado por ${payerName(e.payerId)})`),
    '',
    'Liquidaciones:',
  ];

  if (settlements.length === 0) {
    lines.push('  No hay pagos pendientes.');
  } else {
    lines.push(...settlements.map((s) => `  - ${s.fromName} le debe $${s.amount.toFixed(2)} a ${s.toName}`));
  }

  return lines.join('\n');
}

export async function generatePDF(
  participants: Participant[],
  expenses: Expense[],
  settlements: Settlement[]
): Promise<void> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF();

  const payerName = (id: string) => participants.find((p) => p.id === id)?.name ?? id;

  let y = 20;
  const lineHeight = 8;
  const margin = 20;

  function addLine(text: string, bold = false) {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.text(text, margin, y);
    y += lineHeight;
  }

  addLine('SplitEasy — Expense Summary', true);
  y += 4;

  addLine('Participants:', true);
  participants.forEach((p) => addLine(`  - ${p.name}`));
  y += 4;

  addLine('Expenses:', true);
  expenses.forEach((e) =>
    addLine(`  - ${e.description}: $${e.amount.toFixed(2)} (paid by ${payerName(e.payerId)})`)
  );
  y += 4;

  addLine('Settlements:', true);
  if (settlements.length === 0) {
    addLine('  No payments needed.');
  } else {
    settlements.forEach((s) =>
      addLine(`  - ${s.fromName} owes ${s.toName} $${s.amount.toFixed(2)}`)
    );
  }

  doc.save('spliteasy-summary.pdf');
}
