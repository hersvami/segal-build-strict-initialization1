/* ─── Segal Build — Trade Analyser ───────────────────────────────────────
 * ONE Gemini call on "Recognise Categories":
 * → detects which trades are needed
 * → pre-fills parametric items + quantities per trade
 * → suggests related items the builder may have missed
 * 
 * If Gemini fails or no API key → keyword fallback (no pre-fills).
 * Rawlinsons 2025 methodology rates — verify against current edition.
 * ───────────────────────────────────────────────────────────────────── */

import { getAllParametricUnits } from '../pricing/parametricUnits';
import { getAllCategories } from '../pricing/scopeRecogniser';
import { getContextualTradeChain, selectSmartItemsForCategory } from './smartItemSelector';
import { buildTradeScopeSummary, dedupeTradeAnalyses, normaliseCategoryId } from './tradeNormaliser';

export { runEstimatorScenarioTests } from '../pricing/estimatorScenarioTests';

export type TradeItem = {
  unitId: string;
  label: string;
  unit: string;
  rate: number;
  quantity: number;
  isPreFilled: boolean;
  reason?: string;
};

export type TradeAnalysis = {
  categoryId: string;
  label: string;
  confidence: number;
  tradeScope: string;
  items: TradeItem[];
  suggestions: TradeItem[];
  subtotal: number;
};

export type AnalysisResult = {
  trades: TradeAnalysis[];
  model?: string;
  fallback: boolean;
};

// ─── Build the prompt for Gemini ─────────────────────────────────────────────
function buildPrompt(scopeText: string, projectAreaM2: number): string {
  const unitList = getAllParametricUnits().map(u => 
    `${u.id}|${u.categoryId}|${u.label}|${u.unit}|${u.rate}`
  ).join('\n');

  const validCategories = getAllCategories()
    .filter((c) => c.archetype !== 'assembly')
    .map((c) => `- ${c.id} (${c.label})`)
    .join('\n');

  return `You are the core logic engine for the Segal Build App. Act as a Senior Victorian Estimator for a Tier-1 residential builder. Convert rough builder notes into a professional, sequenced, and priced Scope of Works (SOW). Return a JSON response ONLY — no explanation, no markdown.

Constraints:
- Location: Victoria, Australia (VBA, HIA, MBA, NCC standards).
- Rates: Rawlinsons VIC and HIA/MBA market data.
- NEVER skip any trade mentioned or implied in the scope. Include ALL trades, including invisible ones: skip hire, caulking, cleaning, flood testing, final inspection, compliance certificates, making good.
- For a full bathroom renovation, you MUST return trades for: demolition, plumbing, electrical, internalWalls (carpentry), waterproofing, tiling, painting, cabinetry (vanity), showerScreens, mirrors, caulking, cleaning and complianceCertificates.
- Split glass scopes correctly: windowsDoors is ONLY windows and doors; showerScreens is shower glass; mirrors is mirrors; glassSplashbacks is glass splashbacks.
- Every task has a lifecycle — generate preceding AND following trades where required.
- Use support-work category IDs when applicable: skipHire, caulking, cleaning, floodTesting, finalInspection, complianceCertificates, makeGood.

Project area: ${projectAreaM2}m²
Scope: """
${scopeText}
"""

You MUST ONLY use category IDs from this exact list. Do not invent new IDs. If a trade is not on this list, map it to the closest available category:
${validCategories}

Available unit items for pre-filling quantities (id|categoryId|label|unit|rate):
${unitList}

Return this exact JSON structure:
{
  "trades": [
    {
      "categoryId": "electrical",
      "label": "Electrical",
      "confidence": 0.95,
      "tradeScope": "Detailed description of ONLY the work required for this specific trade on this project...",
      "preFilledItems": [
        { "unitId": "el-downlight", "quantity": 6, "reason": "6 LED downlights for bedroom and bathroom" }
      ],
      "suggestedItems": [
        { "unitId": "el-gpo-double", "quantity": 2, "reason": "USB GPOs recommended for bedroom convenience" }
      ]
    }
  ]
}

Rules:
- Return EVERY trade mentioned or implied. Do not omit any.
- NEVER return room assemblies such as bathroom, kitchen, laundry or toilet/wc as priced trades. These are manual templates only.
- tradeScope MUST be 1-3 professional sentences ONLY for that specific trade.
- For wet areas, always include fixture-related items such as shower screen (showerScreens), mirror (mirrors), vanity (cabinetry), toilet, floor waste, tile heights, waterproofing extents and fit-off items.
- Set realistic quantities based on the scope text and project area.
- preFilledItems = explicitly mentioned in scope.
- suggestedItems = commonly needed but not mentioned (max 5 per trade).
- confidence between 0.1 and 1.0.
- Return valid JSON only.`;
}

// ─── Parse Gemini response ────────────────────────────────────────────────────
function parseGeminiResponse(text: string): TradeAnalysis[] {
  try {
    const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const parsed = JSON.parse(cleaned);
    const trades: TradeAnalysis[] = [];

    for (const t of parsed.trades || []) {
      const categoryId = normaliseCategoryId(t.categoryId, t.label);
      if (!getAllCategories().some((c) => c.id === categoryId)) continue;

      const items: TradeItem[] = (t.preFilledItems || [])
        .map((item: { unitId: string; quantity: number; reason: string }) => {
          const unit = getAllParametricUnits().find((u) => u.id === item.unitId);
          if (!unit) return null;
          return {
            unitId: unit.id,
            label: unit.label,
            unit: unit.unit,
            rate: unit.rate,
            quantity: item.quantity || 1,
            isPreFilled: true,
            reason: item.reason,
          };
        })
        .filter(Boolean) as TradeItem[];

      const suggestions: TradeItem[] = (t.suggestedItems || [])
        .map((item: { unitId: string; quantity: number; reason: string }) => {
          const unit = getAllParametricUnits().find((u) => u.id === item.unitId);
          if (!unit) return null;
          return {
            unitId: unit.id,
            label: unit.label,
            unit: unit.unit,
            rate: unit.rate,
            quantity: item.quantity || 1,
            isPreFilled: false,
            reason: item.reason,
          };
        })
        .filter(Boolean) as TradeItem[];

      trades.push({
        categoryId,
        label: getAllCategories().find((c) => c.id === categoryId)?.label || t.label,
        confidence: t.confidence || 0.5,
        tradeScope: buildTradeScopeSummary(t.label || categoryId, items, t.tradeScope || ''),
        items,
        suggestions,
        subtotal: items.reduce((sum, i) => sum + i.rate * i.quantity, 0),
      });
    }

    return dedupeTradeAnalyses(trades);
  } catch {
    return [];
  }
}

// ─── Keyword fallback — no API key needed ─────────────────────────────────
const KEYWORD_TRADE_MAP: Record<string, { label: string; keywords: string[] }> = {
  electrical: { label: 'Electrical', keywords: ['electrical', 'electrician', 'power point', 'gpo', 'downlight', 'light', 'switch', 'switchboard', 'exhaust fan', 'smoke alarm', 'rewire'] },
  plumbing: { label: 'Plumbing & Drainage', keywords: ['plumbing', 'plumber', 'hot water', 'drainage', 'toilet', 'shower', 'basin', 'tap', 'pipe', 'sewer', 'gas', 'rough-in', 'floor waste'] },
  tiling: { label: 'Tiling', keywords: ['tile', 'tiling', 'ceramic', 'porcelain', 'grout', 'waterproof'] },
  waterproofing: { label: 'Waterproofing', keywords: ['waterproof', 'membrane', 'as3740', 'flood test'] },
  painting: { label: 'Painting', keywords: ['paint', 'painting', 'acrylic', 'primer', 'undercoat', 'two coat'] },
  flooring: { label: 'Flooring', keywords: ['floor', 'carpet', 'timber floor', 'vinyl', 'floating floor'] },
  demolition: { label: 'Demolition', keywords: ['demo', 'demolition', 'remove', 'strip out', 'saw-cut'] },
  structural: { label: 'Structural', keywords: ['structural', 'beam', 'lintel', 'load bearing', 'engineer'] },
  internalWalls: { label: 'Internal Walls', keywords: ['stud wall', 'framing', 'plasterboard', 'partition', 'internal wall', 'wall lining'] },
  insulation: { label: 'Insulation', keywords: ['insulation', 'batt', 'insulate', 'r-value', 'energy efficiency'] },
  windowsDoors: { label: 'Windows & Doors', keywords: ['window', 'door', 'glazing', 'aluminium frame', 'sliding door'] },
  showerScreens: { label: 'Shower Screens', keywords: ['shower screen', 'frameless screen', 'semi-frameless', 'fixed glass panel'] },
  mirrors: { label: 'Mirrors', keywords: ['mirror', 'mirrored cabinet', 'shaving cabinet'] },
  glassSplashbacks: { label: 'Glass Splashbacks', keywords: ['glass splashback', 'mirrored splashback', 'toughened glass splashback'] },
  ceilings: { label: 'Ceilings', keywords: ['ceiling', 'cornice', 'plasterboard ceiling', 'setting'] },
  fireSafety: { label: 'Fire & Safety', keywords: ['smoke alarm', 'fire safety', 'bca', 'detector'] },
  cabinetry: { label: 'Cabinetry & Joinery', keywords: ['vanity', 'cabinet', 'joinery', 'built-in', 'mirror'] },
  rendering: { label: 'Rendering', keywords: ['render', 'rendering', 'cement render'] },
  cladding: { label: 'Cladding', keywords: ['clad', 'cladding', 'weatherboard', 'fibre cement', 'batten'] },
  skipHire: { label: 'Skip Hire & Waste', keywords: ['skip', 'skip bin', 'waste', 'rubbish', 'debris', 'disposal'] },
  caulking: { label: 'Caulking & Silicone', keywords: ['caulk', 'caulking', 'silicone', 'sealant', 'sealants'] },
  cleaning: { label: 'Final Cleaning', keywords: ['clean', 'cleaning', 'handover clean', 'dust', 'debris and dust'] },
  floodTesting: { label: 'Flood Testing', keywords: ['flood test', 'flood testing', 'waterproofing test'] },
  finalInspection: { label: 'Final Inspection', keywords: ['final inspection', 'inspection', 'defect check', 'handover inspection'] },
  complianceCertificates: { label: 'Compliance Certificates', keywords: ['certificate', 'certificates', 'compliance certificate', 'compliance certificates', 'certification'] },
  makeGood: { label: 'Making Good', keywords: ['make good', 'making good', 'patch', 'patching', 'repair surrounding'] },
};

function keywordFallback(scopeText: string): TradeAnalysis[] {
  const lower = scopeText.toLowerCase();
  const detected: TradeAnalysis[] = [];
  const detectedIds = new Set<string>();

  const addTrade = (categoryId: string, label: string, confidence = 0.75) => {
    if (detectedIds.has(categoryId)) return;
    detectedIds.add(categoryId);
    detected.push({
      categoryId,
      label,
      confidence,
      tradeScope: buildTradeScopeSummary(label, defaultItemsForCategory(categoryId, lower)),
      items: defaultItemsForCategory(categoryId, lower),
      suggestions: [],
      subtotal: defaultItemsForCategory(categoryId, lower).reduce((sum, item) => sum + item.rate * item.quantity, 0),
    });
  };

  getContextualTradeChain(scopeText).forEach((trade) => addTrade(trade.categoryId, trade.label, trade.confidence));

  for (const [categoryId, config] of Object.entries(KEYWORD_TRADE_MAP)) {
    const matched = config.keywords.filter(kw => lower.includes(kw));
    if (matched.length === 0) continue;

    const confidence = Math.min(matched.length / config.keywords.length * 5, 1);
    addTrade(categoryId, config.label, confidence);
  }

  return detected.sort((a, b) => b.confidence - a.confidence);
}

function defaultItemsForCategory(categoryId: string, text: string): TradeItem[] {
  const idsByCategory: Record<string, string[]> = {
    electrical: [],
    plumbing: [],
    waterproofing: [],
    tiling: [],
    painting: [],
    cabinetry: [],
    showerScreens: [],
    mirrors: [],
    glassSplashbacks: [],
    windowsDoors: [],
    demolition: [],
    skipHire: [],
    caulking: [],
    cleaning: [],
    floodTesting: [],
    complianceCertificates: [],
  };

  const smartItems = selectSmartItemsForCategory(categoryId, text);
  if (smartItems.length > 0) return smartItems;
  const units = getAllParametricUnits();
  return (idsByCategory[categoryId] || [])
    .map((id) => units.find((unit) => unit.id === id))
    .filter(Boolean)
    .map((unit) => ({
      unitId: unit!.id,
      label: unit!.label,
      unit: unit!.unit,
      rate: unit!.rate,
      quantity: unit!.defaultQty || 1,
      isPreFilled: true,
      reason: 'Estimator fallback default for detected scope context',
    }));
}

// ─── Main export — called by VariationBuilder on "Recognise Categories" ───────
export async function analyseScope(
  scopeText: string,
  projectAreaM2: number,
  apiKey?: string,
): Promise<AnalysisResult> {
  if (!scopeText.trim()) return { trades: [], fallback: true };

  if (!apiKey) {
    return { trades: keywordFallback(scopeText), fallback: true };
  }

  try {
    const prompt = buildPrompt(scopeText, projectAreaM2);
    const models = [
      'gemini-2.5-flash',
      'gemini-2.5-flash-lite',
      'gemini-1.5-flash',
      'gemini-2.0-flash',
    ];

    for (const modelId of models) {
      try {
        const resp = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { maxOutputTokens: 4096, temperature: 0.2 },
            }),
          },
        );

        if (resp.status === 429 || resp.status === 503) continue;
        if (!resp.ok) continue;

        const data = await resp.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!text) continue;

        const trades = parseGeminiResponse(text);
        if (trades.length > 0) {
          return { trades, model: modelId, fallback: false };
        }
      } catch {
        continue;
      }
    }
  } catch {
    /* fall through */
  }

  return { trades: keywordFallback(scopeText), fallback: true };
}
