# Data Types — Phase 2

## Core Types
```ts
export type Archetype = 'assembly' | 'trade' | 'element' | 'compliance';
export type DimensionMode = 'area' | 'linear' | 'wall' | 'room' | 'item' | 'roof' | 'none';

export interface WorkCategory {
  id: string;
  label: string;
  archetype: Archetype;
  dimensionMode: DimensionMode;
  usesParametric: boolean;
  supportsPcItems: boolean;
  bundles?: string[];
}

export interface Project {
  id: string;
  name: string;
  address: string;
  customer: ProjectCustomer;
  companyId: string;
  heroPhoto?: string;
  geminiApiKey?: string;
}

export interface Variation {
  id: string;
  title: string;
  documentType: 'quote' | 'variation';
  status: 'draft' | 'sent' | 'approved' | 'rejected';
  scopes: QuoteScope[];
  pricing: QuotePricing;
  baseline?: ProjectBaseline;
}

export interface QuoteScope {
  id: string;
  categoryId: string;
  categoryLabel: string;
  description: string;
  stages: JobStage[];
  dimensions: { width: number; length: number; height: number };
  parametricItems?: ParametricItem[];
}

export interface QuotePricing {
  tradeCost: number;
  overhead: number;
  profit: number;
  contingency: number;
  gst: number;
  total: number;
}
```

## Key Rules
- `dimensionMode` is sacred — never ask for width on Internal Walls, never ask area for smoke alarms
- `bundles` are metadata only — do not hide, block, or auto-price categories
- Room assemblies remain manual templates only unless builder explicitly adds them
- All rates remain editable defaults
