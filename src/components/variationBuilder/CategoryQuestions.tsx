import type { QuoteScope } from '../../types/domain';
import { getCategoryById } from '../../utils/categories/extended';
import { checkPricingReadiness, getContextualEstimatorQuestions, getGenericEstimatorQuestions, inferEstimatorContext } from '../../utils/pricing/estimatorEngine';

type Props = {
  scope: QuoteScope;
  onChange: (next: QuoteScope) => void;
};

export function CategoryQuestions({ scope, onChange }: Props) {
  const category = getCategoryById(scope.categoryId);
  if (!category) return null;

  const hasStaticQuestions = category.questions && category.questions.length > 0;
  const estimatorQuestions = getGenericEstimatorQuestions(
    category.archetype,
    category.dimensionMode,
    category.usesParametric
  );
  const contextualQuestions = getContextualEstimatorQuestions(
    category.id,
    inferEstimatorContext(scope.builderNotes || scope.description)
  );
  const allEstimatorQuestions = [...estimatorQuestions, ...contextualQuestions]
    .filter((q, index, all) => all.findIndex((candidate) => candidate.id === q.id) === index)
    .filter((q) => !category.questions.some((staticQ) => staticQ.id === q.id || staticQ.label === q.label));

  if (!hasStaticQuestions && allEstimatorQuestions.length === 0) return null;

  const answers = scope.questionAnswers || [];
  const getAnswer = (questionId: string) => answers.find(a => a.questionId === questionId)?.answer || '';

  const setAnswer = (questionId: string, answer: string) => {
    const next = answers.filter(a => a.questionId !== questionId);
    if (answer) next.push({ questionId, answer });
    onChange({ ...scope, questionAnswers: next });
  };

  const readiness = checkPricingReadiness(category.dimensionMode, 
    Object.fromEntries(answers.map(a => [a.questionId, a.answer]))
  );

  return (
    <div className="rounded-lg border border-blue-200 bg-blue-50/50 p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-semibold uppercase text-blue-700 tracking-wider">Details & Estimator Inputs</h4>
        {!readiness.ready && (
          <span className="text-[10px] font-medium text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
            Needs: {readiness.missing.join(', ')}
          </span>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {/* Static category-specific questions */}
        {category.questions.map((q) => {
          if (q.dependsOn) {
            const depAnswer = getAnswer(q.dependsOn.questionId);
            if (!q.dependsOn.values.includes(depAnswer)) return null;
          }
          const current = getAnswer(q.id);
          return (
            <div key={q.id}>
              <label className="text-xs font-medium text-slate-600 mb-1 block">{q.label}</label>
              {q.type === 'select' && q.options ? (
                <select value={current} onChange={(e) => setAnswer(q.id, e.target.value)}
                  className="w-full rounded-lg border border-blue-300 px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-200 outline-none">
                  <option value="">Select...</option>
                  {q.options.map((opt) => (<option key={opt} value={opt}>{opt}</option>))}
                </select>
              ) : (
                <input type={q.type === 'number' ? 'number' : 'text'} value={current}
                  onChange={(e) => setAnswer(q.id, e.target.value)} placeholder="Type answer..."
                  className="w-full rounded-lg border border-blue-300 px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-200 outline-none" />
              )}
            </div>
          );
        })}

        {/* Universal estimator questions */}
        {allEstimatorQuestions.map((eq) => {
          const current = getAnswer(eq.id);
          return (
            <div key={eq.id}>
              <label className="text-xs font-medium text-slate-600 mb-1 block">
                {eq.label}
                {eq.variable === 'materialQuality' && (
                  <span className="ml-1 text-[10px] text-purple-600 font-normal">
                    (applies quality multiplier to pricing)
                  </span>
                )}
              </label>
              {eq.type === 'select' && eq.options ? (
                <select value={current} onChange={(e) => setAnswer(eq.id, e.target.value)}
                  className="w-full rounded-lg border border-purple-300 px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-purple-200 outline-none">
                  <option value="">Select...</option>
                  {eq.options.map((opt) => (<option key={opt} value={opt}>{opt}</option>))}
                </select>
              ) : (
                <input type="number" value={current || ''}
                  onChange={(e) => setAnswer(eq.id, e.target.value)} placeholder="Estimated quantity..."
                  className="w-full rounded-lg border border-purple-300 px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-purple-200 outline-none" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
