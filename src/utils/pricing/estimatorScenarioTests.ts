import type { ParametricItem, ProjectBaseline, QuoteScope } from '../../types/domain';
import { getContextualTradeChain, selectSmartItemsForCategory } from '../ai/smartItemSelector';
import { applyDimensionDrivenQuantities, propagateDimensionsFromSource, runDimensionPropagationSelfTest } from './dimensionPropagation';

export type EstimatorScenarioResult = {
  name: string;
  pass: boolean;
  expected: string;
  actual: string;
};

const baseline: ProjectBaseline = { totalAreaM2: 24, storeys: 'single', siteAccess: 'easy', ceilingHeightM: 2.4 };

export function runEstimatorScenarioTests(): EstimatorScenarioResult[] {
  const results: EstimatorScenarioResult[] = [];
  results.push(...tradeChainTests());
  results.push(...smartBoqTests());
  results.push(...dimensionTests());
  return results;
}

function tradeChainTests(): EstimatorScenarioResult[] {
  return [
    expectTrades('bathroom renovation chain', 'Renovate 6m2 bathroom with shower, vanity, toilet, frameless screen and mirror', ['plumbing', 'electrical', 'waterproofing', 'tiling', 'showerScreens', 'mirrors']),
    expectTrades('kitchen renovation chain', 'Kitchen renovation with stone benchtop, sink, appliance connection and glass splashback', ['cabinetry', 'plumbing', 'electrical', 'glassSplashbacks']),
    expectTrades('laundry renovation chain', 'Laundry renovation with trough, washing machine taps, waterproofing and floor tiles', ['plumbing', 'waterproofing', 'tiling', 'cabinetry']),
    expectTrades('toilet renovation chain', 'Toilet WC renovation with new suite, basin, tiling and exhaust fan', ['plumbing', 'tiling', 'electrical']),
    expectTrades('pool chain', 'Concrete pool with filtration, electrical and pool fence', ['pools', 'plumbing', 'electrical', 'fencing']),
    expectTrades('pergola chain', 'Build timber pergola with roof sheeting, slab footings and outdoor light', ['pergola', 'concreting', 'roofing', 'electrical']),
    expectTrades('retaining wall chain', 'Retaining wall 12m long 900mm high concrete sleepers with drainage', ['retainingWalls', 'concreting', 'structural']),
    expectTrades('underpinning chain', 'Underpin existing footing after subsidence with engineer and concrete underpinning bays', ['underpinning', 'structural', 'concreting']),
    expectTrades('steel framing chain', 'Install steel beam and posts for load bearing wall opening', ['steelFraming', 'structural', 'demolition']),
    expectTrades('second storey chain', 'Second storey extension with roof rebuild and new windows', ['secondStorey', 'structural', 'roofing', 'windowsDoors']),
    expectTrades('granny flat chain', 'Build 60m2 granny flat with slab, frame, roof, plumbing and electrical services', ['grannyFlat', 'concreting', 'plumbing', 'electrical']),
    expectTrades('multi-unit chain', 'Multi unit townhouse development with site works, slabs, services and landscaping', ['multiUnit', 'concreting', 'structural', 'landscaping']),
  ];
}

function smartBoqTests(): EstimatorScenarioResult[] {
  return [
    expectItems('kitchen cabinetry BoQ', 'Kitchen with stone benchtop and cabinetry', 'cabinetry', ['kt-cabinetry', 'kt-bench-stone']),
    expectItems('laundry plumbing BoQ', 'Laundry with washing machine taps and trough', 'plumbing', ['pl-water-pt', 'pl-drain-pt']),
    expectItems('toilet plumbing BoQ', 'New toilet WC with basin', 'plumbing', ['pl-toilet-suite', 'pl-basin-mixer']),
    expectItems('retaining wall BoQ', 'Retaining wall 12m long 900mm high concrete sleepers with drainage', 'retainingWalls', ['rw-concrete-sleeper', 'rw-ag-pipe', 'rw-posts']),
    expectItems('pool BoQ', 'Concrete pool with filtration and coping', 'pools', ['po-excavation', 'po-shell', 'po-filtration']),
    expectItems('steel framing BoQ', 'Steel beam and posts with crane lift', 'steelFraming', ['sf-engineer', 'sf-beam', 'sf-post']),
    expectItems('glass split BoQ', 'Kitchen glass splashback 3m2', 'glassSplashbacks', ['gs-kitchen']),
  ];
}

function dimensionTests(): EstimatorScenarioResult[] {
  const results = runDimensionPropagationSelfTest().map((test) => ({
    name: test.name,
    pass: test.pass,
    expected: 'pass',
    actual: test.pass ? 'pass' : 'fail',
  }));
  const source = makeScope('flooring', { width: 6, length: 4, height: 2.4 }, [item('fl-carpet', 'm2')]);
  const target = makeScope('painting', { width: 0, length: 0, height: 2.4 }, [item('pt-walls-int', 'm2'), item('pt-ceiling', 'm2')]);
  const propagated = propagateDimensionsFromSource(source, target, baseline);
  results.push({
    name: 'garage painting receives wall and ceiling quantities',
    pass: qty(propagated, 'pt-walls-int') === 96 && qty(propagated, 'pt-ceiling') === 24,
    expected: 'walls 96m2, ceiling 24m2',
    actual: `walls ${qty(propagated, 'pt-walls-int')}m2, ceiling ${qty(propagated, 'pt-ceiling')}m2`,
  });
  return results;
}

function expectTrades(name: string, scope: string, expected: string[]): EstimatorScenarioResult {
  const actual = getContextualTradeChain(scope).map((trade) => trade.categoryId);
  return { name, pass: expected.every((id) => actual.includes(id)), expected: expected.join(', '), actual: actual.join(', ') };
}

function expectItems(name: string, scope: string, categoryId: string, expected: string[]): EstimatorScenarioResult {
  const actual = selectSmartItemsForCategory(categoryId, scope).map((item) => item.unitId);
  return { name, pass: expected.every((id) => actual.includes(id)), expected: expected.join(', '), actual: actual.join(', ') };
}

function makeScope(categoryId: string, dimensions: QuoteScope['dimensions'], parametricItems: ParametricItem[]): QuoteScope {
  return applyDimensionDrivenQuantities({ id: categoryId, categoryId, categoryLabel: categoryId, description: '', stages: [], dimensions, answers: {}, pcItems: [], inclusions: [], exclusions: [], parametricItems }, baseline);
}

function item(unitId: string, unit: ParametricItem['unit']): ParametricItem {
  return { id: unitId, unitId, label: unitId, unit, rate: 1, quantity: 1 };
}

function qty(scope: QuoteScope, unitId: string): number {
  return scope.parametricItems?.find((entry) => entry.unitId === unitId)?.quantity || 0;
}