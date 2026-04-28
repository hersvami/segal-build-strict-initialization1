import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { PCItem } from '../../types/domain';
import { formatCurrency, generateId } from '../../utils/helpers';

type Props = {
  items: PCItem[];
  onChange: (items: PCItem[]) => void;
};

export function PCItemEditor({ items, onChange }: Props) {
  const [showAdd, setShowAdd] = useState(false);
  const [draft, setDraft] = useState({ description: '', allowance: 0, unit: 'item' });

  const update = (index: number, patch: Partial<PCItem>) => {
    const next = [...items];
    next[index] = { ...next[index], ...patch };
    onChange(next);
  };

  const remove = (index: number) => onChange(items.filter((_, i) => i !== index));

  const add = () => {
    if (!draft.description.trim()) return;
    onChange([...items, { id: generateId(), description: draft.description.trim(), allowance: draft.allowance, unit: draft.unit }]);
    setDraft({ description: '', allowance: 0, unit: 'item' });
    setShowAdd(false);
  };

  const total = items.reduce((sum, it) => sum + (it.allowance || 0), 0);

  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3 border-b border-amber-100 pb-2">
        <h4 className="font-semibold text-amber-900">PC Items (Prime Cost)</h4>
        <span className="text-xs font-bold text-amber-700 uppercase tracking-tighter">{items.length} item{items.length === 1 ? '' : 's'} · {formatCurrency(total)}</span>
      </div>

      {items.length > 0 && (
        <div className="mb-3 space-y-2">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-2 rounded-lg bg-white border border-amber-200 p-2 text-sm shadow-inner">
              <input
                value={item.description}
                onChange={(e) => update(i, { description: e.target.value })}
                className="flex-1 min-w-0 rounded border-0 bg-transparent px-1 py-0.5 outline-none focus:bg-amber-50 focus:ring-1 focus:ring-amber-300 transition-colors"
                placeholder="Item name"
              />
              <span className="text-xs text-slate-400">$</span>
              <input
                type="number"
                value={item.allowance || ''}
                onChange={(e) => update(i, { allowance: Number(e.target.value) })}
                className="w-20 rounded border-0 bg-transparent px-1 py-0.5 text-right outline-none focus:bg-amber-50 focus:ring-1 focus:ring-amber-300 font-mono transition-colors"
                placeholder="0"
              />
              <span className="text-xs text-slate-400">/{item.unit}</span>
              <button onClick={() => remove(i)} className="rounded p-1 text-slate-400 hover:text-red-600 transition-colors" aria-label="Remove PC item">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {showAdd ? (
        <div className="space-y-3 rounded-lg border border-amber-300 bg-amber-50 p-4 shadow-inner">
          <div>
            <label className="text-xs font-medium text-slate-600 mb-1 block">Description</label>
            <input
              value={draft.description}
              onChange={(e) => setDraft({ ...draft, description: e.target.value })}
              placeholder="e.g. Bathroom Mirror"
              className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:ring-2 focus:ring-amber-200 outline-none"
              autoFocus
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-600 mb-1 block">Allowance ($)</label>
              <input type="number" value={draft.allowance || ''} onChange={(e) => setDraft({ ...draft, allowance: Number(e.target.value) })} className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-mono focus:ring-2 focus:ring-amber-200 outline-none" placeholder="0" />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 mb-1 block">Unit</label>
              <select value={draft.unit} onChange={(e) => setDraft({ ...draft, unit: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:ring-2 focus:ring-amber-200 outline-none">
                <option value="item">Item</option>
                <option value="lm">Lineal metre</option>
                <option value="m2">Square metre</option>
                <option value="set">Set</option>
              </select>
            </div>
          </div>
          <div className="flex gap-2 pt-1">
            <button onClick={add} disabled={!draft.description.trim()} className="flex items-center gap-1.5 rounded-lg bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-700 disabled:opacity-50 shadow-sm transition-colors">
              <Plus className="h-3.5 w-3.5" /> Add PC Item
            </button>
            <button onClick={() => setShowAdd(false)} className="rounded-lg px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 transition-colors">Cancel</button>
          </div>
        </div>
      ) : (
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800 transition-colors p-1 rounded hover:bg-amber-100/50">
          <Plus className="h-4 w-4" /> Add PC Item
        </button>
      )}
    </div>
  );
}
