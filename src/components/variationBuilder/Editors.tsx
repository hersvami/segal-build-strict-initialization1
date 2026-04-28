import { useMemo, useState } from 'react';
import { Plus, Trash2, GripVertical, Layers3 } from 'lucide-react';
import type { QuoteScope, ParametricItem } from '../../types/domain';
import { formatCurrency } from '../../utils/helpers';
import { hasParametricUnits } from '../../utils/pricing/parametricUnits';
import { calcScopeTotal } from '../../utils/pricing/engine';
import { getCategoryById } from '../../utils/categories/extended';
import { EditableList } from './EditableList';
import { ParametricEditor } from './ParametricEditor';
import { CategoryQuestions } from './CategoryQuestions';
import type { TradeAnalysis } from '../../utils/ai/tradeAnalyser';
import { groupBoqByPhase, PHASE_LABELS, PHASE_ORDER } from './phaseGrouping';
import { DimensionModeInputs } from './DimensionModeInputs';
import { ScopeDescriptionPanel } from './ScopeDescriptionPanel';

export { PCItemEditor } from './PCItemEditor';
import { PCItemEditor } from './PCItemEditor';

type ScopeDetailProps = {
  scope: QuoteScope;
  index: number;
  tradeAnalysis?: TradeAnalysis;
  onChange: (next: QuoteScope) => void;
};

export function ScopeDetailEditor({ scope, index, tradeAnalysis, onChange }: ScopeDetailProps) {
  void tradeAnalysis;
  const [showAddStage, setShowAddStage] = useState(false);
  const [draft, setDraft] = useState({ name: '', trade: '', cost: 0, duration: 1 });
  const update = (patch: Partial<QuoteScope>) => onChange({ ...scope, ...patch });
  const total = calcScopeTotal(scope);
  const category = getCategoryById(scope.categoryId);
  const phaseGroups = useMemo(
    () => groupBoqByPhase(scope.categoryId, scope.stages, scope.parametricItems || []),
    [scope.categoryId, scope.parametricItems, scope.stages],
  );

  const setParametric = (items: ParametricItem[]) => update({ parametricItems: items });
  const handleRemoveStage = (i: number) => update({ stages: scope.stages.filter((_, idx) => idx !== i) });
  const updateStage = (i: number, patch: Partial<QuoteScope['stages'][number]>) => {
    const next = [...scope.stages];
    next[i] = { ...next[i], ...patch };
    update({ stages: next });
  };
  const handleAddStage = () => {
    if (!draft.name.trim()) return;
    update({ stages: [...scope.stages, { name: draft.name.trim(), trade: draft.trade.trim() || 'General', cost: draft.cost, duration: draft.duration, description: draft.name.trim(), status: 'not-started' as const }] });
    setDraft({ name: '', trade: '', cost: 0, duration: 1 });
    setShowAddStage(false);
  };

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 p-4">
      <Header index={index} label={scope.categoryLabel} total={total} />
      <ScopeDescriptionPanel scope={scope} onChange={update} />
      <CategoryQuestions scope={scope} onChange={onChange} />
      <DimensionModeInputs scope={scope} category={category} onChange={update} />
      {(category?.usesParametric || hasParametricUnits(scope.categoryId)) && <ParametricEditor categoryId={scope.categoryId} items={scope.parametricItems || []} onChange={setParametric} />}
      <PhaseBoq phaseGroups={phaseGroups} />
      <StageEditor scope={scope} showAddStage={showAddStage} draft={draft} setDraft={setDraft} setShowAddStage={setShowAddStage} onAddStage={handleAddStage} onRemoveStage={handleRemoveStage} onUpdateStage={updateStage} />
      <div className="grid gap-4 sm:grid-cols-2">
        <EditableList title="Inclusions" items={scope.inclusions} onChange={(v) => update({ inclusions: v })} color="emerald" icon="✓" />
        <EditableList title="Exclusions" items={scope.exclusions} onChange={(v) => update({ exclusions: v })} color="red" icon="✗" />
      </div>
      <PCItemEditor items={scope.pcItems} onChange={(v) => update({ pcItems: v })} />
    </div>
  );
}

function Header({ index, label, total }: { index: number; label: string; total: number }) {
  return <div className="flex items-center justify-between"><h3 className="flex items-center gap-2 font-semibold"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs text-white">{index + 1}</span>{label}</h3>{total > 0 && <span className="text-sm font-medium text-slate-500">Subtotal: {formatCurrency(total)}</span>}</div>;
}

function PhaseBoq({ phaseGroups }: { phaseGroups: ReturnType<typeof groupBoqByPhase> }) {
  if (!PHASE_ORDER.some((phase) => phaseGroups[phase].length > 0)) return null;
  return <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4"><div className="mb-3 flex items-center gap-2"><Layers3 className="h-4 w-4 text-indigo-700" /><h4 className="text-sm font-semibold text-indigo-900">Phase Grouped BoQ</h4></div><div className="space-y-3">{PHASE_ORDER.filter((phase) => phaseGroups[phase].length > 0).map((phase) => <PhaseGroup key={phase} label={PHASE_LABELS[phase]} items={phaseGroups[phase]} />)}</div></div>;
}

function PhaseGroup({ label, items }: { label: string; items: ReturnType<typeof groupBoqByPhase>[keyof ReturnType<typeof groupBoqByPhase>] }) {
  const total = items.reduce((sum, item) => sum + item.cost, 0);
  return <div className="rounded-lg border border-indigo-100 bg-white p-3"><div className="mb-2 flex items-center justify-between"><span className="text-xs font-semibold uppercase tracking-wide text-indigo-700">{label}</span><span className="text-xs font-medium text-indigo-900">{formatCurrency(total)}</span></div><div className="space-y-1.5">{items.map((item) => <div key={item.id} className="flex items-center justify-between gap-3 text-sm"><div className="min-w-0"><div className="font-medium text-slate-800">{item.label}</div><div className="text-xs text-slate-500">{item.trade} · {item.source === 'parametric' ? 'BoQ item' : 'Stage'}</div></div><span className="shrink-0 text-slate-700">{formatCurrency(item.cost)}</span></div>)}</div></div>;
}

function StageEditor({ scope, showAddStage, draft, setDraft, setShowAddStage, onAddStage, onRemoveStage, onUpdateStage }: {
  scope: QuoteScope;
  showAddStage: boolean;
  draft: { name: string; trade: string; cost: number; duration: number };
  setDraft: (value: { name: string; trade: string; cost: number; duration: number }) => void;
  setShowAddStage: (value: boolean) => void;
  onAddStage: () => void;
  onRemoveStage: (index: number) => void;
  onUpdateStage: (index: number, patch: Partial<QuoteScope['stages'][number]>) => void;
}) {
  return <div className="space-y-1"><h4 className="mb-2 text-sm font-medium text-slate-700">Stages / Trades ({scope.stages.length})</h4>{scope.stages.map((stage, i) => <div key={i} className="group flex items-center gap-2 rounded-lg bg-slate-50 p-2 text-sm"><GripVertical className="h-3 w-3 shrink-0 text-slate-300" /><input value={stage.name} onChange={(e) => onUpdateStage(i, { name: e.target.value, description: e.target.value })} className="min-w-0 flex-1 rounded border-0 bg-transparent px-1 py-0.5 font-medium text-slate-900 outline-none focus:bg-white focus:ring-1 focus:ring-blue-300" /><input value={stage.trade} onChange={(e) => onUpdateStage(i, { trade: e.target.value })} className="w-24 rounded border-0 bg-transparent px-1 py-0.5 text-xs text-slate-500 outline-none focus:bg-white focus:ring-1 focus:ring-blue-300" /><span className="text-xs text-slate-400">$</span><input type="number" value={stage.cost || 0} onChange={(e) => onUpdateStage(i, { cost: Number(e.target.value) })} className="w-20 rounded border-0 bg-transparent px-1 py-0.5 text-right outline-none focus:bg-white focus:ring-1 focus:ring-blue-300" /><button onClick={() => onRemoveStage(i)} className="rounded p-1 text-slate-300 opacity-0 transition-all hover:bg-red-50 hover:text-red-600 group-hover:opacity-100"><Trash2 className="h-3.5 w-3.5" /></button></div>)}{showAddStage ? <AddStage draft={draft} setDraft={setDraft} onAddStage={onAddStage} setShowAddStage={setShowAddStage} /> : <button onClick={() => setShowAddStage(true)} className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"><Plus className="h-3.5 w-3.5" /> Add custom stage</button>}</div>;
}

function AddStage({ draft, setDraft, onAddStage, setShowAddStage }: { draft: { name: string; trade: string; cost: number; duration: number }; setDraft: (value: { name: string; trade: string; cost: number; duration: number }) => void; onAddStage: () => void; setShowAddStage: (value: boolean) => void }) {
  return <div className="mt-2 space-y-2 rounded-lg border border-blue-200 bg-blue-50 p-3"><div className="grid grid-cols-2 gap-2"><input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="Stage name" className="rounded border border-slate-300 px-2 py-1 text-sm" /><input value={draft.trade} onChange={(e) => setDraft({ ...draft, trade: e.target.value })} placeholder="Trade" className="rounded border border-slate-300 px-2 py-1 text-sm" /></div><div className="flex gap-2"><button onClick={onAddStage} className="rounded bg-blue-600 px-3 py-1 text-xs font-medium text-white hover:bg-blue-700">Add Stage</button><button onClick={() => setShowAddStage(false)} className="rounded px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100">Cancel</button></div></div>;
}