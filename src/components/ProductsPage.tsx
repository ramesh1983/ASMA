import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  GraduationCap,
  BrainCircuit,
  ShieldCheck,
  Server,
  Search,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Layers,
  Smartphone,
  Wallet,
  KeyRound,
  Lock,
  Cpu,
  Terminal,
  GitBranch,
  Activity,
  Database,
  Globe2,
  Sparkles,
  Copy,
  Check,
} from 'lucide-react';
import {
  PRODUCT_OVERVIEW,
  CAPABILITY_PILLARS,
  ERP_37_MODULES,
  ERP_MODULE_GROUPS,
  ARCHITECTURE_15_LAYERS,
  MICROSERVICES_TOPOLOGY,
  KEYCLOAK_PORTAL_ROLES,
  KEDA_SCALED_OBJECTS,
  KAFKA_EVENT_TOPICS,
  AI_CAPABILITIES,
  ENTERPRISE_FINANCE_HIGHLIGHTS,
  MOBILE_APPS_SUITE,
  DEPLOYMENT_STRATEGIES,
  SECURITY_AND_COMPLIANCE_ITEMS,
  CICD_PIPELINE_STAGES,
  TENANCY_COMPARISON,
  ProductExplorerTab,
  ErpModuleGroup,
  ArchitectureLayerSpec,
} from '../data/productsData';

interface ProductsPageProps {
  onOpenConsultation: (serviceTitle?: string) => void;
  initialExplorerTab?: ProductExplorerTab;
  labels: {
    kicker: string;
    title: string;
    subtitle: string;
    ctaDemo: string;
    ctaExplore: string;
  };
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onOpenConsultation,
  initialExplorerTab = 'erp-modules',
  labels,
}) => {
  const [activeTab, setActiveTab] = useState<ProductExplorerTab>(initialExplorerTab);
  const [moduleGroupFilter, setModuleGroupFilter] = useState<'All' | ErpModuleGroup>('All');
  const [moduleSearch, setModuleSearch] = useState<string>('');
  const [expandedModuleId, setExpandedModuleId] = useState<number | null>(1);
  const [selectedRoleKey, setSelectedRoleKey] = useState<'student' | 'faculty' | 'dean' | 'admin'>('dean');
  const [serviceCategoryFilter, setServiceCategoryFilter] = useState<string>('ALL');
  const [layerCategoryFilter, setLayerCategoryFilter] = useState<string>('All');
  const [selectedLayer, setSelectedLayer] = useState<ArchitectureLayerSpec>(ARCHITECTURE_15_LAYERS[0]);
  const [copiedCmdId, setCopiedCmdId] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(initialExplorerTab);
  }, [initialExplorerTab]);

  const filteredModules = useMemo(() => {
    const q = moduleSearch.trim().toLowerCase();
    return ERP_37_MODULES.filter((mod) => {
      const matchesGroup = moduleGroupFilter === 'All' || mod.group === moduleGroupFilter;
      if (!matchesGroup) return false;
      if (!q) return true;
      return (
        mod.code.toLowerCase().includes(q) ||
        mod.title.toLowerCase().includes(q) ||
        mod.summary.toLowerCase().includes(q) ||
        mod.boardCoverage.some((b) => b.toLowerCase().includes(q)) ||
        mod.keyFeatures.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [moduleGroupFilter, moduleSearch]);

  const filteredMicroservices = useMemo(() => {
    if (serviceCategoryFilter === 'ALL') return MICROSERVICES_TOPOLOGY;
    return MICROSERVICES_TOPOLOGY.filter((svc) => svc.category === serviceCategoryFilter);
  }, [serviceCategoryFilter]);

  const filteredLayers = useMemo(() => {
    if (layerCategoryFilter === 'All') return ARCHITECTURE_15_LAYERS;
    return ARCHITECTURE_15_LAYERS.filter((layer) => layer.category === layerCategoryFilter);
  }, [layerCategoryFilter]);

  const activeRole =
    KEYCLOAK_PORTAL_ROLES.find((r) => r.role === selectedRoleKey) || KEYCLOAK_PORTAL_ROLES[2];

  const getPillarIcon = (id: ProductExplorerTab) => {
    switch (id) {
      case 'erp-modules':
        return <GraduationCap className="h-5 w-5 text-[#B45309] dark:text-[#F59E0B]" />;
      case 'enterprise-ai':
        return <BrainCircuit className="h-5 w-5 text-[#B45309] dark:text-[#F59E0B]" />;
      case 'security':
        return <ShieldCheck className="h-5 w-5 text-[#B45309] dark:text-[#F59E0B]" />;
      case 'devops':
        return <Server className="h-5 w-5 text-[#B45309] dark:text-[#F59E0B]" />;
    }
  };

  const jumpToExplorer = (tab: ProductExplorerTab) => {
    setActiveTab(tab);
    const el = document.getElementById('product-explorer-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyCommand = (id: string, cmd: string) => {
    try {
      navigator.clipboard?.writeText(cmd);
      setCopiedCmdId(id);
      setTimeout(() => setCopiedCmdId(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const explorerTabs: { id: ProductExplorerTab; label: string; icon: React.ReactNode }[] = [
    { id: 'erp-modules', label: 'Education ERP (37 Modules)', icon: <GraduationCap className="h-4 w-4" /> },
    { id: 'enterprise-ai', label: 'Enterprise, Mobile & AI', icon: <Sparkles className="h-4 w-4" /> },
    { id: 'security', label: 'Keycloak Auth & Tenancy', icon: <KeyRound className="h-4 w-4" /> },
    { id: 'devops', label: 'SRE, Cloud & KEDA', icon: <Activity className="h-4 w-4" /> },
  ];

  const moduleGroupCounts = useMemo(() => {
    const counts: Record<string, number> = { All: ERP_37_MODULES.length };
    ERP_MODULE_GROUPS.forEach((g) => {
      counts[g] = ERP_37_MODULES.filter((m) => m.group === g).length;
    });
    return counts;
  }, []);

  return (
    <div>
      {/* Product Hero / Overview */}
      <section
        id="page-hero-boundary"
        className="relative overflow-hidden border-b border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-[#141414]/45 py-12 lg:py-16"
      >
        <div
          className="pointer-events-none absolute -top-28 right-1/4 h-80 w-80 rounded-full bg-[#F59E0B]/12 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-10 h-64 w-64 rounded-full bg-[#FBBF24]/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B45309]/30 dark:border-[#F59E0B]/30 bg-[#B45309]/5 dark:bg-[#F59E0B]/10 px-3 py-1 text-xs font-medium text-[#B45309] dark:text-[#F59E0B]">
                <Layers className="h-3.5 w-3.5" />
                <span>{labels.kicker}</span>
              </div>

              <h1
                className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                {PRODUCT_OVERVIEW.name}{' '}
                <span className="bg-gradient-to-r from-[#B45309] via-[#F59E0B] to-[#FBBF24] bg-clip-text text-transparent">
                  Platform
                </span>
              </h1>

              <p className="mt-2 font-mono text-xs text-neutral-500 dark:text-neutral-400">
                {PRODUCT_OVERVIEW.subtitle} · {PRODUCT_OVERVIEW.regionAndSovereignty}
              </p>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
                {PRODUCT_OVERVIEW.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenConsultation('Software Engineering & Custom Development')}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F59E0B] px-6 py-3 text-sm font-semibold text-[#0A0A0A] shadow-lg shadow-[#F59E0B]/20 hover:bg-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{labels.ctaDemo}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpToExplorer('erp-modules')}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white/80 dark:bg-[#0A0A0A]/60 px-6 py-3 text-sm font-semibold text-neutral-800 dark:text-neutral-100 hover:border-[#F59E0B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{labels.ctaExplore}</span>
                </button>
              </div>
            </div>

            {/* Verified Architecture Stats Panel */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-3.5">
                {PRODUCT_OVERVIEW.stats.map((stat) => (
                  <div
                    key={stat.id}
                    className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/90 dark:bg-[#0A0A0A]/80 p-5 flex flex-col justify-between"
                  >
                    <div className="font-display text-3xl sm:text-4xl font-bold tabular-nums text-[#B45309] dark:text-[#F59E0B]">
                      {stat.value}
                    </div>
                    <div className="mt-2 font-display text-sm font-bold text-neutral-900 dark:text-white">
                      {stat.label}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {stat.detail}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-3 text-[11px] font-mono text-neutral-500 dark:text-neutral-400 text-right">
                {PRODUCT_OVERVIEW.repoContext}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Capability Pillars */}
      <section className="py-16 lg:py-20 border-b border-neutral-200/80 dark:border-neutral-800/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-medium text-[#B45309] dark:text-[#F59E0B]">
              01 · Core Platform Capabilities
            </div>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Four Integrated Pillars of {PRODUCT_OVERVIEW.name}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
              {labels.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {CAPABILITY_PILLARS.map((pillar) => {
              const isSelected = activeTab === pillar.id;
              return (
                <motion.article
                  key={pillar.id}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.16 }}
                  className={`rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition-colors ${
                    isSelected
                      ? 'border-[#B45309] dark:border-[#F59E0B] bg-[#B45309]/5 dark:bg-[#141414]/90'
                      : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141414]/55 hover:border-[#B45309]/60 dark:hover:border-[#F59E0B]/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-semibold text-[#B45309] dark:text-[#F59E0B]">
                          {pillar.index}
                        </span>
                        <span className="rounded bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 font-mono text-[10px] font-medium text-neutral-700 dark:text-neutral-300">
                          {pillar.badge}
                        </span>
                      </div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#0A0A0A]">
                        {getPillarIcon(pillar.id)}
                      </div>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-neutral-900 dark:text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {pillar.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {pillar.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-neutral-700 dark:text-neutral-200"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B45309] dark:text-[#F59E0B]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-neutral-200/70 dark:border-neutral-800">
                    <button
                      type="button"
                      onClick={() => jumpToExplorer(pillar.id)}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#B45309] dark:text-[#F59E0B] hover:underline cursor-pointer"
                    >
                      <span>Inspect {pillar.shortLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Platform Explorer */}
      <section
        id="product-explorer-section"
        className="py-16 lg:py-24 scroll-mt-20 bg-neutral-100/60 dark:bg-[#0A0A0A]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="text-xs font-medium text-[#B45309] dark:text-[#F59E0B]">
                02 · Interactive Platform Explorer
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
                Explore Every Module, Role &amp; Cloud Layer
              </h2>
            </div>

            <div
              className="flex flex-wrap items-center gap-1.5 rounded-xl bg-neutral-200/80 dark:bg-[#141414] p-1 border border-neutral-200 dark:border-neutral-800"
              role="tablist"
              aria-label="Product Explorer Tabs"
            >
              {explorerTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-white dark:bg-[#F59E0B] text-neutral-900 dark:text-[#0A0A0A] font-semibold shadow-xs'
                        : 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* TAB 1: EDUCATION ERP (37 MODULES) */}
          {activeTab === 'erp-modules' && (
            <div className="mt-8 space-y-6">
              <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141414]/65 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['All', ...ERP_MODULE_GROUPS] as const).map((grp) => {
                    const active = moduleGroupFilter === grp;
                    return (
                      <button
                        key={grp}
                        type="button"
                        onClick={() => setModuleGroupFilter(grp)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#141414] text-white dark:bg-[#F59E0B] dark:text-[#0A0A0A] font-semibold'
                            : 'bg-neutral-100 dark:bg-[#0A0A0A] text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800 hover:border-[#F59E0B]/60'
                        }`}
                      >
                        {grp} ({moduleGroupCounts[grp]})
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full lg:w-80">
                  <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                  <input
                    type="text"
                    value={moduleSearch}
                    onChange={(e) => setModuleSearch(e.target.value)}
                    placeholder="Filter modules (e.g. EMIS, Fees, LMS)..."
                    aria-label="Filter ERP modules"
                    className="w-full rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#0A0A0A] pl-9 pr-3 py-2 text-xs text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                Showing {filteredModules.length} of {ERP_37_MODULES.length} modules
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredModules.map((mod) => {
                  const isExpanded = expandedModuleId === mod.id;
                  return (
                    <div
                      key={mod.id}
                      className={`rounded-2xl border p-5 transition-colors flex flex-col justify-between ${
                        isExpanded
                          ? 'border-[#B45309] dark:border-[#F59E0B]/70 bg-white dark:bg-[#141414]'
                          : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141414]/55 hover:border-neutral-300 dark:hover:border-neutral-700'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold text-[#B45309] dark:text-[#F59E0B]">
                            {mod.code}
                          </span>
                          <span className="rounded bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 text-[10px] font-medium text-neutral-600 dark:text-neutral-300 truncate max-w-[180px]">
                            {mod.group}
                          </span>
                        </div>
                        <h3 className="mt-2.5 font-display text-base font-bold text-neutral-900 dark:text-white">
                          {mod.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                          {mod.summary}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {mod.boardCoverage.map((tag) => (
                            <span
                              key={tag}
                              className="rounded border border-[#B45309]/25 dark:border-[#F59E0B]/25 bg-[#B45309]/5 dark:bg-[#F59E0B]/10 px-1.5 py-0.5 font-mono text-[10px] text-[#B45309] dark:text-[#FBBF24]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {isExpanded && (
                          <ul className="mt-4 pt-3 border-t border-neutral-200 dark:border-neutral-800 space-y-1.5">
                            {mod.keyFeatures.map((feat) => (
                              <li
                                key={feat}
                                className="flex items-start gap-2 text-xs text-neutral-700 dark:text-neutral-200"
                              >
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B45309] dark:text-[#F59E0B]" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setExpandedModuleId(isExpanded ? null : mod.id)}
                        className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/80 inline-flex items-center justify-between text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-[#B45309] dark:hover:text-[#F59E0B] cursor-pointer"
                      >
                        <span>{isExpanded ? 'Hide key features' : 'View key features'}</span>
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>

              {filteredModules.length === 0 && (
                <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141414]/60 p-10 text-center">
                  <p className="font-display text-sm font-semibold text-neutral-900 dark:text-white">
                    No modules matched “{moduleSearch}”
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setModuleSearch('');
                      setModuleGroupFilter('All');
                    }}
                    className="mt-3 text-xs font-semibold text-[#B45309] dark:text-[#F59E0B] hover:underline cursor-pointer"
                  >
                    Reset module filters
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: ENTERPRISE FINANCE, MOBILE & AI */}
          {activeTab === 'enterprise-ai' && (
            <div className="mt-8 space-y-8">
              {/* AI Capabilities */}
              <div>
                <div className="flex items-center gap-2 text-sm font-bold font-display text-neutral-900 dark:text-white mb-4">
                  <BrainCircuit className="h-5 w-5 text-[#B45309] dark:text-[#F59E0B]" />
                  <span>Autonomous AI Copilots &amp; RAG Intelligence</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {AI_CAPABILITIES.map((ai) => (
                    <div
                      key={ai.title}
                      className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141414]/65 p-5"
                    >
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#B45309] dark:text-[#F59E0B]">
                        {ai.category}
                      </div>
                      <h3 className="mt-2 font-display text-base font-bold text-neutral-900 dark:text-white">
                        {ai.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                        {ai.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Enterprise Finance & Accounting */}
              <div>
                <div className="flex items-center gap-2 text-sm font-bold font-display text-neutral-900 dark:text-white mb-4">
                  <Wallet className="h-5 w-5 text-[#B45309] dark:text-[#F59E0B]" />
                  <span>Enterprise Finance, General Ledger &amp; Payroll</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {ENTERPRISE_FINANCE_HIGHLIGHTS.map((fin) => (
                    <div
                      key={fin.title}
                      className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141414]/65 p-5"
                    >
                      <h3 className="font-display text-base font-bold text-neutral-900 dark:text-white">
                        {fin.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                        {fin.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Flutter Native Mobile Suite */}
              <div>
                <div className="flex items-center gap-2 text-sm font-bold font-display text-neutral-900 dark:text-white mb-4">
                  <Smartphone className="h-5 w-5 text-[#B45309] dark:text-[#F59E0B]" />
                  <span>Native Mobile Suite (Flutter) &amp; Role Views</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {MOBILE_APPS_SUITE.map((app) => (
                    <div
                      key={app.name}
                      className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141414]/65 p-5"
                    >
                      <div className="font-mono text-[10px] text-[#B45309] dark:text-[#FBBF24]">
                        {app.stack}
                      </div>
                      <h3 className="mt-1.5 font-display text-sm font-bold text-neutral-900 dark:text-white">
                        {app.name}
                      </h3>
                      <ul className="mt-3 space-y-1.5">
                        {app.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B45309] dark:text-[#F59E0B]" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: KEYCLOAK AUTH, MULTI-TENANCY & SECURITY */}
          {activeTab === 'security' && (
            <div className="mt-8 space-y-8">
              {/* Interactive Keycloak Realm Role Explorer */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold font-display text-neutral-900 dark:text-white">
                    <KeyRound className="h-5 w-5 text-[#B45309] dark:text-[#F59E0B]" />
                    <span>
                      Keycloak Realm Roles (
                      <code className="font-mono text-xs text-[#B45309] dark:text-[#FBBF24]">
                        edunexus-erp
                      </code>
                      )
                    </span>
                  </div>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400">
                    Select a portal role defined in the source Keycloak OIDC RBAC configuration to inspect its assurance level, scope, and composite roles.
                  </p>
                  <div className="space-y-2.5">
                    {KEYCLOAK_PORTAL_ROLES.map((r) => {
                      const active = r.role === selectedRoleKey;
                      return (
                        <button
                          key={r.role}
                          type="button"
                          onClick={() => setSelectedRoleKey(r.role)}
                          className={`w-full text-left rounded-xl border p-4 transition-colors cursor-pointer ${
                            active
                              ? 'border-[#B45309] dark:border-[#F59E0B] bg-[#B45309]/8 dark:bg-[#F59E0B]/15'
                              : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141414]/60 hover:border-neutral-300 dark:hover:border-neutral-700'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-sm font-bold text-neutral-900 dark:text-white">
                              {r.displayName}
                            </span>
                            <span className="rounded bg-neutral-100 dark:bg-[#0A0A0A] px-2 py-0.5 font-mono text-[10px] text-[#B45309] dark:text-[#FBBF24]">
                              {r.realmRoleName}
                            </span>
                          </div>
                          <div className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
                            {r.isolationScope} · {r.authLevel}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-7 rounded-2xl border border-neutral-200 dark:border-[#F59E0B]/35 bg-white dark:bg-[#141414]/85 p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#B45309] dark:text-[#F59E0B]">
                      RFC 7519 · OIDC Core 1.0 · RS256 JWT
                    </span>
                    <span className="rounded-full border border-[#B45309]/30 dark:border-[#F59E0B]/30 bg-[#B45309]/5 dark:bg-[#F59E0B]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#B45309] dark:text-[#FBBF24]">
                      {activeRole.isolationScope}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold text-neutral-900 dark:text-white">
                    {activeRole.displayName}
                  </h3>
                  <div className="mt-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    {activeRole.personaTitle}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {activeRole.description}
                  </p>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#0A0A0A] p-3.5">
                      <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
                        Assurance / Auth Level
                      </div>
                      <div className="mt-1 font-mono text-xs font-semibold text-neutral-900 dark:text-white">
                        {activeRole.authLevel}
                      </div>
                    </div>
                    <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#0A0A0A] p-3.5">
                      <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
                        Token Lifetime
                      </div>
                      <div className="mt-1 font-mono text-xs font-semibold text-neutral-900 dark:text-white">
                        {activeRole.tokenLifetime}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                      Composite Roles Hierarchy
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeRole.compositeRoles.map((cr) => (
                        <span
                          key={cr}
                          className="rounded-md border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#0A0A0A] px-2 py-1 font-mono text-[11px] text-neutral-700 dark:text-neutral-200"
                        >
                          {cr}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                    <div className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                      Key Access Scopes
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {activeRole.sampleCapabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B45309] dark:text-[#F59E0B]" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Dual Multi-Tenancy Deployment Models */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {TENANCY_COMPARISON.map((t) => (
                  <div
                    key={t.model}
                    className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141414]/65 p-6"
                  >
                    <div className="flex items-center gap-2">
                      <Globe2 className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" />
                      <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-white">
                        {t.model}
                      </h3>
                    </div>
                    <dl className="mt-4 space-y-2.5 text-xs">
                      <div>
                        <dt className="text-neutral-500 dark:text-neutral-400">Isolation</dt>
                        <dd className="font-medium text-neutral-800 dark:text-neutral-200">{t.isolation}</dd>
                      </div>
                      <div>
                        <dt className="text-neutral-500 dark:text-neutral-400">Gateway Routing</dt>
                        <dd className="font-medium text-neutral-800 dark:text-neutral-200">{t.gateway}</dd>
                      </div>
                      <div>
                        <dt className="text-neutral-500 dark:text-neutral-400">Compute Model</dt>
                        <dd className="font-medium text-neutral-800 dark:text-neutral-200">{t.compute}</dd>
                      </div>
                      <div>
                        <dt className="text-neutral-500 dark:text-neutral-400">Best For</dt>
                        <dd className="font-semibold text-[#B45309] dark:text-[#FBBF24]">{t.bestFor}</dd>
                      </div>
                    </dl>
                  </div>
                ))}
              </div>

              {/* Security & Compliance Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {SECURITY_AND_COMPLIANCE_ITEMS.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141414]/60 p-4"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-neutral-900 dark:text-white">
                      <Lock className="h-3.5 w-3.5 text-[#B45309] dark:text-[#F59E0B]" />
                      <span>{item.label}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SRE, CLOUD, DEVOPS & KEDA */}
          {activeTab === 'devops' && (
            <div className="mt-8 space-y-8">
              {/* 18 Microservices Topology Table */}
              <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141414]/65 overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 p-5">
                  <div>
                    <div className="flex items-center gap-2 font-display text-base font-bold text-neutral-900 dark:text-white">
                      <Database className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" />
                      <span>18 Microservices Topology &amp; Kong Routes</span>
                    </div>
                    <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                      Ports and ingress prefixes sourced directly from the README.md topology matrix.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'ALL', label: 'All (18)' },
                      { id: 'Core Academic & Student', label: 'Academic' },
                      { id: 'Administration & Finance', label: 'Finance & Admin' },
                      { id: 'Campus Life & Operations', label: 'Campus Ops' },
                      { id: 'Intelligence & Gateway', label: 'AI & Gateway' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setServiceCategoryFilter(f.id)}
                        className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                          serviceCategoryFilter === f.id
                            ? 'bg-[#141414] text-white dark:bg-[#F59E0B] dark:text-[#0A0A0A] font-semibold'
                            : 'bg-neutral-100 dark:bg-[#0A0A0A] text-neutral-600 dark:text-neutral-300'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-neutral-50 dark:bg-[#0A0A0A] text-neutral-500 dark:text-neutral-400 border-b border-neutral-200 dark:border-neutral-800">
                      <tr>
                        <th className="py-3 px-4 font-semibold">Microservice</th>
                        <th className="py-3 px-4 font-semibold">Runtime</th>
                        <th className="py-3 px-4 font-semibold">Port</th>
                        <th className="py-3 px-4 font-semibold">Kong Path</th>
                        <th className="py-3 px-4 font-semibold">Backing Store</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/70">
                      {filteredMicroservices.map((svc) => (
                        <tr
                          key={svc.name}
                          className="hover:bg-neutral-50 dark:hover:bg-[#0A0A0A]/50 transition-colors"
                        >
                          <td className="py-2.5 px-4 font-mono font-semibold text-neutral-900 dark:text-white whitespace-nowrap">
                            {svc.name}
                          </td>
                          <td className="py-2.5 px-4 text-neutral-700 dark:text-neutral-300 whitespace-nowrap">
                            {svc.runtime}
                          </td>
                          <td className="py-2.5 px-4 font-mono text-[#B45309] dark:text-[#FBBF24] tabular-nums">
                            {svc.port}
                          </td>
                          <td className="py-2.5 px-4 font-mono text-neutral-600 dark:text-neutral-400 whitespace-nowrap">
                            {svc.kongPath}
                          </td>
                          <td className="py-2.5 px-4 text-neutral-700 dark:text-neutral-300 whitespace-nowrap">
                            {svc.target}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* KEDA Autoscaling & Kafka Topics */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141414]/65 p-6">
                  <div className="flex items-center gap-2 font-display text-base font-bold text-neutral-900 dark:text-white">
                    <Cpu className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" />
                    <span>KEDA Event-Driven Autoscaling Specs</span>
                  </div>
                  <div className="mt-4 space-y-3">
                    {KEDA_SCALED_OBJECTS.map((so) => (
                      <div
                        key={so.name}
                        className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#0A0A0A]/80 p-3.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-neutral-900 dark:text-white">
                            {so.name}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <span className="rounded bg-[#B45309]/10 dark:bg-[#F59E0B]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#B45309] dark:text-[#FBBF24]">
                              {so.kind}
                            </span>
                            <span className="font-mono text-[11px] text-neutral-600 dark:text-neutral-300 tabular-nums">
                              {so.minReplicas}–{so.maxReplicas} replicas
                            </span>
                          </span>
                        </div>
                        <div className="mt-1 text-[11px] text-neutral-500 dark:text-neutral-400">
                          Target: <span className="font-mono">{so.targetDeployment}</span>
                        </div>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {so.triggers.map((tr) => (
                            <span
                              key={tr}
                              className="rounded border border-neutral-200 dark:border-neutral-700 px-1.5 py-0.5 text-[10px] text-neutral-600 dark:text-neutral-300"
                            >
                              {tr}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-6">
                  <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141414]/65 p-6">
                    <div className="flex items-center gap-2 font-display text-base font-bold text-neutral-900 dark:text-white">
                      <Activity className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" />
                      <span>Kafka Domain Event Topics</span>
                    </div>
                    <div className="mt-4 space-y-2.5">
                      {KAFKA_EVENT_TOPICS.map((kt) => (
                        <div
                          key={kt.topic}
                          className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#0A0A0A]/80 p-3"
                        >
                          <div className="font-mono text-[11px] font-semibold text-[#B45309] dark:text-[#FBBF24] break-all">
                            {kt.topic}
                          </div>
                          <div className="mt-1 flex items-center justify-between text-[11px] text-neutral-600 dark:text-neutral-400">
                            <span>{kt.domain}</span>
                            <span className="font-mono tabular-nums whitespace-nowrap ml-2">
                              P:{kt.partitions} · RF:{kt.replicationFactor}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141414]/65 p-6">
                    <div className="flex items-center gap-2 font-display text-base font-bold text-neutral-900 dark:text-white">
                      <GitBranch className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" />
                      <span>CI/CD &amp; DevSecOps Pipeline Stages</span>
                    </div>
                    <div className="mt-4 space-y-2.5">
                      {CICD_PIPELINE_STAGES.map((stage) => (
                        <div key={stage.step} className="flex items-start gap-3">
                          <span className="font-mono text-xs font-bold text-[#B45309] dark:text-[#F59E0B]">
                            {stage.step}
                          </span>
                          <div>
                            <div className="text-xs font-semibold text-neutral-900 dark:text-white">
                              {stage.name}
                            </div>
                            <div className="text-[11px] text-neutral-600 dark:text-neutral-400">
                              {stage.detail}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 4 EKS Deployment Strategies */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {DEPLOYMENT_STRATEGIES.map((ds) => (
                  <div
                    key={ds.id}
                    className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141414]/65 p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <Terminal className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" />
                        <h3 className="font-display text-sm font-bold text-neutral-900 dark:text-white">
                          {ds.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                        {ds.description}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-2 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-[#0A0A0A] px-3 py-2">
                      <code className="font-mono text-[11px] text-[#B45309] dark:text-[#FBBF24] truncate">
                        {ds.command}
                      </code>
                      <button
                        type="button"
                        onClick={() => handleCopyCommand(ds.id, ds.command)}
                        aria-label={`Copy command for ${ds.title}`}
                        className="shrink-0 text-neutral-500 hover:text-[#B45309] dark:hover:text-[#F59E0B] cursor-pointer"
                      >
                        {copiedCmdId === ds.id ? (
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 15-Layer Prescribed Enterprise Architecture Stack */}
      <section className="py-16 lg:py-24 border-t border-neutral-200/80 dark:border-neutral-800/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-medium text-[#B45309] dark:text-[#F59E0B]">
              03 · 15-Layer Enterprise Architecture Stack
            </div>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Engineered From Edge to Distributed Tracing
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
              Select any layer from the {PRODUCT_OVERVIEW.name} reference stack to inspect its production role and technology specification.
            </p>
          </div>

          <div className="mt-7 inline-flex flex-wrap items-center gap-1 rounded-xl bg-neutral-200/70 dark:bg-[#141414]/80 p-1 border border-neutral-200 dark:border-neutral-800">
            {[
              'All',
              'Client & Edge',
              'Core & AI Engines',
              'Data & Streaming',
              'Gateway & Cloud',
              'GitOps & Infra',
              'Observability',
            ].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setLayerCategoryFilter(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  layerCategoryFilter === cat
                    ? 'bg-white dark:bg-[#F59E0B] text-neutral-900 dark:text-[#0A0A0A] font-semibold shadow-xs'
                    : 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
              {filteredLayers.map((layer) => {
                const isSelected = selectedLayer.layerNumber === layer.layerNumber;
                return (
                  <button
                    key={layer.layerNumber}
                    type="button"
                    onClick={() => setSelectedLayer(layer)}
                    className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#B45309] dark:border-[#F59E0B] bg-[#B45309]/5 dark:bg-[#F59E0B]/10 shadow-sm'
                        : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141414]/45 hover:border-neutral-300 dark:hover:border-neutral-700'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-mono font-semibold text-[#B45309] dark:text-[#F59E0B]">
                        L{String(layer.layerNumber).padStart(2, '0')}
                      </span>
                      <span className="text-neutral-500 dark:text-neutral-400 truncate ml-2">
                        {layer.category}
                      </span>
                    </div>
                    <div className="mt-2 font-display text-sm font-bold text-neutral-900 dark:text-white">
                      {layer.layer}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-neutral-600 dark:text-neutral-300">
                      {layer.technology}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-neutral-200 dark:border-[#F59E0B]/30 bg-white dark:bg-[#141414]/80 p-7">
              <div className="font-mono text-xs text-[#B45309] dark:text-[#F59E0B]">
                Layer {selectedLayer.layerNumber} of 15 · {selectedLayer.category}
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-neutral-900 dark:text-white">
                {selectedLayer.layer}
              </h3>
              <div className="mt-1 text-sm font-semibold text-[#B45309] dark:text-[#FBBF24]">
                {selectedLayer.technology}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                {selectedLayer.specification}
              </p>
              <div className="mt-6 pt-5 border-t border-neutral-200 dark:border-neutral-800">
                <button
                  type="button"
                  onClick={() => onOpenConsultation('Cloud & DevOps Services')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#141414] dark:bg-[#F59E0B] px-4 py-2.5 text-xs font-semibold text-white dark:text-[#0A0A0A] hover:bg-[#262626] dark:hover:bg-[#FBBF24] transition-colors cursor-pointer"
                >
                  <span>Discuss Architecture Deployment</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Consultation CTA Banner */}
      <section className="py-16 lg:py-20 border-t border-neutral-200/80 dark:border-neutral-800/80 bg-[#0A0A0A] text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-xs font-medium text-[#F59E0B]">
            Deploy {PRODUCT_OVERVIEW.name} · Multi-Tenant Pool or Dedicated Silo
          </div>
          <h2
            className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            Ready to Modernize Your Institution with {PRODUCT_OVERVIEW.name}?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-neutral-300">
            Schedule an executive walkthrough covering the 37 ERP modules, Keycloak RBAC security model, AI copilots, and AWS EKS deployment options.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenConsultation('Software Engineering & Custom Development')}
              className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#F59E0B] px-7 py-3.5 text-sm font-semibold text-[#0A0A0A] shadow-lg shadow-[#F59E0B]/25 hover:bg-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{labels.ctaDemo}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
