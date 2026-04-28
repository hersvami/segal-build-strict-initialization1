/* ─── Segal Build — Universal Estimator Engine ──────────────────────────────
 * Core architectural logic for generic estimating.
 * Replaces hardcoded templates with attribute-based reasoning.
 * ─────────────────────────────────────────────────────────────────────────── */
import type { CategoryArchetype, DimensionMode, ScopeQuestion } from '../categories/types';

export type EstimatorVariable =
  | 'quantity'
  | 'materialQuality'
  | 'access'
  | 'removalRequired'
  | 'substrateCondition'
  | 'finishLevel'
  | 'complianceRequired'
  | 'testingRequired'
  | 'wasteRequired'
  | 'certificationRequired'
  | 'complexity'
  | 'supplyInstallMode';

export type EstimatorQuestion = ScopeQuestion & {
  variable: EstimatorVariable;
  priority: number; // lower is higher priority
};

export type EstimatorContext = {
  isWetArea: boolean;
  isBathroom: boolean;
  isKitchen: boolean;
  isExternal: boolean;
  mentionsRemoval: boolean;
};

export function inferEstimatorContext(scopeText = ''): EstimatorContext {
  const text = scopeText.toLowerCase();
  return {
    isWetArea: /bathroom|ensuite|shower|wet area|laundry|toilet|wc/.test(text),
    isBathroom: /bathroom|ensuite|shower/.test(text),
    isKitchen: /kitchen|benchtop|splashback|cabinet/.test(text),
    isExternal: /deck|roof|fence|driveway|paving|landscape|pergola|external/.test(text),
    mentionsRemoval: /remove|demo|demolition|strip out|replace|rip out/.test(text),
  };
}

export function getContextualEstimatorQuestions(categoryId: string, context: EstimatorContext): EstimatorQuestion[] {
  const q: EstimatorQuestion[] = [];

  if (context.isBathroom) {
    if (categoryId === 'waterproofing') {
      q.push(
        { id: 'ctx_membrane_extent', label: 'Waterproofing extent', type: 'select', options: ['Floor only', 'Floor + shower walls', 'Full wet area to AS 3740'], variable: 'complianceRequired', priority: 11 },
        { id: 'ctx_flood_test', label: 'Flood test required?', type: 'select', options: ['Yes', 'No', 'Not sure'], variable: 'testingRequired', priority: 12 },
      );
    }
    if (categoryId === 'tiling') {
      q.push(
        { id: 'ctx_tile_height', label: 'Wall tile height', type: 'select', options: ['Shower only', '1200mm high', '2100mm high', 'Floor-to-ceiling'], variable: 'finishLevel', priority: 11 },
        { id: 'ctx_tile_format', label: 'Tile format', type: 'select', options: ['Standard ceramic', 'Rectified porcelain', 'Large format', 'Feature wall'], variable: 'materialQuality', priority: 12 },
      );
    }
    if (categoryId === 'plumbing') {
      q.push({ id: 'ctx_bathroom_fixtures', label: 'Fixtures included', type: 'select', options: ['Shower + vanity + toilet', 'Shower + vanity', 'Toilet only', 'Custom'], variable: 'quantity', priority: 11 });
    }
    if (categoryId === 'electrical') {
      q.push({ id: 'ctx_bathroom_electrical', label: 'Bathroom electrical items', type: 'select', options: ['Light + fan', 'Light + fan + GPO', 'Heat lamp + fan + GPO', 'Custom'], variable: 'quantity', priority: 11 });
    }
    if (categoryId === 'cabinetry') {
      q.push({ id: 'ctx_vanity_type', label: 'Vanity type', type: 'select', options: ['600mm vanity', '900mm vanity', '1200mm vanity', 'Custom joinery'], variable: 'materialQuality', priority: 11 });
    }
    if (categoryId === 'showerScreens') {
      q.push({ id: 'ctx_shower_screen', label: 'Shower screen type', type: 'select', options: ['Framed', 'Semi-frameless', 'Frameless', 'Reuse existing', 'None'], variable: 'materialQuality', priority: 11 });
    }
    if (categoryId === 'mirrors') {
      q.push({ id: 'ctx_mirror_type', label: 'Mirror type', type: 'select', options: ['Standard mirror', 'Mirrored shaving cabinet', 'Custom cut mirror'], variable: 'materialQuality', priority: 11 });
    }
  }

  if (context.isKitchen && categoryId === 'glassSplashbacks') {
    q.push({ id: 'ctx_splashback_type', label: 'Glass splashback type', type: 'select', options: ['Painted toughened glass', 'Mirrored glass', 'Printed glass', 'Clear toughened glass'], variable: 'materialQuality', priority: 11 });
  }

  if (context.mentionsRemoval) {
    q.push({ id: 'ctx_waste_required', label: 'Waste removal required?', type: 'select', options: ['Yes - skip bin', 'Yes - trade removal', 'No'], variable: 'wasteRequired', priority: 50 });
  }

  return q;
}

// ─── Generic Rules: Questions based on Attributes ──────────────────────────
export function getGenericEstimatorQuestions(
  archetype: CategoryArchetype,
  mode: DimensionMode,
  usesParametric: boolean
): EstimatorQuestion[] {
  const questions: EstimatorQuestion[] = [];

  // 1. Quality & Finish (Apply to almost everything except pure compliance)
  if (archetype !== 'compliance') {
    questions.push({
      id: 'estimator_quality',
      label: 'Material Quality Level',
      type: 'select',
      options: ['Standard', 'Mid-Range', 'Premium', 'High-End Custom'],
      variable: 'materialQuality',
      priority: 10,
    });
  }

  // 2. Supply vs Install
  if (archetype === 'trade' || archetype === 'element') {
    questions.push({
      id: 'estimator_mode',
      label: 'Work Mode',
      type: 'select',
      options: ['Supply & Install', 'Install Only', 'Supply Only'],
      variable: 'supplyInstallMode',
      priority: 20,
    });
  }

  // 3. Preparation & Removal
  if (archetype === 'assembly' || archetype === 'element' || archetype === 'trade') {
    questions.push({
      id: 'estimator_removal',
      label: 'Is removal of existing required?',
      type: 'select',
      options: ['No - new work only', 'Yes - minor removal', 'Yes - major strip-out'],
      variable: 'removalRequired',
      priority: 30,
    });
  }

  // 4. Compliance & Certification
  if (archetype === 'trade' || archetype === 'compliance') {
    questions.push({
      id: 'estimator_cert',
      label: 'Compliance Certificate Required?',
      type: 'select',
      options: ['Yes - standard cert', 'Yes - independent inspection', 'No'],
      variable: 'certificationRequired',
      priority: 40,
    });
  }

  // 5. Dimension-specific questions if missing
  if (mode === 'none' && !usesParametric && archetype !== 'compliance') {
    questions.push({
      id: 'estimator_qty',
      label: 'Estimated Quantity / Allowance',
      type: 'number',
      variable: 'quantity',
      priority: 5,
    });
  }

  return questions.sort((a, b) => a.priority - b.priority);
}

// ─── Universal Lifecycle Rules ──────────────────────────────────────────────
export type LifecycleTrigger = {
  categoryId: string;
  answers: Record<string, string>;
  archetype: CategoryArchetype;
  group: string;
};

export function getRequiredSupportTrades(trigger: LifecycleTrigger): string[] {
  const supportTrades = new Set<string>();

  // Rule: Any removal/strip-out triggers waste and cleaning
  if (trigger.answers['estimator_removal']?.includes('Yes')) {
    supportTrades.add('skipHire');
    supportTrades.add('cleaning');
    supportTrades.add('makeGood');
  }

  // Rule: Any wet area work or trade group triggers waterproofing/testing
  if (trigger.group === 'wet') {
    supportTrades.add('waterproofing');
    supportTrades.add('floodTesting');
    supportTrades.add('caulking');
  }

  // Rule: Any licensed trade or compliance work triggers certificates
  if (trigger.archetype === 'compliance' || trigger.group === 'trades') {
    supportTrades.add('complianceCertificates');
    supportTrades.add('finalInspection');
  }

  // Rule: External work triggers site safety/access and waste
  if (trigger.group === 'external') {
    supportTrades.add('skipHire');
    supportTrades.add('cleaning');
  }

  return Array.from(supportTrades);
}

// ─── Generic Multipliers ───────────────────────────────────────────────────
export function calculateGenericMultipliers(answers: Record<string, string>) {
  let quality = 1.0;
  let access = 1.0;
  let complexity = 1.0;

  // Quality Map
  const qualityMap: Record<string, number> = {
    'Standard': 1.0,
    'Mid-Range': 1.18,
    'Premium': 1.35,
    'High-End Custom': 1.6,
  };

  if (answers['estimator_quality']) {
    quality = qualityMap[answers['estimator_quality']] || 1.0;
  }

  // Mode Map (Install Only is roughly 45-60% of total)
  if (answers['estimator_mode'] === 'Install Only') {
    quality *= 0.6;
  } else if (answers['estimator_mode'] === 'Supply Only') {
    quality *= 0.5;
  }

  return {
    qualityMultiplier: quality,
    accessMultiplier: access,
    complexityMultiplier: complexity,
    totalMultiplier: quality * access * complexity,
  };
}

// ─── Readiness Check ───────────────────────────────────────────────────────
export function checkPricingReadiness(
  mode: DimensionMode,
  answers: Record<string, string>
): { ready: boolean; missing: string[] } {
  const missing: string[] = [];

  if (mode !== 'none' && !answers['estimator_quality']) {
    missing.push('Material Quality');
  }

  return {
    ready: missing.length === 0,
    missing,
  };
}
