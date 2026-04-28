import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { Company, Project, Variation } from '../types/domain';
import { formatCurrency, formatDate } from './helpers';
import { PHASE_LABELS, PHASE_ORDER, groupBoqByPhase } from '../components/variationBuilder/phaseGrouping';
import { getProjectReviewFlags, reviewSummary } from './pricing/reviewFlags';


export function generatePDF(variation: Variation, project: Project, company: Company): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 15;
  let y = 20;

  // Letterhead
  if (company.logoUrl) {
    try {
      doc.addImage(company.logoUrl, 'PNG', margin, y, 40, 15);
    } catch {
      // fallback if image fails
    }
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text(company.name, pageWidth - margin, y + 8, { align: 'right' });

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`ABN: ${company.abn}`, pageWidth - margin, y + 15, { align: 'right' });
  if (company.licence) doc.text(company.licence, pageWidth - margin, y + 20, { align: 'right' });
  doc.text(company.phone, pageWidth - margin, y + 25, { align: 'right' });
  doc.text(company.email, pageWidth - margin, y + 30, { align: 'right' });

  y += 45;

  // Document Type
  const isQuote = variation.documentType === 'quote';
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text(isQuote ? 'QUOTATION' : 'VARIATION ORDER', pageWidth / 2, y, { align: 'center' });

  y += 10;

  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text(`Date: ${formatDate(variation.createdAt)}`, margin, y);
  if (variation.variationNumber) {
    doc.text(`Document: ${variation.variationNumber}`, pageWidth - margin, y, { align: 'right' });
  }

  y += 8;

  // Project & Customer
  doc.text(`Project: ${project.name}`, margin, y);
  y += 6;
  doc.text(`Address: ${project.address}`, margin, y);
  y += 6;
  doc.text(`Customer: ${project.customer.name} — ${project.customer.email}`, margin, y);
  if (project.customer.phone) {
    y += 6;
    doc.text(`Phone: ${project.customer.phone}`, margin, y);
  }

  y += 12;

  // Scopes & Phase Grouped BoQ
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Scope of Works', margin, y);
  y += 8;

  variation.scopes.forEach((scope, index) => {
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text(`${index + 1}. ${scope.categoryLabel}`, margin, y);
    y += 6;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    const splitDesc = doc.splitTextToSize(scope.description || '', pageWidth - margin * 2);
    doc.text(splitDesc, margin, y);
    y += splitDesc.length * 5 + 4;

    // Phase grouped items
    const grouped = groupBoqByPhase(scope.categoryId, scope.stages, scope.parametricItems || []);
    PHASE_ORDER.forEach((phase) => {
      const items = grouped[phase];
      if (items.length === 0) return;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.text(PHASE_LABELS[phase], margin, y);
      y += 6;

      const tableData = items.map(item => [
        item.label,
        item.trade,
        formatCurrency(item.cost),
      ]);

      autoTable(doc, {
        startY: y,
        head: [['Item', 'Trade', 'Cost']],
        body: tableData,
        margin: { left: margin },
        styles: { fontSize: 9, cellPadding: 2 },
        headStyles: { fillColor: [240, 240, 240], textColor: [0, 0, 0], fontStyle: 'bold' },
        tableWidth: pageWidth - margin * 2,
        didDrawPage: () => {
          y = (doc as any).lastAutoTable.finalY + 8;
        },
      });
      y = (doc as any).lastAutoTable.finalY + 12;
    });

    y += 8;
  });

  // Assumptions
  doc.setFontSize(10);
  doc.setFont('helvetica', 'italic');
  doc.text('Key assumptions: Rates are editable defaults based on 2025 market estimates. Items marked with an asterisk (*) are provisional and require supplier/subcontractor quote confirmation. Allowances are estimates and may vary by selection.', margin, y, { maxWidth: pageWidth - margin * 2 });
  y += 12;

  // Pricing Summary
  y += 5;
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Pricing Summary', margin, y);
  y += 10;

  const summaryData = [
    ['Trade Cost', formatCurrency(variation.pricing.tradeCost)],
    [`Overhead (${variation.pricing.overheadPercent}%)`, formatCurrency(variation.pricing.overhead)],
    [`Profit (${variation.pricing.profitPercent}%)`, formatCurrency(variation.pricing.profit)],
    [`Contingency (${variation.pricing.contingencyPercent}%)`, formatCurrency(variation.pricing.contingency)],
    ['GST (10%)', formatCurrency(variation.pricing.gst)],
    ['Total (incl. GST)', formatCurrency(variation.pricing.total)],
  ];

  autoTable(doc, {
    startY: y,
    head: [['Item', 'Amount']],
    body: summaryData,
    margin: { left: margin, right: margin },
    styles: { fontSize: 10 },
    headStyles: { fillColor: [0, 80, 160], textColor: [255, 255, 255] },
    columnStyles: { 0: { cellWidth: 80 }, 1: { halign: 'right' } },
    didDrawPage: () => {
      y = (doc as any).lastAutoTable.finalY + 15;
    },
  });

  y = (doc as any).lastAutoTable.finalY + 15;

  // Review flags
  const reviewFlags = getProjectReviewFlags(variation.scopes, variation.baseline);
  if (reviewFlags.length > 0) {
    const flagsSummary = reviewSummary(reviewFlags);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text(`Estimator Review Flags (${flagsSummary.critical} critical, ${flagsSummary.warning} warning)`, margin, y);
    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    reviewFlags.slice(0, 5).forEach((flag) => {
      doc.text(`• ${flag.label}: ${flag.action}`, margin, y, { maxWidth: pageWidth - margin * 2 });
      y += 5;
    });
    y += 4;
  }

  // Terms
  doc.setFontSize(9);
  doc.setFont('helvetica', 'italic');
  doc.text('This quotation is valid for 30 days. All prices are inclusive of GST unless otherwise stated. Payment terms as per building contract.', margin, y, { maxWidth: pageWidth - margin * 2 });
  y += 15;

  doc.setFont('helvetica', 'normal');
  doc.text('Thank you for the opportunity to quote.', margin, y);

  // Footer
  doc.setFontSize(8);
  doc.text(`Generated by Segal Build — ${new Date().toLocaleDateString('en-AU')}`, pageWidth / 2, 285, { align: 'center' });

  // Save
  const filename = isQuote
    ? `Quote-${project.name.replace(/\s+/g, '-')}.pdf`
    : `Variation-${variation.variationNumber || 'VAR'}-${project.name.replace(/\s+/g, '-')}.pdf`;

  doc.save(filename);
}
