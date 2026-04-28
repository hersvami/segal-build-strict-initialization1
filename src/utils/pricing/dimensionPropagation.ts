import type { ProjectBaseline, QuoteScope, ParametricItem } from '../../types/domain';
import { getCategoryById } from '../categories/extended';

type Dims = QuoteScope['dimensions'];

const AREA_IDS = new Set(['flooring', 'waterproofing', 'tiling', 'painting', 'demolition', 'cleaning', 'paving', 'concreting']);
const WALL_IDS = new Set(['internalWalls', 'painting', 'insulation', 'cladding', 'rendering', 'ceilings']);
const LINEAR_IDS = new Set(['fencing', 'caulking', 'retainingWalls']);

export function propagateDimensionsFromSource(source: QuoteScope, target: QuoteScope, baseline: ProjectBaseline): QuoteScope {
  if (source.id === target.id) return applyDimensionDrivenQuantities(target, baseline);
  const sourceCat = getCategoryById(source.categoryId);
  const targetCat = getCategoryById(target.categoryId);
  if (!sourceCat || !targetCat) return target;

  const sourceDims = source.dimensions;
  const floorArea = getFloorArea(sourceDims, baseline);
  const height = sourceDims.height || baseline.ceilingHeightM || 2.4;
  const side = Math.sqrt(Math.max(floorArea, 1));
  const perimeter = getPerimeter(sourceDims, floorArea);
  let nextDims = target.dimensions;

  if (sourceCat.dimensionMode === targetCat.dimensionMode) nextDims = { ...sourceDims };
  else if (AREA_IDS.has(target.categoryId)) nextDims = areaDimsFromArea(floorArea, height);
  else if (WALL_IDS.has(target.categoryId)) nextDims = { width: perimeter, length: height, height };
  else if (LINEAR_IDS.has(target.categoryId)) nextDims = { width: perimeter, length: 0, height };
  else if (targetCat.dimensionMode === 'roof') nextDims = { width: side, length: side, height };

  return applyDimensionDrivenQuantities({ ...target, dimensions: nextDims }, baseline);
}

export function applyDimensionDrivenQuantities(scope: QuoteScope, baseline: ProjectBaseline): QuoteScope {
  if (!scope.parametricItems?.length) return scope;
  const items = scope.parametricItems.map((item) => ({ ...item, quantity: deriveQuantity(scope, item, baseline) }));
  return { ...scope, parametricItems: items };
}

function deriveQuantity(scope: QuoteScope, item: ParametricItem, baseline: ProjectBaseline): number {
  const dims = scope.dimensions;
  const floorArea = getFloorArea(dims, baseline);
  const perimeter = getPerimeter(dims, floorArea);
  const wallArea = WALL_IDS.has(scope.categoryId) ? Math.max(dims.width * (dims.length || dims.height || baseline.ceilingHeightM || 2.4), 0) : getWallArea(dims, baseline, floorArea);
  const roofSurface = getRoofSurface(scope, floorArea);
  const retainingArea = Math.max(dims.width * (dims.length || dims.height || 1), 0);
  const id = item.unitId;

  if (item.unit === 'allow') return item.quantity || 1;
  if (item.unit === 'each') return deriveEachQuantity(id, floorArea, perimeter, dims, item.quantity);
  if (item.unit === 'lm') return deriveLinearQuantity(id, perimeter, dims, item.quantity);
  if (item.unit === 'm2') return deriveAreaQuantity(id, floorArea, wallArea, roofSurface, retainingArea, item.quantity);
  return item.quantity || 1;
}

function deriveAreaQuantity(id: string, floorArea: number, wallArea: number, roofSurface: number, retainingArea: number, fallback: number): number {
  if (id.startsWith('rf-')) return round(roofSurface);
  if (id.startsWith('tl-floor') || id.startsWith('fl-') || id.startsWith('co-slab') || id.startsWith('pv-') || id === 'wp-liquid-mem') return round(floorArea);
  if (id.startsWith('tl-wall')) return round(Math.max(wallArea * 0.55, floorArea * 2.2));
  if (id.startsWith('pt-walls') || id === 'pt-prep' || id.startsWith('re-') || id.startsWith('cl-') || id.startsWith('in-wall') || id.startsWith('iw-')) return round(wallArea);
  if (id === 'pt-ceiling' || id === 'in-ceiling') return round(floorArea);
  if (id.startsWith('dk-') || id.startsWith('ls-') || id.startsWith('gs-')) return round(floorArea);
  if (id.startsWith('rw-concrete')) return round(retainingArea || floorArea);
  return fallback || 1;
}

function deriveLinearQuantity(id: string, perimeter: number, dims: Dims, fallback: number): number {
  if (id.startsWith('fn-') || id.startsWith('rw-ag') || id.startsWith('rw-drainage') || id.startsWith('rw-excavate')) return round(dims.width || perimeter);
  if (id.startsWith('rf-gutter')) return round(perimeter);
  if (id.startsWith('rf-ridge')) return round(dims.width || fallback || 1);
  if (id.startsWith('rf-battens')) return round(Math.max((dims.width * dims.length) * 2, fallback || 1));
  if (id.startsWith('co-footing') || id.startsWith('co-path')) return round(dims.width || fallback || 1);
  return fallback || 1;
}

function deriveEachQuantity(id: string, floorArea: number, perimeter: number, dims: Dims, fallback: number): number {
  if (id === 'el-downlight') return Math.max(fallback || 1, Math.ceil(floorArea / 5));
  if (id === 'el-gpo-double') return Math.max(fallback || 1, Math.ceil(floorArea / 10));
  if (id.startsWith('rw-posts')) return Math.max(1, Math.ceil((dims.width || perimeter) / 2.4) + 1);
  return fallback || 1;
}

function getFloorArea(dims: Dims, baseline: ProjectBaseline): number {
  const measured = Math.max((dims.width || 0) * (dims.length || 0), 0);
  return measured > 0 ? measured : Math.max(baseline.totalAreaM2 || 0, 0);
}

function getPerimeter(dims: Dims, floorArea: number): number {
  if (dims.width > 0 && dims.length > 0) return 2 * (dims.width + dims.length);
  return Math.sqrt(Math.max(floorArea, 1)) * 4;
}

function getWallArea(dims: Dims, baseline: ProjectBaseline, floorArea: number): number {
  return getPerimeter(dims, floorArea) * (dims.height || baseline.ceilingHeightM || 2.4);
}

function getRoofSurface(scope: QuoteScope, floorArea: number): number {
  const pitch = Number(scope.answers?.roof_pitch || 0);
  return floorArea * (pitch > 0 ? 1 / Math.cos(pitch * (Math.PI / 180)) : 1);
}

function areaDimsFromArea(area: number, height: number): Dims {
  const side = Math.sqrt(Math.max(area, 1));
  return { width: side, length: side, height };
}

function round(value: number): number {
  return Math.max(Math.round(value * 10) / 10, 0);
}

export function runDimensionPropagationSelfTest() {
  const baseline: ProjectBaseline = { totalAreaM2: 24, storeys: 'single', siteAccess: 'easy', ceilingHeightM: 2.4 };
  const retaining = makeScope('retainingWalls', { width: 12, length: 0, height: 0.9 }, [
    item('rw-concrete-sleeper', 'm2', 1),
    item('rw-ag-pipe', 'lm', 1),
    item('rw-posts', 'each', 1),
  ]);
  const roof = makeScope('roofing', { width: 10, length: 8, height: 2.4 }, [item('rf-sarking', 'm2', 1), item('rf-gutter', 'lm', 1)]);
  roof.answers = { roof_pitch: '30' };
  const garageSource = makeScope('flooring', { width: 6, length: 4, height: 2.4 }, [item('fl-carpet', 'm2', 1)]);
  const garageWalls = makeScope('internalWalls', { width: 0, length: 0, height: 2.4 }, [item('iw-plasterboard', 'm2', 1)]);
  const garageElectrical = makeScope('electrical', { width: 0, length: 0, height: 2.4 }, [item('el-downlight', 'each', 1), item('el-gpo-double', 'each', 1)]);

  const retainingResult = applyDimensionDrivenQuantities(retaining, baseline);
  const roofResult = applyDimensionDrivenQuantities(roof, baseline);
  const wallResult = propagateDimensionsFromSource(garageSource, garageWalls, baseline);
  const electricalResult = propagateDimensionsFromSource(garageSource, garageElectrical, baseline);

  return [
    { name: 'retaining wall area from length x height', pass: qty(retainingResult, 'rw-concrete-sleeper') === 10.8 },
    { name: 'retaining wall ag pipe uses length', pass: qty(retainingResult, 'rw-ag-pipe') === 12 },
    { name: 'retaining wall posts from length spacing', pass: qty(retainingResult, 'rw-posts') === 6 },
    { name: 'pitched roof surface area applied', pass: Math.abs(qty(roofResult, 'rf-sarking') - 92.4) < 0.2 },
    { name: 'roof gutter uses perimeter', pass: qty(roofResult, 'rf-gutter') === 36 },
    { name: 'garage area propagates to wall plasterboard', pass: qty(wallResult, 'iw-plasterboard') === 96 },
    { name: 'garage electrical lights from area', pass: qty(electricalResult, 'el-downlight') === 5 },
    { name: 'garage electrical GPOs from area', pass: qty(electricalResult, 'el-gpo-double') === 3 },
  ];
}

function makeScope(categoryId: string, dimensions: Dims, parametricItems: ParametricItem[]): QuoteScope {
  return { id: categoryId, categoryId, categoryLabel: categoryId, description: '', stages: [], dimensions, answers: {}, pcItems: [], inclusions: [], exclusions: [], parametricItems };
}

function item(unitId: string, unit: ParametricItem['unit'], quantity: number): ParametricItem {
  return { id: unitId, unitId, label: unitId, unit, rate: 1, quantity };
}

function qty(scope: QuoteScope, unitId: string): number {
  return scope.parametricItems?.find((entry) => entry.unitId === unitId)?.quantity || 0;
}