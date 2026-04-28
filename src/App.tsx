import { useState, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ProjectForm } from './components/ProjectForm';
import { SendWelcomeEmailModal } from './components/SendWelcomeEmailModal';
import { VariationBuilder } from './components/VariationBuilder';
import { ExternalQuoteModal } from './components/ExternalQuoteModal';
import { ProjectChat } from './components/ProjectChat';
// LoadingSpinner imported for future use
import { VariationReport } from './components/report/VariationReport';
import type { ExternalQuoteReference, Project, Variation } from './types/domain';
import { usePersistedAppState, createProject, selectProject, deleteProject, createVariation, updateVariation, hasApprovedQuote } from './logic/state';
import { generateId } from './utils/helpers';
import { getCompanyById } from './constants/companies';
import { downloadProjectExport } from './utils/helpers';
import { calculateQuote } from './utils/pricing/quoteCalculator';

export default function App() {
  const { state, setState } = usePersistedAppState();
  const [showBuilder, setShowBuilder] = useState(false);
  const [showExternalBaselineModal, setShowExternalBaselineModal] = useState(false);
  const [builderDocType, setBuilderDocType] = useState<'quote' | 'variation'>('quote');

  const activeProject = state.projects.find(p => p.id === state.activeProjectId);
  const activeCompany = getCompanyById(state.activeCompanyId);
  const variations = state.activeProjectId ? (state.variations[state.activeProjectId] || []) : [];

  const handleNewProject = useCallback(() => {
    setState(prev => ({ ...prev, uiState: { ...prev.uiState, showProjectForm: true } }));
  }, [setState]);

  const handleCreateProject = useCallback((data: { name: string; address: string; customerName: string; customerEmail: string; customerPhone: string; heroPhoto?: string }) => {
    const project: Project = {
      id: generateId(),
      name: data.name,
      address: data.address,
      customer: { name: data.customerName, email: data.customerEmail, phone: data.customerPhone },
      companyId: state.activeCompanyId,
      createdAt: new Date().toISOString(),
      heroPhoto: data.heroPhoto,
    };
    setState(prev => createProject(prev, project));
  }, [setState, state.activeCompanyId]);

  const handleSelectProject = useCallback((id: string) => {
    setState(prev => selectProject(prev, id));
  }, [setState]);

  const handleDeleteProject = useCallback((id: string) => {
    if (!confirm('Delete this project and all its data? This cannot be undone.')) return;
    setState(prev => deleteProject(prev, id));
  }, [setState]);

  const handleExportProject = useCallback((id: string) => {
    const project = state.projects.find(p => p.id === id);
    if (!project) return;
    const data = {
      projectName: project.name,
      address: project.address,
      customer: project.customer,
      variations: state.variations[id] || [],
      exportedAt: new Date().toISOString(),
    };
    downloadProjectExport(data);
  }, [state.projects, state.variations]);

  const handleSaveVariation = useCallback((variation: Variation) => {
    if (!state.activeProjectId) return;
    setState(prev => createVariation(prev, state.activeProjectId!, variation));
    setShowBuilder(false);
  }, [setState, state.activeProjectId]);

  const handleUpdateVariation = useCallback((variation: Variation) => {
    if (!state.activeProjectId) return;
    setState(prev => updateVariation(prev, state.activeProjectId!, variation));
  }, [setState, state.activeProjectId]);

  const handleNewQuote = useCallback(() => {
    setBuilderDocType('quote');
    setShowBuilder(true);
  }, []);

  const handleNewVariation = useCallback(() => {
    if (!activeProject) return;
    if (!hasApprovedQuote(state, activeProject.id)) {
      setShowExternalBaselineModal(true);
      return;
    }
    setBuilderDocType('variation');
    setShowBuilder(true);
  }, [activeProject, state]);

  const handleSaveExternalBaseline = useCallback((payload: ExternalQuoteReference) => {
    if (!state.activeProjectId || !activeProject) return;
    const now = new Date().toISOString();
    const baseline: Variation = {
      id: generateId(),
      title: `External Quote Baseline - ${payload.referenceNumber}`,
      description: payload.summaryScope,
      status: 'approved',
      documentType: 'quote',
      source: 'external',
      externalQuoteRef: payload,
      scopes: [],
      pricing: calculateQuote(payload.originalApprovedAmount, activeCompany.defaultOverheadPercent, activeCompany.defaultProfitPercent, 0),
      changeLog: [
        {
          id: generateId(),
          action: 'external-baseline-linked',
          timestamp: now,
          user: 'Builder',
          details: `Linked external quote ${payload.referenceNumber}`,
        },
      ],
      createdAt: now,
      updatedAt: now,
      internalNotes: payload.notes ? [payload.notes] : [],
    };

    setState(prev => createVariation(prev, state.activeProjectId!, baseline));
    setShowExternalBaselineModal(false);
    setBuilderDocType('variation');
    setShowBuilder(true);
  }, [activeCompany.defaultOverheadPercent, activeCompany.defaultProfitPercent, activeProject, setState, state.activeProjectId]);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar
        state={state}
        onSelectProject={handleSelectProject}
        onNewProject={handleNewProject}
        onDeleteProject={handleDeleteProject}
        onExportProject={handleExportProject}
        onSwitchCompany={(id) => setState(prev => ({ ...prev, activeCompanyId: id }))}
        onNewQuote={handleNewQuote}
        onNewVariation={handleNewVariation}
        onBackToWelcome={() => setState(prev => ({ ...prev, activeProjectId: null, uiState: { ...prev.uiState, view: 'welcome' } }))}
      />

      <main className="flex-1 relative overflow-y-auto">
        {!activeProject ? (
          <WelcomeScreen company={activeCompany} onNewProject={handleNewProject} />
        ) : (
          <div className="max-w-5xl mx-auto p-8 space-y-8">
            {/* Project Header */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              {activeProject.heroPhoto && (
                <div className="h-48 relative">
                  <img src={activeProject.heroPhoto} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <h1 className="text-3xl font-bold">{activeProject.name}</h1>
                    <p className="opacity-90">{activeProject.address}</p>
                  </div>
                  <div className="absolute bottom-6 right-6">
                    <span className="bg-white/20 backdrop-blur text-white px-3 py-1 rounded-full text-xs font-medium border border-white/20">
                      {variations.length} document(s)
                    </span>
                  </div>
                </div>
              )}
              <div className="p-6">
                {!activeProject.heroPhoto && <h1 className="text-2xl font-bold text-slate-900">{activeProject.name}</h1>}
                {!activeProject.heroPhoto && <p className="text-slate-500 mb-2">{activeProject.address}</p>}
                <p className="text-sm text-slate-500">
                  Customer: <span className="font-medium text-slate-700">{activeProject.customer.name}</span> ({activeProject.customer.email}){activeProject.customer.phone && ` | ${activeProject.customer.phone}`}
                </p>
                <div className="mt-4 flex gap-4">
                  {!activeProject.heroPhoto && <span className="text-xs text-slate-400">{variations.length} document(s)</span>}
                  {hasApprovedQuote(state, activeProject.id) && (
                    <span className="text-xs text-emerald-600 font-medium">✓ Quote Approved</span>
                  )}
                </div>
              </div>
            </div>

            {/* Variations / Reports */}
            {variations.length > 0 && (
              <div className="space-y-6">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">Documents</h2>
                {variations.map(v => (
                  <VariationReport key={v.id} variation={v} project={activeProject} company={activeCompany} onUpdate={handleUpdateVariation} />
                ))}
              </div>
            )}

            {variations.length === 0 && (
              <div className="bg-slate-100/50 rounded-2xl border-2 border-dashed border-slate-200 p-12 text-center">
                <div className="text-4xl mb-4">📋</div>
                <h3 className="font-bold text-slate-900 text-lg">No documents yet</h3>
                <p className="text-slate-500 max-w-sm mx-auto mb-6">Create your first quote to get started, then issue variations as needed.</p>
                <button onClick={handleNewQuote} className="bg-blue-600 text-white px-6 py-2 rounded-xl font-medium hover:bg-blue-700 transition-colors">Create Your First Quote</button>
              </div>
            )}

            {/* Project Chat */}
            <ProjectChat project={activeProject} />
          </div>
        )}
      </main>

      {state.uiState.showProjectForm && (
        <ProjectForm
          onSubmit={handleCreateProject}
          onCancel={() => setState(prev => ({ ...prev, uiState: { ...prev.uiState, showProjectForm: false } }))}
        />
      )}

      {state.uiState.showWelcomeEmail && activeProject && (
        <SendWelcomeEmailModal
          projectName={activeProject.name}
          customerName={activeProject.customer.name}
          customerEmail={activeProject.customer.email}
          customerPhone={activeProject.customer.phone}
          company={activeCompany}
          onClose={() => setState(prev => ({ ...prev, uiState: { ...prev.uiState, showWelcomeEmail: false } }))}
        />
      )}

      {showBuilder && activeProject && (
        <VariationBuilder
          project={activeProject}
          documentType={builderDocType}
          existingQuotes={variations}
          companyOH={activeCompany.defaultOverheadPercent}
          companyProfit={activeCompany.defaultProfitPercent}
          onSave={handleSaveVariation}
          onCancel={() => setShowBuilder(false)}
        />
      )}

      {showExternalBaselineModal && (
        <ExternalQuoteModal
          onCancel={() => setShowExternalBaselineModal(false)}
          onSubmit={handleSaveExternalBaseline}
        />
      )}
    </div>
  );
}
