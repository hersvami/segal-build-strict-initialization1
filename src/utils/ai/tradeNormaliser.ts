/* ─── Segal Build — Trade Normaliser ─── */
import { getAllCategories } from '../pricing/scopeRecogniser';
import type { TradeAnalysis, TradeItem } from './tradeAnalyser';

const CATEGORY_ALIASES: Record<string, string> = {
  'internal-walls': 'internalWalls',
  'wall-linings': 'internalWalls',
  'wall linings': 'internalWalls',
  'fire-safety': 'fireSafety',
  'windows-doors': 'windowsDoors',
  'window-doors': 'windowsDoors',
  'shower-screen': 'showerScreens',
  'shower-screens': 'showerScreens',
  'shower screen': 'showerScreens',
  'shower screens': 'showerScreens',
  mirror: 'mirrors',
  mirrors: 'mirrors',
  'glass-splashback': 'glassSplashbacks',
  'glass-splashbacks': 'glassSplashbacks',
  'glass splashback': 'glassSplashbacks',
  'glass splashbacks': 'glassSplashbacks',
  splashback: 'glassSplashbacks',
  splashbacks: 'glassSplashbacks',
  'wet-areas': 'bathroom',
  'wet areas': 'bathroom',
};

export function normaliseCategoryId(categoryId?: string, label?: string): string {
  const raw = `${categoryId || ''}`.trim();
  if (raw && getAllCategories().some((c) => c.id === raw)) return raw;
  const aliased = CATEGORY_ALIASES[raw.toLowerCase()];
  if (aliased) return aliased;

  const labelKey = `${label || ''}`.trim().toLowerCase();
  if (CATEGORY_ALIASES[labelKey]) return CATEGORY_ALIASES[labelKey];
  if (labelKey.includes('shower screen')) return 'showerScreens';
  if (labelKey.includes('mirror')) return 'mirrors';
  if (labelKey.includes('splashback') && labelKey.includes('glass')) return 'glassSplashbacks';
  if (labelKey.includes('wall lining')) return 'internalWalls';
  if (labelKey.includes('fire')) return 'fireSafety';
  if (labelKey.includes('window') || labelKey.includes('door')) return 'windowsDoors';
  if (labelKey.includes('bathroom') || labelKey.includes('wet area')) return 'bathroom';
  return raw;
}

export function isOverbroadTradeScope(scope: string): boolean {
  const text = scope.trim().toLowerCase();
  if (!text) return true;
  if (text.length > 650) return true;
  const banned = ['demolition:', 'structural:', 'electrical:', 'plumbing:', 'inclusions:', 'exclusions:'];
  return banned.filter((token) => text.includes(token)).length > 1;
}

export function buildTradeScopeSummary(label: string, items: TradeItem[], aiScope?: string): string {
  if (aiScope && !isOverbroadTradeScope(aiScope)) return aiScope.trim();
  if (items.length === 0) return `Complete ${label.toLowerCase()} works as required for this project.`;
  const names = items.slice(0, 5).map((item) => item.label.toLowerCase());
  const joined = names.length === 1 ? names[0] : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
  return `Complete ${label.toLowerCase()} works including ${joined}, with all associated labour, fit-off, testing and making good as required.`;
}

export function dedupeTradeAnalyses(trades: TradeAnalysis[]): TradeAnalysis[] {
  const byId = new Map<string, TradeAnalysis>();
  for (const trade of trades) {
    const existing = byId.get(trade.categoryId);
    if (!existing) {
      byId.set(trade.categoryId, trade);
      continue;
    }
    const items = mergeItems(existing.items, trade.items);
    const suggestions = mergeItems(existing.suggestions, trade.suggestions);
    byId.set(trade.categoryId, {
      ...existing,
      confidence: Math.max(existing.confidence, trade.confidence),
      tradeScope: existing.tradeScope || trade.tradeScope,
      subtotal: items.reduce((sum, item) => sum + item.rate * item.quantity, 0),
      items,
      suggestions,
    });
  }
  return [...byId.values()];
}

function mergeItems(a: TradeItem[], b: TradeItem[]): TradeItem[] {
  const map = new Map<string, TradeItem>();
  for (const item of [...a, ...b]) {
    if (!map.has(item.unitId)) map.set(item.unitId, item);
  }
  return [...map.values()];
}