import { useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import type { QuoteScope } from '../../types/domain';
import { readGeminiKey } from './builderShared';
import { polishScopeWithAI } from '../../utils/services';

type Props = {
  scope: QuoteScope;
  onChange: (patch: Partial<QuoteScope>) => void;
};

export function ScopeDescriptionPanel({ scope, onChange }: Props) {
  const [polishingScope, setPolishingScope] = useState(false);

  const handlePolishCategoryScope = async () => {
    const geminiKey = readGeminiKey();
    if (!geminiKey && !scope.description.trim()) return;
    setPolishingScope(true);
    try {
      const currentText = scope.description || scope.categoryLabel;
      const result = await polishScopeWithAI(currentText, geminiKey || undefined);
      if (result.text !== currentText || (result as any).model) onChange({ description: result.text });
    } finally {
      setPolishingScope(false);
    }
  };

  const handleRegenerateScope = () => {
    onChange({
      description: `Complete ${scope.categoryLabel.toLowerCase()} works as required for this project, including all associated labour, materials, fit-off and testing.`,
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Category Scope Description</label>
        <div className="flex gap-1">
          <button type="button" onClick={handlePolishCategoryScope} disabled={polishingScope}
            title="Polish this category scope with AI"
            className="inline-flex items-center gap-1 rounded px-2 py-1 text-[10px] font-medium text-purple-700 hover:bg-purple-50 transition-colors disabled:opacity-50">
            <Sparkles className="h-3 w-3" /> {polishingScope ? 'Polishing...' : 'Polish'}
          </button>
          <button type="button" onClick={handleRegenerateScope} title="Reset to default scope template"
            className="inline-flex items-center gap-1 rounded px-2 py-1 text-[10px] font-medium text-slate-500 hover:bg-slate-100 transition-colors">
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>
      </div>
      <p className="text-[10px] text-slate-400 mb-2 leading-relaxed">
        This is the trade-specific scope for <strong>{scope.categoryLabel}</strong> only. It appears on the customer-facing document.
      </p>
      <textarea value={scope.description} onChange={(e) => onChange({ description: e.target.value })}
        className="mt-1 min-h-[160px] w-full rounded-lg border border-slate-300 px-3 py-3 text-sm leading-relaxed"
        placeholder={`Describe the scope for ${scope.categoryLabel} only...`} />
    </div>
  );
}