import { useState } from 'react';
import { Copy, Mail, MessageSquare, X } from 'lucide-react';
import type { Company, Variation, Project } from '../../types/domain';
import { formatCurrency } from '../../utils/helpers';

type Props = {
  variation: Variation;
  project: Project;
  company: Company;
  onClose: () => void;
};

export function ReportSendModal({ variation, project, company, onClose }: Props) {
  const [copied, setCopied] = useState(false);

  const buildMessage = () => {
    const lines = [
      `Hi ${project.customer.name},`,
      '',
      `Please find attached the ${variation.documentType === 'quote' ? 'quotation' : 'variation'} for "${project.name}".`,
      '',
      `Total: ${formatCurrency(variation.pricing.total)} (incl. GST)`,
      '',
      `Scopes included:`,
      ...variation.scopes.map(s => `• ${s.categoryLabel}`),
      '',
      `Please review and let us know if you have any questions.`,
      '',
      `Kind regards,`,
      `${company.name}`,
      `${company.phone}`,
    ];
    return lines.join('\n');
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(buildMessage());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleGmail = () => {
    const text = buildMessage();
    const subject = encodeURIComponent(`${variation.documentType === 'quote' ? 'Quotation' : 'Variation'} — ${project.name}`);
    window.open(`https://mail.google.com/mail/?view=cm&to=${project.customer.email}&su=${subject}&body=${encodeURIComponent(text)}`, '_blank');
  };

  const handleMail = () => {
    const text = buildMessage();
    const subject = encodeURIComponent(`${variation.documentType === 'quote' ? 'Quotation' : 'Variation'} — ${project.name}`);
    window.location.href = `mailto:${project.customer.email}?subject=${subject}&body=${encodeURIComponent(text)}`;
  };

  const handleWhatsApp = () => {
    const text = buildMessage();
    const phone = (project.customer.phone || '').replace(/\D/g, '');
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleSMS = () => {
    const text = buildMessage();
    const phone = (project.customer.phone || '').replace(/\D/g, '');
    window.open(`sms:${phone}?body=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900">Send {variation.documentType === 'quote' ? 'Quotation' : 'Variation'}</h2>
          <button onClick={onClose} className="rounded-lg p-2 hover:bg-slate-100"><X className="h-5 w-5" /></button>
        </div>

        <div className="p-6 space-y-3">
          <p className="text-sm text-slate-500">To: {project.customer.name} ({project.customer.email})</p>

          <div className="grid grid-cols-2 gap-3">
            <button onClick={handleGmail} className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium hover:bg-slate-50">
              <Mail className="h-4 w-4" /> Gmail
            </button>
            <button onClick={handleMail} className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium hover:bg-slate-50">
              <Mail className="h-4 w-4" /> Mail App
            </button>
            <button onClick={handleCopy} className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium hover:bg-slate-50">
              <Copy className="h-4 w-4" /> {copied ? 'Copied!' : 'Copy'}
            </button>
            <button onClick={handleWhatsApp} disabled={!project.customer.phone} className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium hover:bg-slate-50 disabled:opacity-50">
              <MessageSquare className="h-4 w-4" /> WhatsApp
            </button>
          </div>

          <button onClick={handleSMS} disabled={!project.customer.phone} className="w-full flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium hover:bg-slate-50 disabled:opacity-50">
            SMS
          </button>
        </div>
      </div>
    </div>
  );
}
