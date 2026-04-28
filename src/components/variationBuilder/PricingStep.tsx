import type { ProjectBaseline, QuoteScope } from '../../types/domain';
import { formatCurrency } from '../../utils/helpers';
import { calcScopeTotal } from '../../utils/pricing/engine';
import { getProjectReviewFlags, reviewSummary, type ReviewFlag } from '../../utils/pricing/reviewFlags';

type Props = {
  scopes: QuoteScope[];
  setScopes: (scopes: QuoteScope[]) => void;
  ohPct: number;
  setOhPct: (v: number) => void;
  profitPct: number;
  setProfitPct: (v: number) => void;
  contingencyPct: number;
  setContingencyPct: (v: number) => void;
  baseline: ProjectBaseline;
};

export function PricingStep({ scopes, setScopes, ohPct, setOhPct, profitPct, setProfitPct, contingencyPct, setContingencyPct, baseline }: Props) {
  const reviewFlags = getProjectReviewFlags(scopes, baseline);
  const summary = reviewSummary(reviewFlags);
  const updateStageCost = (scopeIdx: number, stageIdx: number, cost: number) => {
    const next = [...scopes];
    const stages = [...next[scopeIdx].stages];
    stages[stageIdx] = { ...stages[stageIdx], cost };
    next[scopeIdx] = { ...next[scopeIdx], stages };
    setScopes(next);
  };

  const updateStageNote = (scopeIdx: number, stageIdx: number, note: string) => {
    const next = [...scopes];
    const stages = [...next[scopeIdx].stages];
    stages[stageIdx] = { ...stages[stageIdx], rateOverrideNote: note.trim() || undefined };
    next[scopeIdx] = { ...next[scopeIdx], stages };
    setScopes(next);
  };

  const rawTotal = scopes.reduce((sum, s) => sum + calcScopeTotal(s), 0);
  const ohAmount = rawTotal * (ohPct / 100);
  const profitAmount = (rawTotal + ohAmount) * (profitPct / 100);
  const contingencyAmount = (rawTotal + ohAmount + profitAmount) * (contingencyPct / 100);
  const subtotalExclGst = rawTotal + ohAmount + profitAmount + contingencyAmount;
  const gst = subtotalExclGst * 0.1;
  const total = subtotalExclGst + gst;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-slate-900">Pricing & Items</h3>
        <p className="text-sm text-slate-500 mt-1">Review and adjust trade costs, overhead, profit and contingency.</p>
      </div>

      <ReviewFlagsPanel flags={reviewFlags} critical={summary.critical} warning={summary.warning} />

      {/* Trade costs per scope */}
      <div className="space-y-4">
        {scopes.map((scope, si) => {
          const scopeTotal = calcScopeTotal(scope);
          return (
            <div key={scope.id} className="rounded-xl border border-slate-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-slate-900">{scope.categoryLabel}</h4>
                <span className="text-sm font-medium text-slate-500">{formatCurrency(scopeTotal)}</span>
              </div>
              <div className="space-y-2">
                {scope.stages.map((stage, ti) => (
                  <div key={ti} className="flex items-center gap-3 text-sm">
                    <span className="flex-1 text-slate-600">{stage.name}</span>
                    <span className="text-xs text-slate-400">{stage.trade}</span>
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-slate-400">$</span>
                      <input
                        type="number"
                        value={stage.cost || 0}
                        onChange={(e) => updateStageCost(si, ti, Number(e.target.value))}
                        className="w-24 rounded border border-slate-200 px-2 py-1 text-right text-sm"
                      />
                    </div>
                    <input
                      value={stage.rateOverrideNote || ''}
                      onChange={(e) => updateStageNote(si, ti, e.target.value)}
                      placeholder="Override note"
                      className="flex-1 min-w-0 rounded border border-slate-200 px-2 py-1 text-xs text-slate-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Markup controls */}
      <div className="rounded-xl border border-slate-200 p-4 space-y-4">
        <h4 className="font-medium text-slate-900">Markup</h4>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="text-xs text-slate-500">Overhead %</label>
            <input type="number" value={ohPct} onChange={(e) => setOhPct(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="text-xs text-slate-500">Profit %</label>
            <input type="number" value={profitPct} onChange={(e) => setProfitPct(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="text-xs text-slate-500">Contingency %</label>
            <input type="number" value={contingencyPct} onChange={(e) => setContingencyPct(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 space-y-2 text-sm">
        <div className="flex justify-between"><span className="text-slate-600">Trade Cost</span><span className="font-medium">{formatCurrency(rawTotal)}</span></div>
        <div className="flex justify-between"><span className="text-slate-600">Overhead ({ohPct}%)</span><span className="font-medium">{formatCurrency(ohAmount)}</span></div>
        <div className="flex justify-between"><span className="text-slate-600">Profit ({profitPct}%)</span><span className="font-medium">{formatCurrency(profitAmount)}</span></div>
        <div className="flex justify-between"><span className="text-slate-600">Contingency ({contingencyPct}%)</span><span className="font-medium">{formatCurrency(contingencyAmount)}</span></div>
        <hr className="border-blue-200" />
        <div className="flex justify-between"><span className="text-slate-600">Subtotal (excl. GST)</span><span className="font-medium">{formatCurrency(subtotalExclGst)}</span></div>
        <div className="flex justify-between"><span className="text-slate-600">GST (10%)</span><span className="font-medium">{formatCurrency(gst)}</span></div>
        <hr className="border-blue-200" />
        <div className="flex justify-between text-base"><span className="font-bold text-slate-900">Total (incl. GST)</span><span className="font-bold text-blue-700">{formatCurrency(total)}</span></div>
      </div>
    </div>
  );
}

function ReviewFlagsPanel({ flags, critical, warning }: { flags: ReviewFlag[]; critical: number; warning: number }) {
  if (flags.length === 0) {
    return <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">No estimator review flags detected for the current scopes.</div>;
  }

  const tone = critical > 0 ? 'border-red-200 bg-red-50 text-red-900' : 'border-amber-200 bg-amber-50 text-amber-900';
  return (
    <div className={`rounded-xl border p-4 ${tone}`}>
      <div className="mb-3 flex items-center justify-between">
        <h4 className="font-semibold">Estimator Review Flags</h4>
        <span className="text-xs font-medium">{critical} critical · {warning} warning</span>
      </div>
      <div className="space-y-2">
        {flags.map((flag) => (
          <div key={flag.id} className="rounded-lg bg-white/70 p-3 text-sm">
            <div className="font-semibold">{flag.label}</div>
            <div className="mt-0.5 text-xs opacity-80">{flag.reason}</div>
            <div className="mt-1 text-xs font-medium">Action: {flag.action}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
