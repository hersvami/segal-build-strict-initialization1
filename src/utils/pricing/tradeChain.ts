import { getCategoryById } from '../categories/extended';

export type ChainSuggestion = { categoryId: string; label: string; relation: 'preceding' | 'following'; reason: string };
type ChainRule = { categoryId: string; relation: 'preceding' | 'following'; reason: string };
const before = (categoryId: string, reason: string): ChainRule => ({ categoryId, relation: 'preceding', reason });
const after = (categoryId: string, reason: string): ChainRule => ({ categoryId, relation: 'following', reason });

const TRADE_CHAIN_MAP: Record<string, ChainRule[]> = {
  demolition: [after('skipHire', 'Demolition creates waste that should be separately priced.'), after('makeGood', 'Demolition often requires surrounding finishes to be made good.'), after('cleaning', 'Strip-out work should finish with a trade clean.')],
  kitchen: [before('demolition', 'Kitchen renovation usually starts with strip-out.'), after('cabinetry', 'Cabinetry is the core kitchen trade.'), after('plumbing', 'Sink/tap/dishwasher services are usually required.'), after('electrical', 'Appliance circuits, lighting and GPOs are commonly required.'), after('glassSplashbacks', 'Glass splashbacks should be separated from windows/doors.')],
  laundry: [before('demolition', 'Laundry upgrades often need strip-out.'), after('plumbing', 'Laundry trough and washing machine taps require plumbing.'), after('waterproofing', 'Laundry floors are wet areas.'), after('tiling', 'Laundry wet areas typically include tiling.'), after('cabinetry', 'Laundry cabinets or benchtops are common.')],
  toilet: [before('demolition', 'WC work often needs strip-out.'), after('plumbing', 'Toilet suite and hand basin require plumbing.'), after('waterproofing', 'WC wet-area floor may require waterproofing.'), after('tiling', 'WC floors/walls often require tiling.'), after('electrical', 'Ventilation or lighting is often required.')],
  plumbing: [after('waterproofing', 'Wet-area plumbing typically flows into waterproofing.'), after('electrical', 'Service trades are commonly coordinated together.'), after('complianceCertificates', 'Licensed plumbing work requires compliance documentation.'), after('finalInspection', 'Plumbing fit-off should be checked before handover.')],
  waterproofing: [before('demolition', 'Waterproofing follows strip-out and substrate prep.'), before('plumbing', 'Waterproofing generally follows plumbing rough-in.'), after('floodTesting', 'Waterproofing should be flood tested.'), after('complianceCertificates', 'Waterproofing should include certification.')],
  electrical: [after('smartHome', 'Data, intercom, CCTV and smart devices often follow electrical scope.'), after('fireSafety', 'Smoke alarms are coordinated with electrical works.'), after('complianceCertificates', 'Electrical work requires testing and compliance documentation.'), after('finalInspection', 'Electrical fit-off should be checked before handover.')],
  tiling: [before('waterproofing', 'Wet-area tiling requires waterproofing first.'), after('caulking', 'Tiled junctions require silicone/caulking.'), after('cleaning', 'Tiling should finish with grout haze removal and clean-up.')],
  painting: [before('makeGood', 'Painting commonly follows patching and sanding.'), after('cleaning', 'Painting should include clean-up before handover.')],
  internalWalls: [before('electrical', 'Wall framing often requires electrical rough-in before lining.'), after('insulation', 'Wall framing usually leads into acoustic/thermal insulation.'), after('painting', 'Wall sheeting and setting leads into painting.'), after('makeGood', 'Wall works require making good to surrounding finishes.')],
  roofing: [after('guttersFascia', 'Roofing commonly requires gutters/fascia/downpipes.'), after('insulation', 'Roof works often pair with insulation upgrades.'), after('skipHire', 'Roof replacement generates waste.'), after('finalInspection', 'Roof works should be inspected before handover.')],
  roofRepairs: [after('roofing', 'Roof repair items should map to roofing scope.'), after('guttersFascia', 'Leaks often involve gutter/fascia/flashings.')],
  guttersFascia: [before('roofing', 'Gutters/fascia often coordinate with roof works.'), after('painting', 'Timber fascia may need paint finish.')],
  fencing: [before('demolition', 'New fencing may require old fence removal.'), after('concreting', 'Fence posts generally require concrete footings.'), after('cleaning', 'Fence works should include site clean-up.')],
  decking: [after('concreting', 'Deck posts and footings often require concrete.'), after('landscaping', 'Decks commonly tie into external landscaping.'), after('electrical', 'Decks/pergolas often include external lighting or GPOs.')],
  concreting: [after('landscaping', 'Concrete paths/slabs often form part of external works.'), after('fencing', 'External packages often combine concrete edges with fencing/gates.')],
  pergola: [after('concreting', 'Pergola posts commonly require footings.'), after('roofing', 'Pergolas often include roof sheeting.'), after('electrical', 'Pergolas commonly need outdoor lighting or GPOs.'), after('paving', 'Outdoor structures often lead into paving.')],
  retainingWalls: [before('structural', 'Retaining walls may require engineering depending on height/load.'), before('concreting', 'Posts/footings require concrete.'), after('landscaping', 'Retaining works usually finish with landscape make-good.'), after('finalInspection', 'Retaining walls should be inspected before handover.')],
  underpinning: [before('structural', 'Underpinning requires engineering assessment.'), after('concreting', 'Underpinning bays are concrete works.'), after('makeGood', 'Underpinning often disturbs finishes.'), after('finalInspection', 'Underpinning requires final inspection/documentation.')],
  steelFraming: [before('structural', 'Steel framing requires engineering design.'), before('demolition', 'Openings may require demolition before steel install.'), after('makeGood', 'Steel works need make-good to surrounding finishes.'), after('finalInspection', 'Structural steel should be inspected/certified.')],
  pools: [after('concreting', 'Pool shell and equipment pads require concrete works.'), after('plumbing', 'Pool filtration requires hydraulic plumbing.'), after('electrical', 'Pool equipment and lighting require electrical works.'), after('fencing', 'Pool projects require compliant safety fencing.'), after('landscaping', 'Pool projects usually finish with landscaping.')],
  secondStorey: [before('structural', 'Upper storey requires structural design and strengthening.'), after('roofing', 'Roof removal/rebuild is part of upper storey work.'), after('windowsDoors', 'New upper-storey openings require windows/doors.'), after('electrical', 'Upper-storey works require electrical services.'), after('plumbing', 'Wet areas upstairs require plumbing if included.'), after('finalInspection', 'Major works require final inspection.')],
  grannyFlat: [after('concreting', 'Granny flats require slab/foundation works.'), after('roofing', 'Roofing is required for lock-up.'), after('windowsDoors', 'Windows/doors are required for lock-up.'), after('electrical', 'Services are required.'), after('plumbing', 'Kitchen/bathroom services are required.'), after('landscaping', 'External make-good is typical.')],
  multiUnit: [before('structural', 'Multi-unit work requires structural coordination.'), after('concreting', 'Site works/foundations are major cost drivers.'), after('roofing', 'Roofing is required across units.'), after('electrical', 'Electrical services coordination is required.'), after('plumbing', 'Hydraulic services coordination is required.'), after('landscaping', 'External works are typically required.')],
  cladding: [before('insulation', 'External cladding often pairs with insulation/wrap upgrades.'), after('painting', 'Some cladding systems require painting or touch-up.'), after('caulking', 'Cladding junctions require sealant.')],
  rendering: [before('makeGood', 'Render requires substrate prep and repair.'), after('painting', 'Rendered finishes often need protective coating.'), after('cleaning', 'Render works require clean-up.')],
};

export function getTradeChainSuggestions(categoryId: string, existingIds: string[]): ChainSuggestion[] {
  const existing = new Set(existingIds);
  const suggestions: ChainSuggestion[] = [];
  for (const rule of TRADE_CHAIN_MAP[categoryId] || []) {
    if (existing.has(rule.categoryId)) continue;
    const category = getCategoryById(rule.categoryId);
    if (!category) continue;
    suggestions.push({ categoryId: rule.categoryId, label: category.label, relation: rule.relation, reason: rule.reason });
  }
  return suggestions;
}

export function hasTradeChainSuggestions(categoryId: string, existingIds: string[]): boolean {
  return getTradeChainSuggestions(categoryId, existingIds).length > 0;
}