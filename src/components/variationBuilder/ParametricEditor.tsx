import { useState } from 'react';
import { Plus, Trash2, Zap } from 'lucide-react';
import type { ParametricItem } from '../../types/domain';
import { getUnitsForCategory, getUnitById } from '../../utils/pricing/parametricUnits';
import { generateId, formatCurrency } from '../../utils/helpers';

type Props = {
  categoryId: string;
  items: ParametricItem[];
  onChange: (items: ParametricItem[]) => void;
};

export function ParametricEditor({ categoryId, items, onChange }: Props) {
  const available = getUnitsForCategory(categoryId);
  const [pickerOpen, setPickerOpen] = useState(false);

  if (available.length === 0) return null;

  const total = items.reduce((sum, it) => sum + (it.rate * it.quantity), 0);

  const addUnit = (unitId: string) => {
    const unit = getUnitById(unitId);
    if (!unit) return;
    const newItem: ParametricItem = {
      id: generateId(),
      unitId: unit.id,
      label: unit.label,
      unit: unit.unit,
      rate: unit.rate,
      quantity: unit.defaultQty ?? 1,
    };
    onChange([...items, newItem]);
    setPickerOpen(false);
  };

  const updateQty = (id: string, qty: number) => {
    onChange(items.map((it) => (it.id === id ? { ...it, quantity: Math.max(0, qty) } : it)));
  };

  const updateRate = (id: string, rate: number) => {
    onChange(items.map((it) => (it.id === id ? { ...it, rate: Math.max(0, rate) } : it)));
  };

  const remove = (id: string) => {
    onChange(items.filter((it) => it.id !== id));
  };

  return (
    <div className="rounded-xl border border-purple-200 bg-purple-50/40 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="flex items-center gap-2 font-semibold text-purple-900">
          <Zap className="h-4 w-4" /> Bill of Quantities (Unit Pricing)
        </h4>
        <span className="text-sm font-medium text-purple-700">
          {items.length} item{items.length === 1 ? '' : 's'} · {formatCurrency(total)}
        </span>
      </div>

      {items.length === 0 && !pickerOpen && (
        <p className="mb-3 text-sm text-purple-700/80">Add unit-priced items (per point / per metre / per item) for parametric pricing.</p>
      )}

      {items.length > 0 && (
        <div className="mb-3 overflow-hidden rounded-lg border border-purple-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-purple-100/60 text-xs uppercase text-purple-800">
              <tr>
                <th className="px-3 py-2 text-left">Item</th>
                <th className="px-2 py-2 text-right">Rate</th>
                <th className="px-2 py-2 text-center">Unit</th>
                <th className="px-2 py-2 text-center">Qty</th>
                <th className="px-2 py-2 text-right">Subtotal</th>
                <th className="w-8 px-1 py-2"></th>
              </tr>
            </thead>
            <tbody>
              {items.map((it) => {
                const unit = getUnitById(it.unitId);
                return (
                <tr key={it.id} className="border-t border-purple-100 align-top">
                  <td className="px-3 py-2 text-slate-800">
                    <div className="font-medium">{it.label}</div>
                    {unit?.complianceRef && (
                      <div className="text-[11px] text-purple-700">{unit.complianceRef}</div>
                    )}
                    {unit?.includes && unit.includes.length > 0 && (
                      <div className="mt-1 text-[11px] leading-snug text-emerald-700">
                        Includes: {unit.includes.slice(0, 3).join(', ')}
                      </div>
                    )}
                    {unit?.excludes && unit.excludes.length > 0 && (
                      <div className="text-[11px] leading-snug text-slate-500">
                        Excludes: {unit.excludes.slice(0, 2).join(', ')}
                      </div>
                    )}
                  </td>
                  <td className="px-2 py-2 text-right">
                    <input type="number" min={0} value={it.rate} onChange={(e) => updateRate(it.id, Number(e.target.value))} className="w-20 rounded border border-purple-200 px-2 py-1 text-right text-sm focus:ring-1 focus:ring-purple-300 outline-none" />
                  </td>
                  <td className="px-2 py-2 text-center text-xs text-slate-500">{it.unit}</td>
                  <td className="px-2 py-2 text-center">
                    <input type="number" min={0} step={it.unit === 'lm' || it.unit === 'm2' ? 0.1 : 1} value={it.quantity} onChange={(e) => updateQty(it.id, Number(e.target.value))} className="w-16 rounded border border-purple-200 px-2 py-1 text-center text-sm focus:ring-1 focus:ring-purple-300 outline-none" />
                  </td>
                  <td className="px-2 py-2 text-right font-medium text-slate-800">{formatCurrency(it.rate * it.quantity)}</td>
                  <td className="px-1 py-2 text-center">
                    <button onClick={() => remove(it.id)} className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600" aria-label="Remove item">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="space-y-2">
        <button onClick={() => setPickerOpen(!pickerOpen)} className="flex items-center gap-2 rounded-lg bg-purple-600 px-3 py-2 text-sm font-medium text-white hover:bg-purple-700 transition-colors shadow-sm">
          <Plus className="h-4 w-4" /> {pickerOpen ? 'Close Unit Picker' : 'Add Unit Item'}
        </button>
        {pickerOpen && (
          <div className="max-h-72 overflow-y-auto rounded-lg border border-purple-200 bg-white p-2 shadow-inner">
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {available.map((u) => (
                <button key={u.id} onClick={() => addUnit(u.id)} className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-left hover:border-purple-300 hover:bg-purple-50 transition-all">
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-900 truncate">{u.label}</div>
                    <div className="text-[10px] text-slate-500 font-mono">${u.rate}/{u.unit}</div>
                  </div>
                  <Plus className="h-3 w-3 text-purple-400" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
