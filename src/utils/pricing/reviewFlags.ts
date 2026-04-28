import type { ProjectBaseline, QuoteScope } from '../../types/domain';
import { calcScopeTotal } from './engine';

export type ReviewSeverity = 'info' | 'warning' | 'critical';

export type ReviewFlag = {
  id: string;
  scopeId?: string;
  categoryId?: string;
  label: string;
  severity: ReviewSeverity;
  reason: string;
  action: string;
};

const ENGINEERING_CATEGORIES = new Set(['structural', 'underpinning', 'retainingWalls', 'steelFraming', 'secondStorey', 'multiUnit', 'pools']);
const PERMIT_CATEGORIES = new Set(['secondStorey', 'multiUnit', 'grannyFlat', 'pools', 'pergola', 'decking', 'retainingWalls', 'roofing', 'structural']);
const SUPPLIER_QUOTE_CATEGORIES = new Set(['pools', 'hvac', 'cabinetry', 'windowsDoors', 'showerScreens', 'mirrors', 'glassSplashbacks', 'steelFraming', 'roofing']);
const SITE_INSPECTION_CATEGORIES = new Set(['underpinning', 'retainingWalls', 'roofing', 'pools', 'demolition', 'structural', 'secondStorey', 'multiUnit', 'grannyFlat']);

export function getScopeReviewFlags(scope: QuoteScope, baseline?: ProjectBaseline): ReviewFlag[] {
  const flags: ReviewFlag[] = [];
  const categoryId = scope.categoryId;
  const total = calcScopeTotal(scope);
  const answers = answerMap(scope);
  const wallHeight = Math.max(scope.dimensions.length || 0, scope.dimensions.height || 0);

  if (ENGINEERING_CATEGORIES.has(categoryId)) {
    flags.push(flag(scope, 'engineering', 'critical', 'Engineering review required', 'This scope can affect structure, footings, retaining or pool shell performance.', 'Obtain engineering review or written design before issuing final quote.'));
  }
  if (PERMIT_CATEGORIES.has(categoryId)) {
    flags.push(flag(scope, 'permit', 'warning', 'Permit likely', 'This type of work may require planning, building permit, barrier or compliance approval.', 'Confirm permit pathway before presenting as fixed scope.'));
  }
  if (SUPPLIER_QUOTE_CATEGORIES.has(categoryId)) {
    flags.push(flag(scope, 'supplier', 'warning', 'Supplier / subcontractor quote recommended', 'Material or subcontractor pricing can vary materially for this category.', 'Request current supplier/subcontractor quote or mark as provisional.'));
  }
  if (SITE_INSPECTION_CATEGORIES.has(categoryId) || baseline?.siteAccess === 'difficult') {
    flags.push(flag(scope, 'site-inspection', 'warning', 'Site inspection recommended', 'Access, existing conditions or concealed work may materially affect cost.', 'Inspect site and confirm access/condition assumptions.'));
  }
  if (categoryId === 'retainingWalls' && wallHeight >= 1) {
    flags.push(flag(scope, 'retaining-height', 'critical', 'Retaining wall height check', 'Retaining walls around or above 1m often need engineering and permit review.', 'Confirm local requirements, surcharge loads and drainage design.'));
  }
  if (answers.estimator_quality === 'Premium' || answers.estimator_quality === 'High-End Custom') {
    flags.push(flag(scope, 'premium', 'info', 'Premium selection', 'Premium or custom selections can vary by supplier and lead time.', 'Verify current product pricing and availability.'));
  }
  if (total >= 50000) {
    flags.push(flag(scope, 'high-value', 'warning', 'High-value scope', 'Large scope totals carry greater estimating variance.', 'Review quantities, allowances, access and subcontractor assumptions.'));
  }
  if (scope.parametricItems?.some((item) => item.quantity <= 0)) {
    flags.push(flag(scope, 'zero-qty', 'critical', 'Missing quantity', 'One or more BoQ items has a zero quantity.', 'Enter a quantity before issuing.'));
  }

  return dedupeFlags(flags);
}

export function getProjectReviewFlags(scopes: QuoteScope[], baseline?: ProjectBaseline): ReviewFlag[] {
  const flags = scopes.flatMap((scope) => getScopeReviewFlags(scope, baseline));
  if ((baseline?.totalAreaM2 || 0) <= 0) {
    flags.push({ id: 'baseline-area', label: 'Baseline area missing', severity: 'critical', reason: 'Project area drives default dimensions and quantities.', action: 'Enter quoted work area before issuing.' });
  }
  if (baseline?.siteAccess === 'difficult') {
    flags.push({ id: 'difficult-access', label: 'Difficult access', severity: 'warning', reason: 'Difficult access may affect labour, delivery, waste and plant costs.', action: 'Confirm access allowance and site logistics.' });
  }
  return dedupeFlags(flags);
}

export function reviewSummary(flags: ReviewFlag[]) {
  return {
    critical: flags.filter((flag) => flag.severity === 'critical').length,
    warning: flags.filter((flag) => flag.severity === 'warning').length,
    info: flags.filter((flag) => flag.severity === 'info').length,
  };
}

function flag(scope: QuoteScope, id: string, severity: ReviewSeverity, label: string, reason: string, action: string): ReviewFlag {
  return { id: `${scope.id}-${id}`, scopeId: scope.id, categoryId: scope.categoryId, label, severity, reason, action };
}

function answerMap(scope: QuoteScope): Record<string, string> {
  return Object.fromEntries((scope.questionAnswers || []).map((answer) => [answer.questionId, answer.answer]));
}

function dedupeFlags(flags: ReviewFlag[]): ReviewFlag[] {
  const map = new Map<string, ReviewFlag>();
  for (const flag of flags) map.set(flag.id, flag);
  return [...map.values()];
}