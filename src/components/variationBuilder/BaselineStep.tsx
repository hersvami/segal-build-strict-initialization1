import { AlertCircle, Ruler, Layers, Home, Info } from 'lucide-react';
import type { ProjectBaseline } from '../../types/domain';
import { formatCurrency } from '../../utils/helpers';
import { describeBaseline } from '../../utils/pricing/baselineMultipliers';

type Props = {
  baseline: ProjectBaseline;
  onChange: (v: ProjectBaseline) => void;
  previewTradeCost: number;
};

export function BaselineStep({ baseline, onChange, previewTradeCost }: Props) {
  const set = (patch: Partial<ProjectBaseline>) => onChange({ ...baseline, ...patch });
  const num = (e: React.ChangeEvent<HTMLInputElement>) => Math.max(0, Number(e.target.value) || 0);

  const heightOption = [2.4, 2.7, 3.0].includes(baseline.ceilingHeightM) 
    ? baseline.ceilingHeightM 
    : 'custom';

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold text-slate-900">Project Baseline</h3>
        <div className="mt-2 flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>Enter the area and default ceiling height for the quoted works only (for example: 6m² bathroom, 24m² garage conversion), not the whole house.</p>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-4">
          <label className="block space-y-1">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <Ruler className="h-4 w-4 text-slate-400" />
              Total Floor Area (m²)
            </div>
            <input 
              type="number" 
              value={baseline.totalAreaM2 || ''} 
              onChange={(e) => set({ totalAreaM2: num(e) })} 
              placeholder="e.g. 120" 
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none" 
            />
          </label>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <Layers className="h-4 w-4 text-slate-400" />
              Storeys
            </div>
            <div className="flex gap-2">
              {(['single', 'double', 'multi'] as const).map((s) => (
                <button key={s} onClick={() => set({ storeys: s })}
                  className={`flex-1 rounded-lg border py-2 text-xs font-medium transition-colors ${
                    baseline.storeys === s ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <Home className="h-4 w-4 text-slate-400" />
              Ceiling Height
            </div>
            <div className="flex gap-2">
              {[2.4, 2.7, 3.0].map((h) => (
                <button key={h} onClick={() => set({ ceilingHeightM: h })}
                  className={`flex-1 rounded-lg border py-2 text-xs font-medium transition-colors ${
                    baseline.ceilingHeightM === h ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}>
                  {h}m
                </button>
              ))}
              <button onClick={() => set({ ceilingHeightM: baseline.ceilingHeightM === 2.4 ? 2.41 : baseline.ceilingHeightM })}
                className={`flex-1 rounded-lg border py-2 text-xs font-medium transition-colors ${
                  heightOption === 'custom' ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }`}>
                Custom
              </button>
            </div>
            {heightOption === 'custom' && (
              <input type="number" step="0.1" value={baseline.ceilingHeightM} onChange={(e) => set({ ceilingHeightM: num(e) })}
                className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none" />
            )}
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <Info className="h-4 w-4 text-slate-400" />
              Site Access
            </div>
            <div className="flex gap-2">
              {(['easy', 'moderate', 'difficult'] as const).map((a) => (
                <button key={a} onClick={() => set({ siteAccess: a })}
                  className={`flex-1 rounded-lg border py-2 text-xs font-medium transition-colors ${
                    baseline.siteAccess === a ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}>
                  {a.charAt(0).toUpperCase() + a.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-xs text-slate-500 uppercase font-semibold tracking-wider mb-2">Summary</p>
        <p className="text-sm text-slate-700">Baseline: <span className="font-semibold">{describeBaseline(baseline)}</span></p>
        {previewTradeCost > 0 && (
          <p className="mt-1 text-sm text-slate-500 italic">Trade cost before baseline adjustment: {formatCurrency(previewTradeCost)}</p>
        )}
      </div>
    </div>
  );
}
