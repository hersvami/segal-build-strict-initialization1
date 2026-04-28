import { useState } from 'react';
import type { Variation } from '../../types/domain';
import { formatCurrency } from '../../utils/helpers';
import { getProjectReviewFlags, reviewSummary } from '../../utils/pricing/reviewFlags';

type Props = {
  variation: Variation;
  onUpdate: (variation: Variation) => void;
};

export function BuilderView({ variation, onUpdate }: Props) {
  const [note, setNote] = useState('');
  const reviewFlags = getProjectReviewFlags(variation.scopes, variation.baseline);
  const flagsSummary = reviewSummary(reviewFlags);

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

      {reviewFlags.length > 0 && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
          <div className="font-semibold">Estimator Review Flags ({flagsSummary.critical} critical, {flagsSummary.warning} warning)</div>
          <div className="mt-2 space-y-1">
            {reviewFlags.slice(0, 5).map((flag) => (
              <div key={flag.id} className="text-xs">
                <span className="font-medium">{flag.label}:</span> {flag.action}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Scopes */}
      <div className="space-y-2">
        <h4 className="text-sm font-semibold text-slate-700">Scopes</h4>
        {variation.scopes.map((scope) => (
          <div key={scope.id} className="rounded-lg border border-slate-200 p-3 text-sm">
            <div className="font-medium text-slate-900">{scope.categoryLabel}</div>
            <p className="text-slate-500 text-xs mt-1">{scope.description?.slice(0, 150)}</p>
            {scope.stages.some(s => s.rateOverrideNote) && (
              <div className="mt-2 text-xs text-amber-700">
                Rate overrides: {scope.stages.filter(s => s.rateOverrideNote).map(s => `${s.name}: ${s.rateOverrideNote}`).join(', ')}
              </div>
            )}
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
