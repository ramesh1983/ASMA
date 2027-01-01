import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search,
  X,
  BrainCircuit,
  Cloud,
  ShieldCheck,
  Server,
  Code2,
  Cpu,
  Building2,
  ArrowRight,
  Compass,
  Phone,
  CornerDownLeft,
  Layers,
} from 'lucide-react';
import {
  SERVICES_DATA,
  TECH_STACK_DATA,
  INDUSTRIES_DATA,
  ServiceItem,
  TechStackItem,
  IndustryItem,
} from '../data/companyData';
import { PRODUCT_SEARCH_ENTRIES, ProductExplorerTab } from '../data/productsData';
import { PageId } from '../hooks/useSectionSeo';

export type SearchResultCategory = 'service' | 'product' | 'technology' | 'industry' | 'page';

export interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  category: SearchResultCategory;
  keywords: string[];
  matchedTag?: string;
  onSelect: () => void;
}

interface NavbarSearchProps {
  onSelectService: (service: ServiceItem) => void;
  onSelectProduct: (tab: ProductExplorerTab) => void;
  onSelectTechnology: (tech: TechStackItem) => void;
  onSelectIndustry: (industry: IndustryItem) => void;
  onNavigatePage: (page: PageId, subTab?: 'mission' | 'vision' | 'governance') => void;
}

export const NavbarSearch: React.FC<NavbarSearchProps> = ({
  onSelectService,
  onSelectProduct,
  onSelectTechnology,
  onSelectIndustry,
  onNavigatePage,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | SearchResultCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Build comprehensive searchable index across Services, Capabilities, Technologies, Industries, and Pages
  const allItems: SearchResultItem[] = useMemo(() => {
    const items: SearchResultItem[] = [];

    // 1. Services & Sub-Capabilities
    SERVICES_DATA.forEach((service) => {
      items.push({
        id: `service-${service.id}`,
        title: service.title,
        subtitle: service.summary,
        badge: `Service · ${service.shortTitle}`,
        category: 'service',
        keywords: [
          service.title,
          service.shortTitle,
          service.summary,
          service.impactMetric,
          ...service.capabilities,
          ...service.deliverables,
        ],
        onSelect: () => onSelectService(service),
      });

      // Also index individual service capabilities so specific searches (e.g. "Kubernetes Management", "Intelligent Chatbots", "Threat Monitoring") surface directly
      service.capabilities.forEach((cap) => {
        items.push({
          id: `cap-${service.id}-${cap.toLowerCase().replace(/\s+/g, '-')}`,
          title: cap,
          subtitle: `${service.title} — ${service.impactMetric}`,
          badge: `Capability · ${service.shortTitle}`,
          category: 'service',
          keywords: [cap, service.title, service.shortTitle, service.summary],
          onSelect: () => onSelectService(service),
        });
      });
    });

    // 1b. Products (Nexus Cloud ERP / ramesh-edunexgen)
    PRODUCT_SEARCH_ENTRIES.forEach((prod) => {
      items.push({
        id: prod.id,
        title: prod.title,
        subtitle: prod.subtitle,
        badge: prod.badge,
        category: 'product',
        keywords: [prod.title, prod.subtitle, prod.badge, ...prod.keywords],
        onSelect: () => onSelectProduct(prod.targetTab),
      });
    });

    // 2. Technologies
    TECH_STACK_DATA.forEach((tech) => {
      items.push({
        id: `tech-${tech.id}`,
        title: tech.name,
        subtitle: `${tech.role} — ${tech.enterpriseUse}`,
        badge: `Tech · ${tech.domain}`,
        category: 'technology',
        keywords: [tech.name, tech.domain, tech.role, tech.enterpriseUse],
        onSelect: () => onSelectTechnology(tech),
      });
    });

    // 3. Industries
    INDUSTRIES_DATA.forEach((ind) => {
      items.push({
        id: `ind-${ind.id}`,
        title: ind.name,
        subtitle: `${ind.headline} (${ind.outcomeMetric})`,
        badge: `Industry · ${ind.sectorCode}`,
        category: 'industry',
        keywords: [
          ind.name,
          ind.sectorCode,
          ind.headline,
          ind.description,
          ind.outcomeMetric,
          ...ind.solutions,
        ],
        onSelect: () => onSelectIndustry(ind),
      });
    });

    // 4. Key Corporate Sections / Pages
    items.push(
      {
        id: 'page-about-mission',
        title: 'Who We Are — Mission & Vision',
        subtitle: 'Explore ASMA Intelligent Systems executive mandate, mission, and global vision.',
        badge: 'Company · About',
        category: 'page',
        keywords: ['about', 'who we are', 'mission', 'vision', 'company', 'asma'],
        onSelect: () => onNavigatePage('about', 'mission'),
      },
      {
        id: 'page-about-governance',
        title: 'Security & Delivery Governance',
        subtitle: 'ISO 27001, SOC 2 Type II, GDPR, and HIPAA compliance engineering standards.',
        badge: 'Company · Governance',
        category: 'page',
        keywords: ['governance', 'iso 27001', 'soc 2', 'hipaa', 'gdpr', 'compliance', 'sla'],
        onSelect: () => onNavigatePage('about', 'governance'),
      },
      {
        id: 'page-contact',
        title: 'Contact & Global Operations (+91 81050 13336)',
        subtitle:
          'Corporate HQ in Salem, Tamil Nadu & Regional Office in Bengaluru Technology Corridor, Karnataka.',
        badge: 'Company · Contact',
        category: 'page',
        keywords: [
          'contact',
          'phone',
          'email',
          'location',
          'salem',
          'tamil nadu',
          'bengaluru',
          'karnataka',
          'headquarters',
          'regional office',
          'consultation',
          '81050',
        ],
        onSelect: () => onNavigatePage('contact'),
      }
    );

    return items;
  }, [onSelectService, onSelectProduct, onSelectTechnology, onSelectIndustry, onNavigatePage]);

  // Filter and score results based on query and active category tab
  const filteredResults = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    const terms = trimmed.split(/\s+/).filter(Boolean);

    const categoryFiltered =
      activeCategory === 'all'
        ? allItems
        : allItems.filter((item) => item.category === activeCategory);

    if (terms.length === 0) {
      // Default curated showcase when search input is empty
      const defaultIds = [
        'product-nexus-erp-overview',
        'service-ai-solutions',
        'service-cloud-devops',
        'service-cybersecurity',
        'tech-kubernetes',
        'tech-azure',
        'ind-healthcare',
        'ind-finance',
      ];
      if (activeCategory === 'all') {
        return categoryFiltered.filter((item) => defaultIds.includes(item.id));
      }
      return categoryFiltered.slice(0, 8);
    }

    const scored = categoryFiltered
      .map((item): { item: SearchResultItem; score: number } | null => {
        const titleLower = item.title.toLowerCase();
        const subtitleLower = item.subtitle.toLowerCase();
        const keywordsJoined = item.keywords.join(' ').toLowerCase();

        // Check if every search term matches somewhere
        const matchesAllTerms = terms.every(
          (term) =>
            titleLower.includes(term) ||
            subtitleLower.includes(term) ||
            keywordsJoined.includes(term)
        );

        if (!matchesAllTerms) return null;

        let score = 0;
        if (titleLower === trimmed) score += 100;
        else if (titleLower.startsWith(trimmed)) score += 60;
        else if (titleLower.includes(trimmed)) score += 40;

        if (subtitleLower.includes(trimmed)) score += 20;

        // Find a specific matched keyword tag to display if not obvious in title
        const matchedKeyword = item.keywords.find(
          (kw) =>
            kw.toLowerCase().includes(terms[0]) &&
            kw.toLowerCase() !== titleLower
        );

        return {
          item: {
            ...item,
            matchedTag: matchedKeyword,
          },
          score,
        };
      })
      .filter((entry): entry is { item: SearchResultItem; score: number } => entry !== null)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.item);

    return scored.slice(0, 10);
  }, [allItems, query, activeCategory]);

  // Reset highlighted index when results change
  useEffect(() => {
    setSelectedIndex(0);
  }, [query, activeCategory]);

  // Global keyboard shortcut (Cmd+K / Ctrl+K) to open search
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => {
          const next = !prev;
          if (next) {
            setTimeout(() => inputRef.current?.focus(), 20);
          }
          return next;
        });
      } else if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isOpen]);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const handleTriggerOpen = () => {
    setIsOpen(true);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
  };

  const handleSelectResult = (item: SearchResultItem) => {
    item.onSelect();
    setIsOpen(false);
    setQuery('');
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filteredResults.length > 0) {
        setSelectedIndex((prev) => (prev + 1) % filteredResults.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filteredResults.length > 0) {
        setSelectedIndex((prev) => (prev - 1 + filteredResults.length) % filteredResults.length);
      }
    } else if (e.key === 'Enter' && filteredResults[selectedIndex]) {
      e.preventDefault();
      handleSelectResult(filteredResults[selectedIndex]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setIsOpen(false);
    }
  };

  const getCategoryIcon = (item: SearchResultItem) => {
    if (item.category === 'service') {
      if (item.id.includes('ai')) return <BrainCircuit className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" />;
      if (item.id.includes('cloud')) return <Cloud className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" />;
      if (item.id.includes('cyber')) return <ShieldCheck className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" />;
      if (item.id.includes('infra')) return <Server className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" />;
      return <Code2 className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" />;
    }
    if (item.category === 'product') {
      return <Layers className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" />;
    }
    if (item.category === 'technology') {
      return <Cpu className="h-4 w-4 text-[#B45309] dark:text-[#FBBF24]" />;
    }
    if (item.category === 'industry') {
      return <Building2 className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" />;
    }
    if (item.id.includes('contact')) {
      return <Phone className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" />;
    }
    return <Compass className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" />;
  };

  const categoryTabs: { id: 'all' | SearchResultCategory; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'service', label: 'Services' },
    { id: 'product', label: 'Products' },
    { id: 'technology', label: 'Technologies' },
    { id: 'industry', label: 'Industries' },
  ];

  const quickSuggestions = ['Nexus Cloud ERP', 'AI Solutions', 'Keycloak', 'Kubernetes', 'Healthcare', 'KEDA'];

  return (
    <div ref={containerRef} className="relative">
      {/* Navbar Search Trigger Button */}
      <button
        type="button"
        onClick={handleTriggerOpen}
        aria-label="Search services, technologies, and industries"
        aria-expanded={isOpen}
        className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100/80 dark:bg-[#141414]/70 hover:border-[#B45309] dark:hover:border-[#F59E0B]/60 px-2.5 sm:px-3 py-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-300 transition-colors cursor-pointer whitespace-nowrap"
      >
        <Search className="h-3.5 w-3.5 text-[#B45309] dark:text-[#F59E0B] shrink-0" />
        <span className="hidden lg:inline text-neutral-500 dark:text-neutral-400">
          Search services, tech...
        </span>
        <span className="hidden xl:inline-flex items-center rounded border border-neutral-300 dark:border-neutral-700 bg-white/70 dark:bg-[#0A0A0A]/80 px-1.5 py-0.5 font-mono text-[10px] text-neutral-500 dark:text-neutral-400">
          ⌘K
        </span>
      </button>

      {/* Glassmorphic Search Command Dropdown Panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Site search"
          className="fixed inset-x-3 top-16 sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2.5 z-50 w-auto sm:w-[460px] md:w-[520px] rounded-2xl border border-neutral-200 dark:border-[#F59E0B]/35 bg-white/95 dark:bg-[#0A0A0A]/95 backdrop-blur-xl shadow-2xl shadow-neutral-950/30 overflow-hidden"
        >
          {/* Search Input Bar */}
          <div className="flex items-center gap-2.5 border-b border-neutral-200 dark:border-neutral-800 px-4 py-3">
            <Search className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder="Find services, AI, cloud, technologies, or industries..."
              aria-label="Search query"
              className="w-full bg-transparent text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                aria-label="Clear search query"
                className="rounded-md p-1 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close search"
              className="rounded-md border border-neutral-200 dark:border-neutral-800 px-1.5 py-0.5 font-mono text-[10px] text-neutral-500 dark:text-neutral-400 hover:border-[#F59E0B] cursor-pointer"
            >
              ESC
            </button>
          </div>

          {/* Category Filter Bar */}
          <div className="flex items-center justify-between gap-2 border-b border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/70 dark:bg-[#141414]/40 px-4 py-2 overflow-x-auto">
            <div className="flex items-center gap-1.5">
              {categoryTabs.map((tab) => {
                const active = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCategory(tab.id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#141414] text-white dark:bg-[#F59E0B] dark:text-[#0A0A0A] font-semibold'
                        : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200/70 dark:hover:bg-neutral-800/70'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500 whitespace-nowrap">
              {filteredResults.length} {filteredResults.length === 1 ? 'match' : 'matches'}
            </span>
          </div>

          {/* Quick Suggestion Chips when query is empty */}
          {!query.trim() && (
            <div className="border-b border-neutral-200/60 dark:border-neutral-800/60 px-4 py-2.5 flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mr-1">
                Quick Jump:
              </span>
              {quickSuggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => {
                    setQuery(suggestion);
                    inputRef.current?.focus();
                  }}
                  className="rounded-md border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141414]/60 px-2 py-0.5 text-[11px] font-medium text-neutral-600 dark:text-neutral-300 hover:border-[#B45309] dark:hover:border-[#F59E0B] hover:text-[#B45309] dark:hover:text-[#F59E0B] transition-colors cursor-pointer"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          {/* Results List */}
          <div className="max-h-80 overflow-y-auto divide-y divide-neutral-100 dark:divide-neutral-800/60">
            {filteredResults.length > 0 ? (
              filteredResults.map((item, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => handleSelectResult(item)}
                    className={`w-full text-left px-4 py-3 flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#B45309]/10 dark:bg-[#F59E0B]/15'
                        : 'hover:bg-neutral-50 dark:hover:bg-[#141414]/40'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141414]">
                        {getCategoryIcon(item)}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-display text-sm font-bold text-neutral-900 dark:text-white truncate">
                            {item.title}
                          </span>
                          <span className="rounded bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#B45309] dark:text-[#F59E0B] whitespace-nowrap">
                            {item.badge}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-neutral-600 dark:text-neutral-400 line-clamp-1">
                          {item.subtitle}
                        </p>
                        {item.matchedTag && (
                          <div className="mt-1 text-[11px] font-mono text-[#B45309] dark:text-[#FBBF24]">
                            Matches: {item.matchedTag}
                          </div>
                        )}
                      </div>
                    </div>
                    <ArrowRight
                      className={`mt-2 h-4 w-4 shrink-0 transition-transform ${
                        isSelected
                          ? 'translate-x-0.5 text-[#B45309] dark:text-[#F59E0B]'
                          : 'text-neutral-300 dark:text-neutral-600'
                      }`}
                    />
                  </button>
                );
              })
            ) : (
              <div className="px-6 py-10 text-center">
                <p className="font-display text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                  No matching services, technologies, or industries found for “{query}”
                </p>
                <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                  Try searching for AI, Cloud, Cybersecurity, Kubernetes, Python, Healthcare, or Finance.
                </p>
              </div>
            )}
          </div>

          {/* Footer Keyboard Navigation Legend */}
          <div className="flex items-center justify-between border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#141414]/60 px-4 py-2 text-[11px] text-neutral-500 dark:text-neutral-400">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <CornerDownLeft className="h-3 w-3 text-[#B45309] dark:text-[#F59E0B]" />
                <span>Select</span>
              </span>
              <span>↑↓ Navigate</span>
            </div>
            <span className="font-mono text-[10px] text-neutral-400">
              ASMA Enterprise Site Index
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
