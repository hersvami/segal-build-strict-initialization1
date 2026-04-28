import { useMemo } from 'react';
import { getCategoryById } from '../../utils/categories/extended';

type Props = {
  categoryId: string;
  onClose: () => void;
};

export function CategoryInfoPanel({ categoryId, onClose }: Props) {
  const category = useMemo(() => getCategoryById(categoryId), [categoryId]);
  if (!category) return null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-lg max-w-sm">
      <div className="flex items-start justify-between mb-3 border-b border-slate-100 pb-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900">{category.icon} {category.label}</h3>
          <span className="inline-block mt-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
            {category.group} · {category.archetype || 'generic'}
          </span>
        </div>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100">
          <span className="sr-only">Close</span>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
        {category.stages && category.stages.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold uppercase text-slate-500 mb-2 tracking-wide">Priced Stages</h4>
            <div className="space-y-1.5">
              {category.stages.map((stage, i) => (
                <div key={i} className="flex justify-between text-xs items-center p-1.5 rounded bg-slate-50 border border-slate-100">
                  <span className="text-slate-700 font-medium">{stage.name}</span>
                  <span className="text-blue-600 font-mono">${stage.rate}/{stage.unit}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {category.pcItems && category.pcItems.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold uppercase text-slate-500 mb-2 tracking-wide">PC Items (Allowances)</h4>
            <div className="space-y-1.5">
              {category.pcItems.map((item, i) => (
                <div key={i} className="flex justify-between text-xs items-center p-1.5 rounded bg-amber-50/50 border border-amber-100">
                  <span className="text-slate-700">{item.description}</span>
                  <span className="text-amber-700 font-mono">{item.allowance ? `$${item.allowance}` : 'TBD'}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {category.inclusions && category.inclusions.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold uppercase text-emerald-600 mb-2 tracking-wide">Standard Inclusions</h4>
            <ul className="list-none space-y-1">
              {category.inclusions.map((item, i) => (
                <li key={i} className="text-xs text-slate-600 flex gap-2">
                  <span className="text-emerald-500 flex-shrink-0">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {category.exclusions && category.exclusions.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold uppercase text-red-500 mb-2 tracking-wide">Exclusions</h4>
            <ul className="list-none space-y-1">
              {category.exclusions.map((item, i) => (
                <li key={i} className="text-xs text-slate-600 flex gap-2">
                  <span className="text-red-400 flex-shrink-0">✗</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
