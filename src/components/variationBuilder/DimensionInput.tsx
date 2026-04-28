type Props = {
  label: string;
  value: number;
  onChange: (v: number) => void;
};

export function DimensionInput({ label, value, onChange }: Props) {
  return (
    <div className="flex-1 min-w-0">
      <label className="text-[10px] font-semibold uppercase text-slate-500 mb-1 block tracking-wider">{label}</label>
      <input
        type="number"
        step="0.01"
        value={value || ''}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        placeholder="0.00"
        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-mono focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all shadow-sm"
      />
    </div>
  );
}
