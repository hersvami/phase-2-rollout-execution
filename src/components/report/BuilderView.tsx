import { useState } from 'react';
import type { Variation, ChangeLogEntry } from '../../types/domain';
import { formatCurrency } from '../../utils/helpers';

type Props = {
  variation: Variation;
  onUpdate: (variation: Variation) => void;
};

export function BuilderView({ variation, onUpdate }: Props) {
  const [note, setNote] = useState('');

  const handleStatusChange = (status: Variation['status']) => {
    const now = new Date().toISOString();
    onUpdate({
      ...variation,
      status,
      updatedAt: now,
      changeLog: [
        ...variation.changeLog,
        { id: crypto.randomUUID(), action: `status-${status}`, timestamp: now, user: 'Builder', details: `Status changed to ${status}` },
      ],
    });
  };

  const handleAddNote = () => {
    if (!note.trim()) return;
    const now = new Date().toISOString();
    onUpdate({
      ...variation,
      updatedAt: now,
      internalNotes: [...(variation.internalNotes || []), note.trim()],
      changeLog: [
        ...variation.changeLog,
        { id: crypto.randomUUID(), action: 'note-added', timestamp: now, user: 'Builder', details: note.trim() },
      ],
    });
    setNote('');
  };

  return (
    <div className="space-y-4">
      {/* Status actions */}
      <div className="flex flex-wrap gap-2">
        {variation.status === 'draft' && (
          <button onClick={() => handleStatusChange('sent')} className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700">Mark as Sent</button>
        )}
        {variation.status === 'sent' && (
          <>
            <button onClick={() => handleStatusChange('approved')} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700">Mark Approved</button>
            <button className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-amber-700">Request Revised Quote</button>
          </>
        )}
      </div>

      {/* Cost breakdown */}
      <div className="rounded-lg bg-slate-50 p-3 text-sm space-y-1">
        <div className="flex justify-between"><span>Trade Cost</span><span className="font-medium">{formatCurrency(variation.pricing.tradeCost)}</span></div>
        <div className="flex justify-between"><span>Overhead</span><span>{formatCurrency(variation.pricing.overhead)}</span></div>
        <div className="flex justify-between"><span>Profit</span><span>{formatCurrency(variation.pricing.profit)}</span></div>
        <div className="flex justify-between"><span>GST</span><span>{formatCurrency(variation.pricing.gst)}</span></div>
        <hr className="border-slate-200" />
        <div className="flex justify-between font-bold"><span>Total</span><span>{formatCurrency(variation.pricing.total)}</span></div>
      </div>

      {/* Scopes */}
      <div className="space-y-2">
        <h4 className="text-sm font-semibold text-slate-700">Scopes</h4>
        {variation.scopes.map((scope) => (
          <div key={scope.id} className="rounded-lg border border-slate-200 p-3 text-sm">
            <div className="font-medium text-slate-900">{scope.categoryLabel}</div>
            <p className="text-slate-500 text-xs mt-1">{scope.description?.slice(0, 150)}</p>
          </div>
        ))}
      </div>

      {/* Change log */}
      <div className="space-y-2">
        <h4 className="text-sm font-semibold text-slate-700">Action Log</h4>
        <div className="space-y-1">
          {variation.changeLog.map((entry) => (
            <div key={entry.id} className="flex items-start gap-2 text-xs">
              <span className="text-slate-400 shrink-0">{new Date(entry.timestamp).toLocaleDateString()}</span>
              <span className="text-slate-600">{entry.details}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Add note */}
      <div className="flex gap-2">
        <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add internal note…" className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        <button onClick={handleAddNote} disabled={!note.trim()} className="rounded-lg bg-slate-700 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50">Add Note</button>
      </div>
    </div>
  );
}
