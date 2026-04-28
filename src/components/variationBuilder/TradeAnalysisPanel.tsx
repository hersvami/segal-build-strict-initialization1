import { AlertCircle } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';
import type { TradeAnalysis } from '../../utils/ai/tradeAnalyser';
import { getTradeChainSuggestions } from '../../utils/pricing/tradeChain';

export type TradeAnalysisPanelProps = {
  tradeAnalyses: TradeAnalysis[];
  addedIds: string[];
  onAddScope: (categoryId: string) => void;
  onRemoveByCategory: (categoryId: string) => void;
  onAddAll: () => void;
  setSelectedCategoryId: (value: string) => void;
};

export function TradeAnalysisPanel({
  tradeAnalyses, addedIds, onAddScope, onRemoveByCategory, onAddAll, setSelectedCategoryId,
}: TradeAnalysisPanelProps) {
  if (tradeAnalyses.length === 0) return null;

  const pending = tradeAnalyses.filter((t) => !addedIds.includes(t.categoryId));
  const added = tradeAnalyses.filter((t) => addedIds.includes(t.categoryId));
  const knownIds = [...new Set([...addedIds, ...tradeAnalyses.map((t) => t.categoryId)])];
  const chainSuggestions = tradeAnalyses.flatMap((trade) =>
    getTradeChainSuggestions(trade.categoryId, knownIds).map((suggestion) => ({
      ...suggestion,
      fromLabel: trade.label,
    })),
  );
  const uniqueChainSuggestions = chainSuggestions.filter(
    (suggestion, index, all) => all.findIndex((s) => s.categoryId === suggestion.categoryId) === index,
  );

  return (
    <div className="space-y-3 rounded-xl border border-blue-200 bg-blue-50 p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-blue-900">
          {tradeAnalyses.length} Trade{tradeAnalyses.length !== 1 ? 's' : ''} Detected
        </h3>
        {(pending.length + uniqueChainSuggestions.length) > 0 && (
          <button type="button" onClick={() => {
            onAddAll();
            uniqueChainSuggestions.forEach((suggestion) => onAddScope(suggestion.categoryId));
          }}
            className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700">
            Add All {pending.length + uniqueChainSuggestions.length} Trades
          </button>
        )}
      </div>

      <div className="space-y-2">
        {tradeAnalyses.map((trade) => {
          const isAdded = addedIds.includes(trade.categoryId);
          const itemCount = trade.items.length;
          const previewItems = trade.items.slice(0, 3).map((i) => i.label).join(', ');
          const moreCount = itemCount - 3;

          return (
            <div key={trade.categoryId}
              className={`flex items-center justify-between rounded-lg border px-3 py-2.5 ${
                isAdded ? 'border-emerald-200 bg-emerald-50' : 'border-white bg-white shadow-sm'
              }`}>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm text-slate-900">{trade.label}</span>
                  <span className={`rounded-full px-1.5 py-0.5 text-xs font-medium ${
                    trade.confidence >= 0.8 ? 'bg-green-100 text-green-700' :
                    trade.confidence >= 0.5 ? 'bg-amber-100 text-amber-700' :
                    'bg-slate-100 text-slate-600'
                  }`}>
                    {Math.round(trade.confidence * 100)}%
                  </span>
                  {itemCount > 0 && (
                    <span className="text-xs text-slate-500">
                      {itemCount} items · {formatCurrency(trade.subtotal)}
                    </span>
                  )}
                </div>
                {trade.tradeScope && (
                  <p className="mt-0.5 text-xs text-slate-600 line-clamp-2">{trade.tradeScope}</p>
                )}
                {previewItems && (
                  <p className="mt-0.5 text-xs text-slate-500 truncate">
                    {previewItems}{moreCount > 0 ? ` +${moreCount} more` : ''}
                  </p>
                )}
                {itemCount === 0 && (
                  <p className="mt-0.5 text-xs text-slate-400">No key — fill quantities in Details step</p>
                )}
              </div>
              <div className="ml-3 shrink-0">
                {isAdded ? (
                  <button type="button" onClick={() => onRemoveByCategory(trade.categoryId)}
                    className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-100">
                    Remove
                  </button>
                ) : (
                  <button type="button" onClick={() => { setSelectedCategoryId(trade.categoryId); onAddScope(trade.categoryId); }}
                    className="rounded-lg bg-blue-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-blue-700">
                    Add
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {added.length > 0 && (
        <p className="text-xs text-emerald-700">
          ✓ {added.length} trade{added.length !== 1 ? 's' : ''} added — edit quantities in Details step
        </p>
      )}

      {uniqueChainSuggestions.length > 0 && (
        <div className="space-y-2 rounded-lg border border-indigo-200 bg-indigo-50 p-3">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-indigo-800">
            Related trade chain suggestions
          </h4>
          {uniqueChainSuggestions.map((suggestion) => (
            <div key={suggestion.categoryId} className="flex items-start justify-between gap-3 rounded-lg bg-white p-2 text-xs">
              <div>
                <div className="font-medium text-slate-900">{suggestion.label}</div>
                <p className="mt-0.5 text-slate-500">
                  {suggestion.relation} trade from {suggestion.fromLabel}: {suggestion.reason}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategoryId(suggestion.categoryId);
                  onAddScope(suggestion.categoryId);
                }}
                className="shrink-0 rounded-lg bg-indigo-600 px-2.5 py-1 font-medium text-white hover:bg-indigo-700"
              >
                Add
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="rounded-lg border border-dashed border-blue-200 bg-white/70 px-3 py-2 text-xs text-blue-800">
        <div className="flex items-start gap-2">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>Room templates (Bathroom, Kitchen, etc.) are not auto-detected — add manually if needed for planning notes only.</span>
        </div>
      </div>
    </div>
  );
}
