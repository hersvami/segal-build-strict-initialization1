import type { QuoteScope } from '../../types/domain';
import type { WorkCategory } from '../../utils/categories/types';
import { DimensionInput } from './DimensionInput';

type Props = {
  scope: QuoteScope;
  category?: WorkCategory;
  onChange: (patch: Partial<QuoteScope>) => void;
};

const modeMeta: Record<string, { label: string; icon: string; desc: string }> = {
  area: { label: 'Area (m²)', icon: '▬', desc: 'Width × Length for area calculations' },
  linear: { label: 'Linear (lm)', icon: '↔', desc: 'Length measurement for linear pricing' },
  wall: { label: 'Wall (m²)', icon: '▯', desc: 'Perimeter × Height for wall area' },
  room: { label: 'Room (m²)', icon: '▣', desc: 'Room dimensions for assembly notes' },
  item: { label: 'Item (ea)', icon: '●', desc: 'Per-item count for unit pricing' },
  roof: { label: 'Roof (m²)', icon: '△', desc: 'Plan area adjusted by pitch' },
  none: { label: 'None', icon: '—', desc: 'No dimensions required' },
};

export function DimensionModeInputs({ scope, category, onChange }: Props) {
  if (!category) return null;
  const mode = category.dimensionMode;
  const dims = scope.dimensions;
  const meta = modeMeta[mode] || modeMeta.none;
  const upd = (patch: Partial<typeof dims>) => onChange({ dimensions: { ...dims, ...patch } });
  const updAnswer = (key: string, value: string) => onChange({ answers: { ...scope.answers, [key]: value } });

  if (mode === 'none') return <ModeShell meta={meta} />;

  return (
    <ModeShell meta={meta}>
      <div className="grid grid-cols-3 gap-3">
        {mode === 'area' && <AreaInputs dims={dims} upd={upd} />}
        {mode === 'linear' && <DimensionInput label="Length (lm)" value={dims.width} onChange={(v) => upd({ width: v })} />}
        {mode === 'wall' && <WallInputs dims={dims} upd={upd} />}
        {mode === 'room' && <RoomInputs dims={dims} upd={upd} />}
        {mode === 'roof' && <RoofInputs scope={scope} dims={dims} upd={upd} updAnswer={updAnswer} />}
        {mode === 'item' && <DimensionInput label="Quantity" value={dims.width || 1} onChange={(v) => upd({ width: v })} />}
      </div>
    </ModeShell>
  );
}

function ModeShell({ meta, children }: { meta: { label: string; icon: string; desc: string }; children?: React.ReactNode }) {
  return <div className="rounded-lg border border-slate-200 bg-slate-50 p-3"><div className="flex items-center gap-2 mb-3 text-xs text-slate-500"><span className="text-base">{meta.icon}</span><span className="font-semibold">{meta.label}</span><span className="text-slate-400">- {meta.desc}</span></div>{children}</div>;
}

function AreaInputs({ dims, upd }: { dims: QuoteScope['dimensions']; upd: (p: Partial<QuoteScope['dimensions']>) => void }) {
  return <><DimensionInput label="Width (m)" value={dims.width} onChange={(v) => upd({ width: v })} /><DimensionInput label="Length (m)" value={dims.length} onChange={(v) => upd({ length: v })} />{dims.width > 0 && dims.length > 0 && <div className="flex items-end text-sm font-medium text-slate-700 pb-2">Area: {(dims.width * dims.length).toFixed(1)} m²</div>}</>;
}

function WallInputs({ dims, upd }: { dims: QuoteScope['dimensions']; upd: (p: Partial<QuoteScope['dimensions']>) => void }) {
  return <><DimensionInput label="Perimeter (lm)" value={dims.width} onChange={(v) => upd({ width: v })} /><DimensionInput label="Height (m)" value={dims.height} onChange={(v) => upd({ height: v })} />{dims.width > 0 && dims.height > 0 && <div className="flex items-end text-sm font-medium text-slate-700 pb-2">Wall area: {(dims.width * dims.height).toFixed(1)} m²</div>}</>;
}

function RoomInputs({ dims, upd }: { dims: QuoteScope['dimensions']; upd: (p: Partial<QuoteScope['dimensions']>) => void }) {
  return <><DimensionInput label="Width (m)" value={dims.width} onChange={(v) => upd({ width: v })} /><DimensionInput label="Length (m)" value={dims.length} onChange={(v) => upd({ length: v })} /><DimensionInput label="Height (m)" value={dims.height} onChange={(v) => upd({ height: v })} />{dims.width > 0 && dims.length > 0 && <div className="text-sm font-medium text-slate-700 pb-2 col-span-3">Floor: {(dims.width * dims.length).toFixed(1)} m² · Walls: {(2 * (dims.width + dims.length) * dims.height).toFixed(1)} m²</div>}</>;
}

function RoofInputs({ scope, dims, upd, updAnswer }: { scope: QuoteScope; dims: QuoteScope['dimensions']; upd: (p: Partial<QuoteScope['dimensions']>) => void; updAnswer: (k: string, v: string) => void }) {
  const pitchDeg = parseFloat(scope.answers?.roof_pitch || '0');
  const planArea = dims.width * dims.length;
  const slopeFactor = pitchDeg > 0 ? 1 / Math.cos(pitchDeg * (Math.PI / 180)) : 1;
  return <><div className="col-span-3 flex flex-wrap gap-3"><DimensionInput label="Width (m)" value={dims.width} onChange={(v) => upd({ width: v })} /><DimensionInput label="Length (m)" value={dims.length} onChange={(v) => upd({ length: v })} /><RoofSelect label="Roof Pitch" value={scope.answers?.roof_pitch || '0'} onChange={(v) => updAnswer('roof_pitch', v)} options={['0','5','10','15','22.5','30','35','45']} /><RoofSelect label="Roof Material" value={scope.answers?.roof_material || ''} onChange={(v) => updAnswer('roof_material', v)} options={['','colorbond','terracotta','concrete','zinc','slate','metal-deck','membrane','corrugated']} /><RoofSelect label="Roof Condition" value={scope.answers?.roof_condition || ''} onChange={(v) => updAnswer('roof_condition', v)} options={['','new','recover','strip']} /></div>{planArea > 0 && <div className="text-sm font-medium text-slate-700 pb-2 col-span-3">Plan area: {planArea.toFixed(1)} m² · Roof surface: {(planArea * slopeFactor).toFixed(1)} m²</div>}</>;
}

function RoofSelect({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return <div className="flex-1 min-w-0" style={{ minWidth: 130 }}><label className="text-[10px] font-semibold uppercase text-slate-500 mb-1 block tracking-wider">{label}</label><select value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-100 outline-none shadow-sm">{options.map((o) => <option key={o} value={o}>{o || 'Select...'}</option>)}</select></div>;
}