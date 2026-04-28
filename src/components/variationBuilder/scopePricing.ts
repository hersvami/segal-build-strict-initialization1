import type { ProjectBaseline, QuoteScope } from '../../types/domain';
import { calculateStage } from '../../utils/pricing/quoteCalculator';
import { getCategoryById } from '../../utils/categories/extended';
import { hasParametricUnits } from '../../utils/pricing/parametricUnits';
import { calculateGenericMultipliers } from '../../utils/pricing/estimatorEngine';

const MANUAL_TEMPLATE_IDS = new Set(['bathroom', 'kitchen', 'laundry', 'toilet']);
const HEIGHT_OVERRIDE_IDS = new Set(['painting', 'insulation', 'ceilings', 'cladding', 'rendering']);

export function isManualTemplateCategory(categoryId: string): boolean {
  return MANUAL_TEMPLATE_IDS.has(categoryId) || getCategoryById(categoryId)?.archetype === 'assembly';
}

export function isTradeOnlyCategory(categoryId: string): boolean {
  const category = getCategoryById(categoryId);
  return category ? category.archetype !== 'assembly' : false;
}

export function deriveScopeDimensions(
  categoryId: string,
  baseline: ProjectBaseline,
  current?: QuoteScope['dimensions'],
): QuoteScope['dimensions'] {
  const category = getCategoryById(categoryId);
  const area = Math.max(baseline.totalAreaM2 || 0, 0);
  const height = current?.height || baseline.ceilingHeightM || 2.4;
  const safeArea = area > 0 ? area : Math.max((current?.width || 0) * (current?.length || 0), 0);
  const side = Math.max(Math.sqrt(safeArea || 1), 1);
  const perimeter = Math.max(side * 4, 1);
  const hasCurrent = Boolean((current?.width || 0) || (current?.length || 0));

  if (hasCurrent) {
    return { width: current?.width || 0, length: current?.length || 0, height };
  }

  if (HEIGHT_OVERRIDE_IDS.has(categoryId)) {
    return { width: area, length: 1, height };
  }

  switch (category?.dimensionMode) {
    case 'wall':
      return { width: perimeter, length: height, height };
    case 'room':
    case 'roof':
      return { width: side, length: side, height };
    case 'linear':
      return { width: perimeter, length: perimeter, height };
    default:
      return { width: area, length: 1, height };
  }
}

export function buildStageCost(
  categoryId: string,
  unit: 'area' | 'linear' | 'item' | 'allow',
  rate: number,
  dimensions: QuoteScope['dimensions'],
): number {
  if (unit === 'area' && (categoryId === 'painting' || categoryId === 'cladding' || categoryId === 'rendering')) {
    const footprint = Math.max(dimensions.width * dimensions.length, 0);
    const side = Math.max(Math.sqrt(footprint || 1), 1);
    const wallArea = side * 4 * Math.max(dimensions.height || 2.4, 2.4);
    if (categoryId === 'painting') {
      return Math.round(rate * (footprint + wallArea));
    }
    return Math.round(rate * wallArea);
  }
  return Math.round(calculateStage(rate, unit, dimensions));
}

export function syncScopePricing(scope: QuoteScope, baseline: ProjectBaseline): QuoteScope {
  const category = getCategoryById(scope.categoryId);
  if (!category) return scope;

  const dimensions = deriveScopeDimensions(scope.categoryId, baseline, scope.dimensions);
  if (isManualTemplateCategory(scope.categoryId) || hasParametricUnits(scope.categoryId)) {
    return { ...scope, dimensions, stages: [] };
  }

  const answersObj: Record<string, string> = {};
  if (scope.questionAnswers) {
    for (const qa of scope.questionAnswers) {
      answersObj[qa.questionId] = qa.answer;
    }
  }

  const multipliers = calculateGenericMultipliers(answersObj);

  const stages = category.stages.map((stage) => {
    const baseCost = buildStageCost(scope.categoryId, stage.unit, stage.rate, dimensions);
    return {
      name: stage.name,
      trade: stage.trade,
      cost: Math.round(baseCost * multipliers.totalMultiplier),
      duration: stage.duration,
      description: stage.description,
      status: 'not-started' as const,
    };
  });

  return { ...scope, dimensions, stages };
}

export function getTemplateDescription(label: string): string {
  return `${label} is a manual room template only. Use individual trades for pricing, then keep this template for planning notes and room-specific questions.`;
}

export function needsAreaHeightOverride(categoryId: string): boolean {
  return HEIGHT_OVERRIDE_IDS.has(categoryId);
}
