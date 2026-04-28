import { useState } from 'react';
import type { Company, Project, Variation } from '../../types/domain';
import { BuilderView } from './BuilderView';
import { CustomerView } from './CustomerView';
import { ProgressHub } from './ProgressHub';
import { ReportSendModal } from './ReportSendModal';
import { generatePDF } from '../../utils/pdfGenerator';

type Tab = 'builder' | 'customer' | 'progress';

type Props = {
  variation: Variation;
  project: Project;
  company: Company;
  onUpdate: (variation: Variation) => void;
};

export function VariationReport({ variation, project, company, onUpdate }: Props) {
  const [tab, setTab] = useState<Tab>('builder');
  const [showSendModal, setShowSendModal] = useState(false);

  const statusColor = variation.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : variation.status === 'sent' ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-600';
  const docBadge = variation.documentType === 'quote' ? 'QTE' : 'VAR';

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      {/* Header */}
      <div className="border-b border-slate-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className={`rounded px-2 py-0.5 text-xs font-bold ${variation.documentType === 'quote' ? 'bg-blue-600 text-white' : 'bg-amber-500 text-white'}`}>{docBadge}</span>
            <div>
              <h3 className="font-semibold text-slate-900">{variation.title}</h3>
              <p className="text-xs text-slate-500">{variation.description?.slice(0, 100)}{variation.description && variation.description.length > 100 ? '…' : ''}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusColor}`}>{variation.status}</span>
            <button onClick={() => generatePDF(variation, project, company)} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700">PDF</button>
            <button onClick={() => setShowSendModal(true)} className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700">Send</button>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-3 flex gap-1">
          {(['builder', 'customer', 'progress'] as Tab[]).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${t === tab ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
              {t === 'builder' ? 'Builder View' : t === 'customer' ? 'Customer Preview' : 'Progress Hub'}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="p-4">
        {tab === 'builder' && <BuilderView variation={variation} onUpdate={onUpdate} />}
        {tab === 'customer' && <CustomerView variation={variation} project={project} company={company} />}
        {tab === 'progress' && <ProgressHub variation={variation} onUpdate={onUpdate} />}
      </div>

      {showSendModal && (
        <ReportSendModal
          variation={variation}
          project={project}
          company={company}
          onClose={() => setShowSendModal(false)}
        />
      )}
    </div>
  );
}
