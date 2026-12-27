import React, { useEffect } from 'react';
import { Home, ChevronRight, Phone, Sun, Moon } from 'lucide-react';
import { PageId } from '../hooks/useSectionSeo';
import { COMPANY_INFO } from '../data/companyData';

export interface BreadcrumbTrailItem {
  label: string;
  href: string;
  onClick?: () => void;
  isCurrent?: boolean;
}

interface BreadcrumbNavProps {
  activePage: PageId;
  homeLabel: string;
  pageLabel: string;
  subTopicLabel?: string;
  onNavigateHome: () => void;
  onResetSubTopic?: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  lightModeLabel: string;
  darkModeLabel: string;
}

export const BreadcrumbNav: React.FC<BreadcrumbNavProps> = ({
  activePage,
  homeLabel,
  pageLabel,
  subTopicLabel,
  onNavigateHome,
  onResetSubTopic,
  isDark,
  onToggleTheme,
  lightModeLabel,
  darkModeLabel,
}) => {
  const baseUrl =
    typeof window !== 'undefined' ? window.location.origin + window.location.pathname : '';

  const items: BreadcrumbTrailItem[] = [
    {
      label: homeLabel,
      href: `${baseUrl}#home`,
      onClick: onNavigateHome,
      isCurrent: false,
    },
    {
      label: pageLabel,
      href: `${baseUrl}#${activePage}`,
      onClick: subTopicLabel && onResetSubTopic ? onResetSubTopic : undefined,
      isCurrent: !subTopicLabel,
    },
  ];

  if (subTopicLabel) {
    items.push({
      label: subTopicLabel,
      href: `${baseUrl}#${activePage}`,
      isCurrent: true,
    });
  }

  // Dynamically sync Schema.org BreadcrumbList JSON-LD in <head> for SEO
  useEffect(() => {
    const scriptId = 'asma-breadcrumb-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.label,
        item: item.href,
      })),
    };

    scriptEl.textContent = JSON.stringify(breadcrumbSchema);

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) {
        existing.remove();
      }
    };
  }, [activePage, homeLabel, pageLabel, subTopicLabel, baseUrl]);

  return (
    <div className="border-b border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-100/80 dark:bg-[#0A0A0A]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-3">
        {/* Semantic Breadcrumb Trail with Schema.org Microdata */}
        <nav aria-label="Breadcrumb">
          <ol
            itemScope
            itemType="https://schema.org/BreadcrumbList"
            className="flex flex-wrap items-center gap-1.5 text-xs"
          >
            {items.map((item, index) => {
              const position = index + 1;
              return (
                <li
                  key={`${item.label}-${position}`}
                  itemProp="itemListElement"
                  itemScope
                  itemType="https://schema.org/ListItem"
                  className="inline-flex items-center gap-1.5"
                >
                  {index > 0 && (
                    <ChevronRight
                      className="h-3.5 w-3.5 text-neutral-400 dark:text-neutral-500 shrink-0"
                      aria-hidden="true"
                    />
                  )}

                  {item.isCurrent ? (
                    <span
                      itemProp="name"
                      aria-current="page"
                      className="font-semibold text-[#B45309] dark:text-[#F59E0B] whitespace-nowrap"
                    >
                      {item.label}
                    </span>
                  ) : (
                    <a
                      itemProp="item"
                      href={item.href}
                      onClick={(e) => {
                        if (item.onClick) {
                          e.preventDefault();
                          item.onClick();
                        }
                      }}
                      className="inline-flex items-center gap-1.5 font-medium text-neutral-600 dark:text-neutral-300 hover:text-[#B45309] dark:hover:text-[#F59E0B] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {index === 0 && (
                        <Home
                          className="h-3.5 w-3.5 text-[#B45309] dark:text-[#F59E0B] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span itemProp="name">{item.label}</span>
                    </a>
                  )}
                  <meta itemProp="position" content={String(position)} />
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Right Utility Strip: Direct Line & Theme Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={COMPANY_INFO.phoneHref}
            className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs text-neutral-600 dark:text-neutral-300 hover:text-[#B45309] dark:hover:text-[#F59E0B] transition-colors whitespace-nowrap"
          >
            <Phone className="h-3.5 w-3.5 text-[#B45309] dark:text-[#F59E0B]" />
            <span>{COMPANY_INFO.phone}</span>
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-[#141414]/80 px-2.5 py-1 text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:border-[#F59E0B]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Toggle Dark or Light Mode"
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#F59E0B]" />
                <span>{lightModeLabel}</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#141414]" />
                <span>{darkModeLabel}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
