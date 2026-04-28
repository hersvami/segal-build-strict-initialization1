import { runEstimatorScenarioTests } from '../pricing/estimatorScenarioTests';
import { runSmartItemSelectionSelfTest } from '../ai/smartItemSelector';
import { runDimensionPropagationSelfTest } from '../pricing/dimensionPropagation';

export type TestResult = { name: string; pass: boolean; expected: string; actual: string };

export function runAllInternalTests(): { results: TestResult[]; passed: number; failed: number } {
  const results: TestResult[] = [];

  // Estimator scenarios
  results.push(...runEstimatorScenarioTests());

  // Smart item selection
  const smartResults = runSmartItemSelectionSelfTest();
  results.push(...smartResults.map((test) => ({
    name: `smart-selector: ${test.name}`,
    pass: test.pass,
    expected: 'pass',
    actual: test.pass ? 'pass' : 'fail',
  })));

  // Dimension propagation
  const dimResults = runDimensionPropagationSelfTest();
  results.push(...dimResults.map((test) => ({
    name: `dimension-propagation: ${test.name}`,
    pass: test.pass,
    expected: 'pass',
    actual: test.pass ? 'pass' : 'fail',
  })));

  return {
    results,
    passed: results.filter((r) => r.pass).length,
    failed: results.filter((r) => !r.pass).length,
  };
}
