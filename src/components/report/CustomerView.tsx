import type { Company, Variation, Project } from '../../types/domain';
import { formatCurrency } from '../../utils/helpers';
import { CustomerViewParts } from './CustomerViewParts';

type Props = {
  variation: Variation;
  project: Project;
  company: Company;
};

export function CustomerView({ variation, project, company }: Props) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
      {/* Letterhead */}
      <div className="flex items-start justify-between border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">{company.name}</h2>
          <p className="text-sm text-slate-500">ABN: {company.abn}</p>
          <p className="text-sm text-slate-500">{company.phone} · {company.email}</p>
        </div>
        <div className="text-right">
          <span className={`rounded px-2 py-0.5 text-xs font-bold ${variation.documentType === 'quote' ? 'bg-blue-600 text-white' : 'bg-amber-500 text-white'}`}>
            {variation.documentType === 'quote' ? 'QUOTATION' : 'VARIATION'}
          </span>
          {variation.variationNumber && <p className="text-sm text-slate-500 mt-1">{variation.variationNumber}</p>}
        </div>
      </div>

      {/* Project details */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-slate-500">Project</p>
          <p className="font-medium text-slate-900">{project.name}</p>
        </div>
        <div>
          <p className="text-slate-500">Address</p>
          <p className="font-medium text-slate-900">{project.address}</p>
        </div>
        <div>
          <p className="text-slate-500">Customer</p>
          <p className="font-medium text-slate-900">{project.customer.name}</p>
        </div>
        <div>
          <p className="text-slate-500">Date</p>
          <p className="font-medium text-slate-900">{new Date(variation.createdAt).toLocaleDateString()}</p>
        </div>
      </div>

      {/* Scopes */}
      <div className="space-y-4">
        {variation.scopes.map((scope) => (
          <div key={scope.id} className="space-y-2">
            <h3 className="font-semibold text-slate-900">{scope.categoryLabel}</h3>
            {scope.description && <p className="text-sm text-slate-600">{scope.description}</p>}
            <CustomerViewParts scope={scope} />
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="rounded-xl bg-slate-900 p-4 text-white">
        <div className="flex justify-between items-center">
          <span className="text-lg font-medium">Total (incl. GST)</span>
          <span className="text-2xl font-bold">{formatCurrency(variation.pricing.total)}</span>
        </div>
      </div>

      {/* Terms */}
      <div className="text-xs text-slate-400 space-y-1">
        <p>This {variation.documentType === 'quote' ? 'quotation' : 'variation'} is valid for 30 days from the date of issue.</p>
        <p>All prices are inclusive of GST unless otherwise stated.</p>
        <p>Payment terms: As per building contract.</p>
      </div>
    </div>
  );
}
