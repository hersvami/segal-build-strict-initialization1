
import type { ProjectBaseline, QuoteScope, QuotePricing, Variation } from '../../types/domain';
import type { TradeAnalysis } from '../../utils/ai/tradeAnalyser';
import { BaselineStep } from './BaselineStep';
import { ScopeStep } from './ScopeStep';
import { ScopeDetailEditor } from './Editors';
import { PricingStep } from './PricingStep';
import { CustomerView } from '../report/CustomerView';
import { type Step } from './builderShared';
import { getCompanyById } from '../../constants/companies';

type Props = {
  step: Step;
  documentType: 'quote' | 'variation';
  baseline: ProjectBaseline;
  rawTradeCost: number;
  scopeInput: string;
  setScopeInput: (v: string) => void;
  selectedCategoryId: string;
  setSelectedCategoryId: (v: string) => void;
  tradeAnalyses: TradeAnalysis[];
  isAnalysing: boolean;
  analysisFallback: boolean;
  showCategoryBrowser: boolean;
  setShowCategoryBrowser: (v: boolean) => void;
  groupedCategories: Record<string, any[]>;
  scopes: QuoteScope[];
  geminiKey: string;
  setGeminiKey: (v: string) => void;
  apiPolishing: boolean;
  varRefQuote: string;
  setVarRefQuote: (v: string) => void;
  varReason: string;
  setVarReason: (v: string) => void;
  approvedQuotes: Variation[];
  lastAiModel: string;
  recogniseFeedback: string;
  keyRestored: boolean;
  pricing: QuotePricing;
  ohPct: number;
  setOhPct: (v: number) => void;
  profitPct: number;
  setProfitPct: (v: number) => void;
  contingencyPct: number;
  setContingencyPct: (v: number) => void;
  setBaseline: (v: ProjectBaseline) => void;
  setScopes: (v: QuoteScope[] | ((prev: QuoteScope[]) => QuoteScope[])) => void;
  onScopeChange: (i: number, next: QuoteScope) => void;
  onRecognise: () => void;
  onPolish: () => Promise<void>;
  onAddScope: (cid: string) => void;
  onAddAll: () => void;
};

export function BuilderStepContent(props: Props) {
  const {
    step, documentType, baseline, scopeInput, setScopeInput, selectedCategoryId,
    setSelectedCategoryId, tradeAnalyses, isAnalysing, analysisFallback,
    showCategoryBrowser, setShowCategoryBrowser, groupedCategories, scopes,
    geminiKey, setGeminiKey, apiPolishing, varRefQuote, setVarRefQuote,
    varReason, setVarReason, approvedQuotes, lastAiModel, recogniseFeedback,
    keyRestored, pricing, ohPct, setOhPct, profitPct, setProfitPct,
    contingencyPct, setContingencyPct, setBaseline, setScopes,
    onScopeChange, onRecognise, onPolish, onAddScope, onAddAll
  } = props;

  const currentScopeIdx = scopes.findIndex(s => s.categoryId === selectedCategoryId);
  const currentScope = currentScopeIdx >= 0 ? scopes[currentScopeIdx] : scopes[0];

  switch (step) {
    case 'baseline':
      return <BaselineStep baseline={baseline} onChange={setBaseline} previewTradeCost={0} />;
    case 'scope':
      return (
        <ScopeStep
          documentType={documentType} scopeInput={scopeInput} setScopeInput={setScopeInput}
          selectedCategoryId={selectedCategoryId} setSelectedCategoryId={setSelectedCategoryId}
          tradeAnalyses={tradeAnalyses} isAnalysing={isAnalysing} analysisFallback={analysisFallback}
          showCategoryBrowser={showCategoryBrowser} setShowCategoryBrowser={setShowCategoryBrowser}
          groupedCategories={groupedCategories} scopes={scopes} geminiKey={geminiKey}
          setGeminiKey={setGeminiKey} apiPolishing={apiPolishing} varRefQuote={varRefQuote}
          setVarRefQuote={setVarRefQuote} varReason={varReason} setVarReason={setVarReason}
          approvedQuotes={approvedQuotes} lastAiModel={lastAiModel} recogniseFeedback={recogniseFeedback}
          keyRestored={keyRestored} onRecognise={onRecognise} onPolish={onPolish}
          onAddScope={onAddScope} onRemoveScope={(i) => setScopes(prev => prev.filter((_, idx) => idx !== i))}
          onAddAll={onAddAll}
        />
      );
    case 'details':
      return (
        <div className="space-y-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {scopes.map(s => (
              <button key={s.categoryId} onClick={() => setSelectedCategoryId(s.categoryId)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  s.categoryId === selectedCategoryId ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}>
                {s.categoryLabel}
              </button>
            ))}
          </div>
          {currentScope && (
            <ScopeDetailEditor
              index={currentScopeIdx}
              scope={currentScope}
              onChange={(next) => onScopeChange(currentScopeIdx, next)}
            />
          )}
        </div>
      );
    case 'pricing':
      return (
        <PricingStep
          scopes={scopes} setScopes={setScopes} ohPct={ohPct} setOhPct={setOhPct}
          profitPct={profitPct} setProfitPct={setProfitPct} contingencyPct={contingencyPct}
          setContingencyPct={setContingencyPct} baseline={baseline}
        />
      );
    case 'review':
      return (
        <div className="space-y-6">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
            <h3 className="text-sm font-semibold text-blue-900 mb-1">Final Review</h3>
            <p className="text-xs text-blue-700">Preview the document exactly as your customer will see it.</p>
          </div>
          <CustomerView
            variation={{
              id: 'preview', title: documentType === 'quote' ? 'Quotation' : 'Variation',
              description: '', status: 'draft', documentType, scopes, pricing,
              changeLog: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
              internalNotes: [],
            } as Variation}
            project={{ name: 'Preview', address: '123 Site Address', customer: { name: 'Client Name', email: 'client@example.com', phone: '' } } as any}
            company={getCompanyById('segal-build')}
          />
        </div>
      );
    default:
      return null;
  }
}
