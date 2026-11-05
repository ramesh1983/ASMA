/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BrainCircuit,
  Cloud,
  ShieldCheck,
  Server,
  Code2,
  ArrowRight,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
  Star,
  Cpu,
  Layers,
  Lock,
  Terminal,
  Building2,
  Stethoscope,
  Landmark,
  GraduationCap,
  Factory,
  ShoppingBag,
  Rocket,
  Globe2,
  Menu,
  X,
  Send,
  Compass,
  Award,
  Clock,
  Sparkles,
} from 'lucide-react';
import { BrandLogo } from './components/BrandLogo';
import { ParticleField } from './components/ParticleField';
import { AnimatedCounter } from './components/AnimatedCounter';
import { ConsultationModal } from './components/ConsultationModal';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { FaqSection } from './components/FaqSection';
import { FloatingChatWidget } from './components/FloatingChatWidget';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { BreadcrumbNav } from './components/BreadcrumbNav';
import { NavbarSearch } from './components/NavbarSearch';
import { BackToTopButton } from './components/BackToTopButton';
import { TRANSLATIONS, LanguageCode } from './data/translations';
import { useSectionSeo, PageId } from './hooks/useSectionSeo';
import {
  COMPANY_INFO,
  SERVICES_DATA,
  WHY_CHOOSE_STATS,
  TECH_STACK_DATA,
  INDUSTRIES_DATA,
  TESTIMONIALS_DATA,
  ServiceItem,
  TechStackItem,
  IndustryItem,
} from './data/companyData';

const HERO_IMAGE_PATH = '/src/assets/images/hero_enterprise_architecture_1793901145038.jpg';
const ABOUT_IMAGE_PATH = '/src/assets/images/about_innovation_lab_1793901146654.jpg';
const CTA_IMAGE_PATH = '/src/assets/images/cta_digital_infrastructure_1793901146536.jpg';

const VALID_PAGES: PageId[] = ['home', 'about', 'services', 'technology', 'industries', 'contact'];

function getPageFromHash(): PageId {
  const raw = window.location.hash.replace('#', '').toLowerCase() as PageId;
  if (VALID_PAGES.includes(raw)) {
    return raw;
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [isDark, setIsDark] = useState<boolean>(true);
  const [lang, setLang] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem('asma_lang_pref') as LanguageCode | null;
      if (saved && TRANSLATIONS[saved]) return saved;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [serviceFilter, setServiceFilter] = useState<string>('all');
  const [techFilter, setTechFilter] = useState<string>('All');
  const [selectedTech, setSelectedTech] = useState<TechStackItem>(TECH_STACK_DATA[0]);
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryItem>(INDUSTRIES_DATA[0]);
  const [testimonialIndex, setTestimonialIndex] = useState<number>(0);
  const [aboutTab, setAboutTab] = useState<'mission' | 'vision' | 'governance'>('mission');
  const [mapRegion, setMapRegion] = useState<'hq' | 'regional' | 'soc'>('hq');

  // Consultation Modal state
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [modalService, setModalService] = useState<string>('Artificial Intelligence Solutions');

  // Contact Form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });
  const [contactError, setContactError] = useState<string>('');
  const [contactSubmitted, setContactSubmitted] = useState<boolean>(false);

  // Image fallback states
  const [heroImgError, setHeroImgError] = useState<boolean>(false);
  const [aboutImgError, setAboutImgError] = useState<boolean>(false);
  const [ctaImgError, setCtaImgError] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateToPage = (page: PageId) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.history.pushState(null, '', page === 'home' ? '#home' : `#${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLanguageChange = (newLang: LanguageCode) => {
    setLang(newLang);
    try {
      localStorage.setItem('asma_lang_pref', newLang);
    } catch {
      // ignore storage errors
    }
  };

  const t = TRANSLATIONS[lang];
  useSectionSeo(activePage);

  const openConsultation = (serviceTitle?: string) => {
    if (serviceTitle) {
      setModalService(serviceTitle);
    }
    setModalOpen(true);
  };

  const filteredServices =
    serviceFilter === 'all'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((item) => item.category === serviceFilter);

  const filteredTech =
    techFilter === 'All'
      ? TECH_STACK_DATA
      : TECH_STACK_DATA.filter((item) => item.domain === techFilter);

  const handlePrevTestimonial = () => {
    setTestimonialIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const handleNextTestimonial = () => {
    setTestimonialIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !contactForm.name.trim() ||
      !contactForm.email.trim() ||
      !contactForm.phone.trim() ||
      !contactForm.message.trim()
    ) {
      setContactError('Please complete your Name, Email, Phone Number, and Message.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(contactForm.email.trim())) {
      setContactError('Please provide a valid email address.');
      return;
    }
    setContactError('');
    setContactSubmitted(true);
  };

  const getServiceIcon = (category: string) => {
    switch (category) {
      case 'ai':
        return <BrainCircuit className="h-5 w-5 text-[#0284C7] dark:text-[#00D4FF]" />;
      case 'cloud':
        return <Cloud className="h-5 w-5 text-[#0284C7] dark:text-[#00D4FF]" />;
      case 'security':
        return <ShieldCheck className="h-5 w-5 text-[#0284C7] dark:text-[#00D4FF]" />;
      case 'infra':
        return <Server className="h-5 w-5 text-[#0284C7] dark:text-[#00D4FF]" />;
      default:
        return <Code2 className="h-5 w-5 text-[#0284C7] dark:text-[#00D4FF]" />;
    }
  };

  const getIndustryIcon = (id: string) => {
    switch (id) {
      case 'healthcare':
        return <Stethoscope className="h-5 w-5" />;
      case 'finance':
        return <Landmark className="h-5 w-5" />;
      case 'education':
        return <GraduationCap className="h-5 w-5" />;
      case 'manufacturing':
        return <Factory className="h-5 w-5" />;
      case 'retail':
        return <ShoppingBag className="h-5 w-5" />;
      case 'startups':
        return <Rocket className="h-5 w-5" />;
      case 'government':
        return <Globe2 className="h-5 w-5" />;
      default:
        return <Building2 className="h-5 w-5" />;
    }
  };

  const currentTestimonial = TESTIMONIALS_DATA[testimonialIndex];

  const navTabs: { id: PageId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'technology', label: t.nav.technology },
    { id: 'industries', label: t.nav.industries },
    { id: 'contact', label: t.nav.contact },
  ];

  const renderCtaBanner = () => (
    <section className="relative overflow-hidden py-20 lg:py-24 border-t border-b border-slate-200/80 dark:border-slate-800/80 bg-[#040D21] text-white">
      {!ctaImgError && (
        <img
          src={CTA_IMAGE_PATH}
          alt="Global cloud network topology and optical fiber infrastructure"
          referrerPolicy="no-referrer"
          onError={() => setCtaImgError(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
        />
      )}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#040D21]/95 via-[#071A3D]/85 to-[#040D21]/95"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-xs font-medium text-[#00D4FF]">{t.cta.kicker}</div>
        <h2
          className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white"
          style={{ textWrap: 'balance' }}
        >
          {t.cta.headline}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-slate-300">
          {t.cta.subtitle}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => openConsultation()}
            className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#00D4FF] px-7 py-4 text-sm font-semibold text-[#040D21] shadow-lg shadow-[#00D4FF]/25 hover:bg-[#00FFFF] transition-all cursor-pointer whitespace-nowrap"
          >
            <span>{t.cta.button}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 backdrop-blur-md px-6 py-4 text-sm font-semibold text-white hover:border-[#00D4FF] transition-colors whitespace-nowrap"
          >
            <Phone className="h-4 w-4 text-[#00D4FF]" />
            <span>
              {t.cta.callPrefix} {COMPANY_INFO.phone}
            </span>
          </a>
        </div>
      </div>
    </section>
  );

  const renderWhyChooseSection = () => (
    <section className="py-20 lg:py-24 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-100/70 dark:bg-[#071A3D]/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs font-medium text-[#0284C7] dark:text-[#00D4FF]">
            {t.whyUs.kicker}
          </div>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.whyUs.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">{t.whyUs.subtitle}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_STATS.map((stat, idx) => {
            const icons = [
              <Award key="award" className="h-5 w-5 text-[#0284C7] dark:text-[#00D4FF]" />,
              <CheckCircle2 key="check" className="h-5 w-5 text-[#0284C7] dark:text-[#00D4FF]" />,
              <Clock key="clock" className="h-5 w-5 text-[#0284C7] dark:text-[#00D4FF]" />,
              <Cpu key="cpu" className="h-5 w-5 text-[#0284C7] dark:text-[#00D4FF]" />,
            ];
            return (
              <div
                key={stat.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#071A3D]/60 p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-slate-400">0{idx + 1}</span>
                    {icons[idx]}
                  </div>
                  <div className="mt-5 text-4xl sm:text-5xl text-slate-900 dark:text-white">
                    <AnimatedCounter
                      target={stat.numericValue}
                      suffix={stat.suffix}
                      displayOverride={stat.displayOverride}
                    />
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#0284C7] dark:text-[#00D4FF]">
                    {t.whyUs.statsLabels[idx] || stat.label}
                  </h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {stat.context}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );

  const renderTestimonialsSection = () => (
    <section className="py-20 lg:py-24 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <div className="text-xs font-medium text-[#0284C7] dark:text-[#00D4FF]">
              {t.testimonials.kicker}
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.testimonials.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrevTestimonial}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#071A3D] text-slate-700 dark:text-slate-200 hover:border-[#00D4FF] transition-colors cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNextTestimonial}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#071A3D] text-slate-700 dark:text-slate-200 hover:border-[#00D4FF] transition-colors cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <motion.div
            key={currentTestimonial.id}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-[#00D4FF]/30 bg-white/80 dark:bg-[#071A3D]/65 backdrop-blur-md p-8 sm:p-10 flex flex-col justify-between shadow-lg"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-1 text-amber-400" aria-label="5 out of 5 stars">
                  {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="ml-2 font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                    {t.testimonials.verifiedReview}
                  </span>
                </div>
                <span className="text-xs font-medium text-[#0284C7] dark:text-[#00D4FF]">
                  {currentTestimonial.industry}
                </span>
              </div>

              <blockquote className="mt-6 font-display text-xl sm:text-2xl font-medium leading-relaxed text-slate-900 dark:text-white">
                “{currentTestimonial.quote}”
              </blockquote>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {currentTestimonial.author}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  {currentTestimonial.role} · {currentTestimonial.organization}
                </div>
              </div>
              <div className="font-mono text-xs font-semibold text-[#0284C7] dark:text-[#00FFFF]">
                {currentTestimonial.verifiedImpact}
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            {TESTIMONIALS_DATA.map((item, index) => {
              const isCurrent = index === testimonialIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTestimonialIndex(index)}
                  className={`w-full text-left rounded-xl border p-5 transition-all cursor-pointer ${
                    isCurrent
                      ? 'border-[#0284C7] dark:border-[#00D4FF] bg-[#0284C7]/5 dark:bg-[#071A3D]'
                      : 'border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#040D21]/60 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>{item.organization}</span>
                    <span className="font-mono tabular-nums">0{index + 1}</span>
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                    {item.author}
                  </div>
                  <div className="mt-1 text-xs text-[#0284C7] dark:text-[#00D4FF]">
                    {item.verifiedImpact}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );

  const renderSubpageBanner = (kicker: string, title: string, subtitle: string) => (
    <div
      id="page-hero-boundary"
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#071A3D]/45 py-10 lg:py-14"
    >
      <div
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#00D4FF]/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-xs font-medium text-[#0284C7] dark:text-[#00D4FF]">{kicker}</div>
        <h1
          className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white"
          style={{ textWrap: 'balance' }}
        >
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-300">
          {subtitle}
        </p>
      </div>
    </div>
  );

  const getActiveBreadcrumbDetails = (): {
    pageLabel: string;
    subTopicLabel?: string;
    onResetSubTopic?: () => void;
  } => {
    switch (activePage) {
      case 'about':
        return {
          pageLabel: t.nav.about,
          subTopicLabel:
            aboutTab === 'mission'
              ? t.about.tabMission
              : aboutTab === 'vision'
              ? t.about.tabVision
              : t.about.tabGovernance,
          onResetSubTopic: aboutTab !== 'mission' ? () => setAboutTab('mission') : undefined,
        };
      case 'services': {
        const matchedService = SERVICES_DATA.find((s) => s.category === serviceFilter);
        return {
          pageLabel: t.nav.services,
          subTopicLabel: matchedService ? matchedService.shortTitle : undefined,
          onResetSubTopic: serviceFilter !== 'all' ? () => setServiceFilter('all') : undefined,
        };
      }
      case 'technology':
        return {
          pageLabel: t.nav.technology,
          subTopicLabel: techFilter !== 'All' ? `${techFilter} · ${selectedTech.name}` : selectedTech.name,
          onResetSubTopic: techFilter !== 'All' ? () => setTechFilter('All') : undefined,
        };
      case 'industries':
        return {
          pageLabel: t.nav.industries,
          subTopicLabel: selectedIndustry.name,
        };
      case 'contact':
        return {
          pageLabel: t.nav.contact,
        };
      default:
        return { pageLabel: t.nav.home };
    }
  };

  const breadcrumbDetails = getActiveBreadcrumbDetails();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#040D21] dark:text-slate-100 transition-colors duration-200">
      {/* Sticky Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-[#040D21]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8 py-3.5">
          {/* Zone 1: Single Brand Element */}
          <button
            type="button"
            onClick={() => navigateToPage('home')}
            className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D4FF] rounded-md whitespace-nowrap shrink-0 cursor-pointer text-left"
          >
            <BrandLogo compact />
          </button>

          {/* Zone 2: Separate Page Navigation Tabs */}
          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
            aria-label="Primary Page Navigation"
          >
            {navTabs.map((tab) => {
              const isActive = activePage === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => navigateToPage(tab.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#0284C7] dark:text-[#00D4FF] font-semibold underline underline-offset-8 decoration-2'
                      : 'hover:text-[#0284C7] dark:hover:text-[#00D4FF]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Global Site Search, Language Switcher & Primary Action */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <NavbarSearch
              onSelectService={(service: ServiceItem) => {
                setServiceFilter(service.category);
                navigateToPage('services');
              }}
              onSelectTechnology={(tech: TechStackItem) => {
                setTechFilter('All');
                setSelectedTech(tech);
                navigateToPage('technology');
              }}
              onSelectIndustry={(industry: IndustryItem) => {
                setSelectedIndustry(industry);
                navigateToPage('industries');
              }}
              onNavigatePage={(page: PageId, subTab?: 'mission' | 'vision' | 'governance') => {
                if (subTab) {
                  setAboutTab(subTab);
                }
                navigateToPage(page);
              }}
            />
            <LanguageSwitcher currentLang={lang} onChangeLang={handleLanguageChange} />
            <button
              type="button"
              onClick={() => openConsultation()}
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#071A3D] dark:bg-[#00D4FF] px-4 py-2 text-xs font-semibold text-white dark:text-[#040D21] hover:bg-[#0B2559] dark:hover:bg-[#00FFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
            >
              {t.nav.getConsultation}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#071A3D] px-4 pt-3 pb-5 space-y-3">
            <div className="flex flex-col space-y-1.5 text-sm font-medium text-slate-700 dark:text-slate-200">
              {navTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => navigateToPage(tab.id)}
                  className={`py-2 px-3 rounded-lg text-left transition-colors ${
                    activePage === tab.id
                      ? 'bg-[#00D4FF]/15 text-[#0284C7] dark:text-[#00D4FF] font-semibold'
                      : 'hover:text-[#00D4FF]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openConsultation();
                }}
                className="flex-1 rounded-lg bg-[#00D4FF] py-2.5 text-center text-xs font-semibold text-[#040D21]"
              >
                {t.nav.getConsultation}
              </button>
              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200"
              >
                {isDark ? <Sun className="h-4 w-4 text-[#00D4FF]" /> : <Moon className="h-4 w-4" />}
                <span>{isDark ? t.hero.lightMode : t.hero.darkMode}</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* SEO & Structural Breadcrumb Navigation Above Main Content Area in Subpages */}
      {activePage !== 'home' && (
        <BreadcrumbNav
          activePage={activePage}
          homeLabel={t.nav.home}
          pageLabel={breadcrumbDetails.pageLabel}
          subTopicLabel={breadcrumbDetails.subTopicLabel}
          onNavigateHome={() => navigateToPage('home')}
          onResetSubTopic={breadcrumbDetails.onResetSubTopic}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          lightModeLabel={t.hero.lightMode}
          darkModeLabel={t.hero.darkMode}
        />
      )}

      {/* Dynamic Multi-Page Content Area */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {/* ================= PAGE 1: HOME ================= */}
          {activePage === 'home' && (
            <motion.div
              key="page-home"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {/* Hero Section */}
              <section
                id="page-hero-boundary"
                className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 pt-8 pb-20 lg:pt-12 lg:pb-28"
              >
                <ParticleField isDark={isDark} />
                <div
                  className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-[#00D4FF]/10 dark:bg-[#00D4FF]/15 blur-3xl"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute bottom-0 right-10 h-80 w-80 rounded-full bg-[#00FFFF]/10 dark:bg-[#00FFFF]/10 blur-3xl"
                  aria-hidden="true"
                />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  {/* Hero Workspace Utility Bar */}
                  <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/70 dark:border-slate-800/80 pb-4 text-xs text-slate-600 dark:text-slate-400">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-[#0284C7] dark:text-[#00D4FF]">
                        {t.hero.tagline}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>AI Solutions</span>
                      <span aria-hidden="true">·</span>
                      <span>Cloud &amp; DevOps</span>
                      <span aria-hidden="true">·</span>
                      <span>Cybersecurity</span>
                      <span aria-hidden="true">·</span>
                      <span>Infrastructure</span>
                      <span aria-hidden="true">·</span>
                      <span>Software Engineering</span>
                    </div>

                    <div className="flex items-center gap-4">
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs text-slate-700 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00D4FF] transition-colors whitespace-nowrap"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#00D4FF]" />
                        <span>{COMPANY_INFO.phone}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setIsDark((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#071A3D]/80 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-[#00D4FF]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        aria-label="Toggle Dark or Light Mode"
                      >
                        {isDark ? (
                          <>
                            <Sun className="h-3.5 w-3.5 text-[#00D4FF]" />
                            <span>{t.hero.lightMode}</span>
                          </>
                        ) : (
                          <>
                            <Moon className="h-3.5 w-3.5 text-[#071A3D]" />
                            <span>{t.hero.darkMode}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* 2-Column Hero Split */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-stretch">
                    <div className="lg:col-span-6 flex flex-col justify-center">
                      <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
                        {t.hero.partnerKicker}
                      </div>

                      <h1
                        className="font-display font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]"
                        style={{
                          fontSize: 'clamp(2.25rem, 4vw, 3.75rem)',
                          textWrap: 'balance',
                        }}
                      >
                        {t.hero.headlinePrefix}{' '}
                        <span className="bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#00FFFF] bg-clip-text text-transparent">
                          {t.hero.headlineHighlight}
                        </span>
                      </h1>

                      <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl">
                        {t.hero.subheadline}
                      </p>

                      <div className="mt-8 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => openConsultation()}
                          className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#00D4FF] px-6 py-3.5 text-sm font-semibold text-[#040D21] shadow-lg shadow-[#00D4FF]/20 hover:bg-[#00FFFF] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>{t.hero.ctaPrimary}</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => navigateToPage('services')}
                          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-[#071A3D]/60 px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-[#00D4FF] dark:hover:border-[#00D4FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>{t.hero.ctaSecondary}</span>
                        </button>
                      </div>

                      <div className="mt-10 pt-8 border-t border-slate-200/80 dark:border-slate-800/80 grid grid-cols-3 gap-6">
                        <div>
                          <div className="font-display text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                            99.99%
                          </div>
                          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {t.hero.statUptime}
                          </div>
                        </div>
                        <div>
                          <div className="font-display text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                            ISO 27001
                          </div>
                          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {t.hero.statSecurity}
                          </div>
                        </div>
                        <div>
                          <div className="font-display text-2xl font-bold tabular-nums text-[#0284C7] dark:text-[#00D4FF]">
                            24/7
                          </div>
                          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {t.hero.statNoc}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-6 relative flex items-center">
                      <div className="relative w-full h-full min-h-[380px] sm:min-h-[440px] rounded-2xl border border-slate-200 dark:border-[#00D4FF]/25 bg-slate-900 overflow-hidden shadow-2xl">
                        {!heroImgError ? (
                          <img
                            src={HERO_IMAGE_PATH}
                            alt="ASMA Intelligent Systems isometric AI compute clusters, optical fiber cloud backbone, and cybersecurity command center"
                            referrerPolicy="no-referrer"
                            onError={() => setHeroImgError(true)}
                            className="h-full w-full object-cover object-center"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#040D21] via-[#071A3D] to-[#09285E] p-8 text-center">
                            <BrainCircuit className="h-16 w-16 text-[#00D4FF] mb-4" />
                            <div className="font-display text-xl font-bold text-white">
                              ASMA Autonomous Enterprise Fabric
                            </div>
                          </div>
                        )}

                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040D21]/90 via-[#040D21]/25 to-transparent"
                          aria-hidden="true"
                        />

                        <motion.div
                          animate={{ y: [0, -6, 0] }}
                          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                          className="absolute top-4 left-4 sm:top-6 sm:left-6 rounded-xl border border-white/15 bg-[#040D21]/80 backdrop-blur-md px-3.5 py-2.5 text-white shadow-lg"
                        >
                          <div className="flex items-center gap-2.5">
                            <Cpu className="h-4 w-4 text-[#00FFFF] shrink-0" />
                            <div>
                              <div className="text-xs font-semibold">Enterprise AI Engine</div>
                              <div className="font-mono text-[11px] text-slate-300 tabular-nums">
                                Predictive &amp; RAG Pipelines
                              </div>
                            </div>
                          </div>
                        </motion.div>

                        <motion.div
                          animate={{ y: [0, 6, 0] }}
                          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                          className="absolute top-4 right-4 sm:top-6 sm:right-6 rounded-xl border border-white/15 bg-[#040D21]/80 backdrop-blur-md px-3.5 py-2.5 text-white shadow-lg"
                        >
                          <div className="flex items-center gap-2.5">
                            <Layers className="h-4 w-4 text-[#00D4FF] shrink-0" />
                            <div>
                              <div className="text-xs font-semibold">Multi-Cloud &amp; K8s</div>
                              <div className="font-mono text-[11px] text-slate-300 tabular-nums">
                                AWS · Azure · GitOps
                              </div>
                            </div>
                          </div>
                        </motion.div>

                        <div className="absolute bottom-4 inset-x-4 sm:bottom-6 sm:inset-x-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="rounded-xl border border-white/15 bg-[#040D21]/85 backdrop-blur-md px-4 py-3 text-white">
                            <div className="flex items-center gap-2.5">
                              <Lock className="h-4 w-4 text-[#00FFFF] shrink-0" />
                              <div>
                                <div className="text-xs font-semibold">Zero-Trust Cybersecurity</div>
                                <div className="text-[11px] text-slate-300">
                                  24/7 Threat Monitoring &amp; SOC
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="rounded-xl border border-white/15 bg-[#040D21]/85 backdrop-blur-md px-4 py-3 text-white">
                            <div className="flex items-center gap-2.5">
                              <Terminal className="h-4 w-4 text-[#00D4FF] shrink-0" />
                              <div>
                                <div className="text-xs font-semibold">
                                  Custom Software Engineering
                                </div>
                                <div className="text-[11px] text-slate-300">
                                  Cloud-Native Web, Mobile &amp; ERP
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Home Core Practices Preview */}
              <section className="py-20 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div>
                      <div className="text-xs font-medium text-[#0284C7] dark:text-[#00D4FF]">
                        {t.services.kicker}
                      </div>
                      <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {t.services.title}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateToPage('services')}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#0284C7] dark:text-[#00D4FF] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      <span>View Full Services &amp; Blueprints Page</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                    {SERVICES_DATA.map((service) => (
                      <div
                        key={service.id}
                        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#071A3D]/55 p-6 flex flex-col justify-between hover:border-[#00D4FF]/60 transition-colors"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-xs text-[#0284C7] dark:text-[#00D4FF]">
                              {service.index}
                            </span>
                            {getServiceIcon(service.category)}
                          </div>
                          <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                            {service.shortTitle}
                          </h3>
                          <ul className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                            {service.capabilities.map((cap) => (
                              <li key={cap}>· {cap}</li>
                            ))}
                          </ul>
                        </div>
                        <button
                          type="button"
                          onClick={() => navigateToPage('services')}
                          className="mt-6 pt-3 border-t border-slate-100 dark:border-slate-800 inline-flex items-center justify-between text-xs font-semibold text-[#0284C7] dark:text-[#00D4FF] cursor-pointer"
                        >
                          <span>Explore Practice</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Why Choose Us Counters */}
              {renderWhyChooseSection()}

              {/* Executive Testimonials */}
              {renderTestimonialsSection()}

              {/* Call To Action */}
              {renderCtaBanner()}
            </motion.div>
          )}

          {/* ================= PAGE 2: ABOUT US ================= */}
          {activePage === 'about' && (
            <motion.div
              key="page-about"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {renderSubpageBanner(t.about.kicker, t.about.title, t.about.content)}

              <section className="py-16 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
                    <div className="lg:col-span-6 flex flex-col justify-between">
                      <div>
                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                          Strategic Mandate &amp; Corporate Identity
                        </h2>
                        <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                          {t.about.content}
                        </p>

                        {/* Interactive Segmented Control */}
                        <div className="mt-8">
                          <div
                            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 dark:bg-[#040D21] p-1 border border-slate-200 dark:border-slate-800"
                            role="tablist"
                          >
                            <button
                              type="button"
                              role="tab"
                              aria-selected={aboutTab === 'mission'}
                              onClick={() => setAboutTab('mission')}
                              className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                                aboutTab === 'mission'
                                  ? 'bg-white dark:bg-[#071A3D] text-slate-900 dark:text-[#00D4FF] shadow-xs'
                                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                              }`}
                            >
                              {t.about.tabMission}
                            </button>
                            <button
                              type="button"
                              role="tab"
                              aria-selected={aboutTab === 'vision'}
                              onClick={() => setAboutTab('vision')}
                              className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                                aboutTab === 'vision'
                                  ? 'bg-white dark:bg-[#071A3D] text-slate-900 dark:text-[#00D4FF] shadow-xs'
                                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                              }`}
                            >
                              {t.about.tabVision}
                            </button>
                            <button
                              type="button"
                              role="tab"
                              aria-selected={aboutTab === 'governance'}
                              onClick={() => setAboutTab('governance')}
                              className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                                aboutTab === 'governance'
                                  ? 'bg-white dark:bg-[#071A3D] text-slate-900 dark:text-[#00D4FF] shadow-xs'
                                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                              }`}
                            >
                              {t.about.tabGovernance}
                            </button>
                          </div>

                          <div className="mt-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#071A3D]/60 p-6">
                            {aboutTab === 'mission' && (
                              <div>
                                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                                  <Compass className="h-4 w-4 text-[#0284C7] dark:text-[#00D4FF]" />
                                  <span>{t.about.missionTitle}</span>
                                </div>
                                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                  {t.about.missionText}
                                </p>
                              </div>
                            )}
                            {aboutTab === 'vision' && (
                              <div>
                                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                                  <Sparkles className="h-4 w-4 text-[#0284C7] dark:text-[#00D4FF]" />
                                  <span>{t.about.visionTitle}</span>
                                </div>
                                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                  {t.about.visionText}
                                </p>
                              </div>
                            )}
                            {aboutTab === 'governance' && (
                              <div>
                                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                                  <Award className="h-4 w-4 text-[#0284C7] dark:text-[#00D4FF]" />
                                  <span>{t.about.governanceTitle}</span>
                                </div>
                                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                  {t.about.governanceText}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-200 dark:border-slate-800">
                          <div>
                            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                              {t.about.focusTitle}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                              {t.about.focusText}
                            </p>
                          </div>
                          <div>
                            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                              {t.about.futureTitle}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                              {t.about.futureText}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-6 flex flex-col justify-between">
                      <div className="relative h-full min-h-[420px] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-900">
                        {!aboutImgError ? (
                          <img
                            src={ABOUT_IMAGE_PATH}
                            alt="ASMA Intelligent Systems Technology Innovation and Engineering Center"
                            referrerPolicy="no-referrer"
                            onError={() => setAboutImgError(true)}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#071A3D] to-[#040D21] p-8 text-center">
                            <Globe2 className="h-14 w-14 text-[#00D4FF] mb-3" />
                            <div className="font-display text-lg font-bold text-white">
                              ASMA Engineering &amp; Innovation Hub
                            </div>
                          </div>
                        )}

                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040D21]/90 via-[#040D21]/30 to-transparent"
                          aria-hidden="true"
                        />

                        <div className="absolute bottom-5 inset-x-5 rounded-xl border border-white/15 bg-[#040D21]/85 backdrop-blur-md p-5 text-white">
                          <div className="text-xs font-medium text-[#00D4FF]">
                            Integrated Digital Transformation Lifecycle
                          </div>
                          <div className="mt-3 grid grid-cols-4 gap-2 text-center">
                            <div className="rounded-lg bg-white/5 p-2.5">
                              <div className="font-mono text-xs font-semibold text-[#00FFFF]">01</div>
                              <div className="mt-0.5 text-[11px] font-medium text-slate-200">
                                Assess
                              </div>
                            </div>
                            <div className="rounded-lg bg-white/5 p-2.5">
                              <div className="font-mono text-xs font-semibold text-[#00FFFF]">02</div>
                              <div className="mt-0.5 text-[11px] font-medium text-slate-200">
                                Architect
                              </div>
                            </div>
                            <div className="rounded-lg bg-white/5 p-2.5">
                              <div className="font-mono text-xs font-semibold text-[#00FFFF]">03</div>
                              <div className="mt-0.5 text-[11px] font-medium text-slate-200">
                                Automate
                              </div>
                            </div>
                            <div className="rounded-lg bg-white/5 p-2.5">
                              <div className="font-mono text-xs font-semibold text-[#00FFFF]">04</div>
                              <div className="mt-0.5 text-[11px] font-medium text-slate-200">
                                Secure
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {renderWhyChooseSection()}
              {renderCtaBanner()}
            </motion.div>
          )}

          {/* ================= PAGE 3: SERVICES ================= */}
          {activePage === 'services' && (
            <motion.div
              key="page-services"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {renderSubpageBanner(t.services.kicker, t.services.title, t.services.subtitle)}

              <section className="py-16 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  {/* Interactive Filter Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div
                      className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/70 dark:bg-[#071A3D]/80 p-1 border border-slate-200 dark:border-slate-800"
                      role="tablist"
                      aria-label="Filter Services by Practice"
                    >
                      {[
                        { id: 'all', label: t.services.filterAll },
                        { id: 'ai', label: 'AI Solutions' },
                        { id: 'cloud', label: 'Cloud & DevOps' },
                        { id: 'security', label: 'Cybersecurity' },
                        { id: 'infra', label: 'Infrastructure' },
                        { id: 'software', label: 'Software Engineering' },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={serviceFilter === tab.id}
                          onClick={() => setServiceFilter(tab.id)}
                          className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            serviceFilter === tab.id
                              ? 'bg-white dark:bg-[#00D4FF] text-slate-900 dark:text-[#040D21] font-semibold shadow-xs'
                              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Asymmetric Bento Grid of Service Cards */}
                  <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {filteredServices.map((service) => (
                      <motion.article
                        key={service.id}
                        layout
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className={`${
                          serviceFilter === 'all' ? service.colSpan : 'lg:col-span-6'
                        } group relative flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800/90 hover:border-[#0284C7] dark:hover:border-[#00D4FF]/60 bg-white dark:bg-[#071A3D]/55 backdrop-blur-md p-7 sm:p-8 transition-colors`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-4">
                            <span className="font-mono text-xs font-semibold text-[#0284C7] dark:text-[#00D4FF]">
                              {service.index}. {service.shortTitle}
                            </span>
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#040D21]/80">
                              {getServiceIcon(service.category)}
                            </div>
                          </div>

                          <h2 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
                            {service.title}
                          </h2>

                          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            {service.summary}
                          </p>

                          <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800/80">
                            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                              {t.services.capabilitiesLabel}
                            </div>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {service.capabilities.map((cap) => (
                                <li
                                  key={cap}
                                  className="flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200"
                                >
                                  <CheckCircle2 className="h-4 w-4 text-[#0284C7] dark:text-[#00D4FF] shrink-0" />
                                  <span>{cap}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                              Enterprise Deliverables
                            </div>
                            <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                              {service.deliverables.map((del) => (
                                <li key={del}>· {del}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-8 pt-5 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                          <div>
                            <div className="font-mono text-sm font-semibold text-[#0284C7] dark:text-[#00FFFF] tabular-nums">
                              {service.impactMetric}
                            </div>
                            <div className="text-xs text-slate-500 dark:text-slate-400">
                              {service.impactDetail}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => openConsultation(service.title)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-[#00D4FF] group-hover:text-[#0284C7] dark:group-hover:text-[#00FFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>
                              {t.services.consultPrefix} {service.shortTitle}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </button>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                </div>
              </section>

              <FaqSection onOpenConsultation={openConsultation} />
              {renderCtaBanner()}
            </motion.div>
          )}

          {/* ================= PAGE 4: TECHNOLOGY STACK ================= */}
          {activePage === 'technology' && (
            <motion.div
              key="page-technology"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {renderSubpageBanner(t.technology.kicker, t.technology.title, t.technology.subtitle)}

              <section className="py-16 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div
                    className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/70 dark:bg-[#071A3D]/80 p-1 border border-slate-200 dark:border-slate-800"
                    role="tablist"
                    aria-label="Filter Technology Stack"
                  >
                    {[
                      'All',
                      'AI & Data',
                      'Cloud & Infrastructure',
                      'DevOps & Containers',
                      'Engineering & Security',
                    ].map((domain) => (
                      <button
                        key={domain}
                        type="button"
                        role="tab"
                        aria-selected={techFilter === domain}
                        onClick={() => setTechFilter(domain)}
                        className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          techFilter === domain
                            ? 'bg-white dark:bg-[#00D4FF] text-slate-900 dark:text-[#040D21] font-semibold shadow-xs'
                            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        {domain}
                      </button>
                    ))}
                  </div>

                  <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {filteredTech.map((tech) => {
                        const isSelected = selectedTech.id === tech.id;
                        return (
                          <button
                            key={tech.id}
                            type="button"
                            onClick={() => setSelectedTech(tech)}
                            className={`text-left rounded-xl border p-5 transition-all duration-150 cursor-pointer ${
                              isSelected
                                ? 'border-[#0284C7] dark:border-[#00D4FF] bg-[#0284C7]/5 dark:bg-[#00D4FF]/10 shadow-sm'
                                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#071A3D]/45 hover:border-slate-300 dark:hover:border-slate-700'
                            }`}
                          >
                            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                              {tech.domain}
                            </div>
                            <div className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-white">
                              {tech.name}
                            </div>
                            <div className="mt-1 text-xs text-[#0284C7] dark:text-[#00D4FF] font-medium">
                              {tech.role}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-[#00D4FF]/30 bg-white dark:bg-[#071A3D]/80 p-7">
                      <div className="text-xs font-medium text-[#0284C7] dark:text-[#00D4FF]">
                        {t.technology.specKicker} · {selectedTech.domain}
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                        {selectedTech.name}
                      </h3>
                      <div className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                        {selectedTech.role}
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {selectedTech.enterpriseUse}
                      </p>
                      <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
                        <button
                          type="button"
                          onClick={() => openConsultation(`${selectedTech.name} Architecture`)}
                          className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#071A3D] dark:bg-[#00D4FF] px-4 py-2.5 text-xs font-semibold text-white dark:text-[#040D21] hover:bg-[#0B2559] dark:hover:bg-[#00FFFF] transition-colors cursor-pointer"
                        >
                          <span>
                            {t.technology.discussPrefix} {selectedTech.name}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {renderCtaBanner()}
            </motion.div>
          )}

          {/* ================= PAGE 5: INDUSTRIES ================= */}
          {activePage === 'industries' && (
            <motion.div
              key="page-industries"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {renderSubpageBanner(t.industries.kicker, t.industries.title, t.industries.subtitle)}

              <section className="py-16 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                      {INDUSTRIES_DATA.map((ind) => {
                        const active = selectedIndustry.id === ind.id;
                        return (
                          <button
                            key={ind.id}
                            type="button"
                            onClick={() => setSelectedIndustry(ind)}
                            className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-150 cursor-pointer ${
                              active
                                ? 'border-[#0284C7] dark:border-[#00D4FF] bg-[#0284C7]/8 dark:bg-[#00D4FF]/15 text-slate-900 dark:text-white shadow-sm'
                                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#040D21]/60 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[11px] text-slate-400">
                                {ind.sectorCode}
                              </span>
                              <span
                                className={
                                  active
                                    ? 'text-[#0284C7] dark:text-[#00D4FF]'
                                    : 'text-slate-400 dark:text-slate-500'
                                }
                              >
                                {getIndustryIcon(ind.id)}
                              </span>
                            </div>
                            <div className="mt-6 font-display text-base font-bold">{ind.name}</div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#071A3D]/70 p-7 sm:p-8 flex flex-col justify-between">
                      <div>
                        <div className="text-xs font-medium text-[#0284C7] dark:text-[#00D4FF]">
                          {selectedIndustry.sectorCode} · {selectedIndustry.name} Sector Blueprint
                        </div>
                        <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                          {selectedIndustry.headline}
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {selectedIndustry.description}
                        </p>

                        <div className="mt-6 space-y-2">
                          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {t.industries.deliverablesLabel}
                          </div>
                          {selectedIndustry.solutions.map((sol) => (
                            <div
                              key={sol}
                              className="flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200"
                            >
                              <CheckCircle2 className="h-4 w-4 text-[#0284C7] dark:text-[#00D4FF] shrink-0" />
                              <span>{sol}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {t.industries.impactLabel}
                          </div>
                          <div className="font-mono text-xs font-semibold text-[#0284C7] dark:text-[#00FFFF]">
                            {selectedIndustry.outcomeMetric}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            openConsultation(`${selectedIndustry.name} Industry Solutions`)
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-[#00D4FF] hover:underline whitespace-nowrap cursor-pointer"
                        >
                          <span>{t.industries.exploreCaseStudies}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {renderTestimonialsSection()}
              {renderCtaBanner()}
            </motion.div>
          )}

          {/* ================= PAGE 6: CONTACT ================= */}
          {activePage === 'contact' && (
            <motion.div
              key="page-contact"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {renderSubpageBanner(
                t.contact.kicker,
                t.contact.title,
                `${t.contact.subtitlePrefix} ${COMPANY_INFO.phone}`
              )}

              <section className="py-16 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Left Column: Contact Form */}
                    <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#071A3D]/60 p-7 sm:p-10">
                      <div className="text-xs font-medium text-[#0284C7] dark:text-[#00D4FF]">
                        {t.contact.kicker}
                      </div>
                      <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                        {t.contact.title}
                      </h2>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                        {t.contact.subtitlePrefix}{' '}
                        <a
                          href={COMPANY_INFO.phoneHref}
                          className="font-mono font-semibold text-[#0284C7] dark:text-[#00D4FF] hover:underline"
                        >
                          {COMPANY_INFO.phone}
                        </a>
                        .
                      </p>

                      {contactSubmitted ? (
                        <div className="mt-8 rounded-xl border border-[#00D4FF]/40 bg-[#00D4FF]/10 p-6 text-center">
                          <CheckCircle2 className="mx-auto h-10 w-10 text-[#0284C7] dark:text-[#00D4FF]" />
                          <h3 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white">
                            Inquiry Received by ASMA Intelligent Systems
                          </h3>
                          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                            Thank you, <span className="font-semibold">{contactForm.name}</span>. A
                            principal solutions architect will contact you at{' '}
                            <span className="font-mono">{contactForm.email}</span> or{' '}
                            <span className="font-mono">{contactForm.phone}</span> shortly.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setContactSubmitted(false);
                              setContactForm({
                                name: '',
                                email: '',
                                phone: '',
                                company: '',
                                message: '',
                              });
                            }}
                            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#071A3D] dark:bg-[#00D4FF] px-5 py-2.5 text-xs font-semibold text-white dark:text-[#040D21] cursor-pointer"
                          >
                            Send Another Message
                          </button>
                        </div>
                      ) : (
                        <form onSubmit={handleContactSubmit} className="mt-6 space-y-4" noValidate>
                          {contactError && (
                            <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-600 dark:text-red-300">
                              {contactError}
                            </div>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label
                                htmlFor="contact-name"
                                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                              >
                                {t.contact.nameLabel}
                              </label>
                              <input
                                id="contact-name"
                                type="text"
                                value={contactForm.name}
                                onChange={(e) =>
                                  setContactForm({ ...contactForm, name: e.target.value })
                                }
                                placeholder="Enter your full name"
                                className="w-full rounded-lg border border-slate-300 dark:border-slate-700/80 bg-slate-50 dark:bg-[#040D21]/80 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#00D4FF] focus:outline-none"
                                required
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="contact-email"
                                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                              >
                                {t.contact.emailLabel}
                              </label>
                              <input
                                id="contact-email"
                                type="email"
                                value={contactForm.email}
                                onChange={(e) =>
                                  setContactForm({ ...contactForm, email: e.target.value })
                                }
                                placeholder="name@company.com"
                                className="w-full rounded-lg border border-slate-300 dark:border-slate-700/80 bg-slate-50 dark:bg-[#040D21]/80 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#00D4FF] focus:outline-none"
                                required
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label
                                htmlFor="contact-phone"
                                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                              >
                                {t.contact.phoneLabel}
                              </label>
                              <input
                                id="contact-phone"
                                type="tel"
                                value={contactForm.phone}
                                onChange={(e) =>
                                  setContactForm({ ...contactForm, phone: e.target.value })
                                }
                                placeholder="+91 81050 13336"
                                className="w-full rounded-lg border border-slate-300 dark:border-slate-700/80 bg-slate-50 dark:bg-[#040D21]/80 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#00D4FF] focus:outline-none"
                                required
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="contact-company"
                                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                              >
                                {t.contact.companyLabel}
                              </label>
                              <input
                                id="contact-company"
                                type="text"
                                value={contactForm.company}
                                onChange={(e) =>
                                  setContactForm({ ...contactForm, company: e.target.value })
                                }
                                placeholder="Your organization name"
                                className="w-full rounded-lg border border-slate-300 dark:border-slate-700/80 bg-slate-50 dark:bg-[#040D21]/80 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#00D4FF] focus:outline-none"
                              />
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="contact-message"
                              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                            >
                              {t.contact.messageLabel}
                            </label>
                            <textarea
                              id="contact-message"
                              rows={4}
                              value={contactForm.message}
                              onChange={(e) =>
                                setContactForm({ ...contactForm, message: e.target.value })
                              }
                              placeholder="Tell us about your AI, Cloud, Cybersecurity, Infrastructure, or Software Engineering requirements..."
                              className="w-full rounded-lg border border-slate-300 dark:border-slate-700/80 bg-slate-50 dark:bg-[#040D21]/80 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#00D4FF] focus:outline-none"
                              required
                            />
                          </div>

                          <button
                            type="submit"
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#00D4FF] px-6 py-3.5 text-sm font-semibold text-[#040D21] hover:bg-[#00FFFF] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <Send className="h-4 w-4" />
                            <span>{t.contact.submitButton}</span>
                          </button>
                        </form>
                      )}
                    </div>

                    {/* Right Column: Direct Channels & Map */}
                    <div className="lg:col-span-5 space-y-6">
                      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#071A3D]/60 p-7">
                        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                          {t.contact.directChannelsTitle}
                        </h3>
                        <div className="mt-5 space-y-4 text-sm">
                          <div className="flex items-start gap-3.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#00D4FF]/15 text-[#0284C7] dark:text-[#00D4FF] shrink-0">
                              <Phone className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="text-xs text-slate-500 dark:text-slate-400">
                                24/7 Enterprise &amp; Consultation Line
                              </div>
                              <a
                                href={COMPANY_INFO.phoneHref}
                                className="font-mono text-base font-bold text-slate-900 dark:text-white hover:text-[#0284C7] dark:hover:text-[#00D4FF] transition-colors"
                              >
                                {COMPANY_INFO.phone}
                              </a>
                            </div>
                          </div>

                          <div className="flex items-start gap-3.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#00D4FF]/15 text-[#0284C7] dark:text-[#00D4FF] shrink-0">
                              <Mail className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="text-xs text-slate-500 dark:text-slate-400">
                                Architecture &amp; RFP Desk
                              </div>
                              <a
                                href={`mailto:${COMPANY_INFO.email}`}
                                className="font-medium text-slate-900 dark:text-white hover:text-[#0284C7] dark:hover:text-[#00D4FF] transition-colors"
                              >
                                {COMPANY_INFO.email}
                              </a>
                            </div>
                          </div>

                          <div className="flex items-start gap-3.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#00D4FF]/15 text-[#0284C7] dark:text-[#00D4FF] shrink-0">
                              <MapPin className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="text-xs text-slate-500 dark:text-slate-400">
                                Corporate Headquarters
                              </div>
                              <div className="font-medium text-slate-900 dark:text-white">
                                {COMPANY_INFO.headquarters}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-start gap-3.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#00D4FF]/15 text-[#0284C7] dark:text-[#00D4FF] shrink-0">
                              <Building2 className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="text-xs text-slate-500 dark:text-slate-400">
                                Regional Office
                              </div>
                              <div className="font-medium text-slate-900 dark:text-white">
                                {COMPANY_INFO.regionalOffice}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
                          <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
                            {t.contact.socialLabel}
                          </div>
                          <div className="flex items-center gap-3">
                            {[
                              {
                                name: 'Facebook',
                                svg: (
                                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                                  </svg>
                                ),
                              },
                              {
                                name: 'Instagram',
                                svg: (
                                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                  </svg>
                                ),
                              },
                              {
                                name: 'LinkedIn',
                                svg: (
                                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                                  </svg>
                                ),
                              },
                              {
                                name: 'YouTube',
                                svg: (
                                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                  </svg>
                                ),
                              },
                            ].map((social) => (
                              <button
                                key={social.name}
                                type="button"
                                onClick={() => openConsultation(`Social Inquiry via ${social.name}`)}
                                aria-label={social.name}
                                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#040D21] text-slate-700 dark:text-slate-200 hover:border-[#00D4FF] hover:text-[#0284C7] dark:hover:text-[#00D4FF] transition-colors cursor-pointer"
                              >
                                {social.svg}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Interactive Map */}
                      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#071A3D]/60 overflow-hidden">
                        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-5 py-3">
                          <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                            {t.contact.mapTitle}
                          </span>
                          <div className="flex items-center gap-1">
                            {[
                              { id: 'hq', label: 'Salem HQ' },
                              { id: 'regional', label: 'Bengaluru Office' },
                              { id: 'soc', label: 'Cyber SOC' },
                            ].map((loc) => (
                              <button
                                key={loc.id}
                                type="button"
                                onClick={() => setMapRegion(loc.id as 'hq' | 'regional' | 'soc')}
                                className={`rounded px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                                  mapRegion === loc.id
                                    ? 'bg-[#00D4FF] text-[#040D21] font-semibold'
                                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                }`}
                              >
                                {loc.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="relative h-56 w-full bg-[#040D21] p-5 flex flex-col justify-between overflow-hidden">
                          <svg
                            className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
                            viewBox="0 0 400 220"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M0 40H400M0 80H400M0 120H400M0 160H400M0 200H400M60 0V220M120 0V220M180 0V220M240 0V220M300 0V220M360 0V220"
                              stroke="#00D4FF"
                              strokeWidth="0.6"
                            />
                            <path
                              d="M30 170 Q 140 60 230 110 T 370 55"
                              stroke="#00FFFF"
                              strokeWidth="1.5"
                              strokeDasharray="4 4"
                            />
                            <circle cx="230" cy="110" r="28" stroke="#00D4FF" strokeOpacity="0.4" />
                            <circle cx="230" cy="110" r="6" fill="#00FFFF" />
                          </svg>

                          <div className="relative z-10 flex items-center justify-between">
                            <span className="font-mono text-[11px] text-[#00D4FF] tabular-nums">
                              {mapRegion === 'hq' && '11.6643° N, 78.1460° E · Salem Corporate HQ'}
                              {mapRegion === 'regional' &&
                                '12.9716° N, 77.5946° E · Bengaluru Regional Office'}
                              {mapRegion === 'soc' && 'Zero-Trust Cyber Defense Command'}
                            </span>
                          </div>

                          <div className="relative z-10 rounded-xl border border-white/15 bg-[#071A3D]/90 backdrop-blur-md p-3.5 text-white">
                            <div className="flex items-center justify-between gap-2">
                              <div>
                                <div className="text-xs font-bold">
                                  {mapRegion === 'hq' &&
                                    'ASMA Intelligent Systems – Corporate Headquarters'}
                                  {mapRegion === 'regional' &&
                                    'ASMA Regional Office & Cloud Engineering Hub'}
                                  {mapRegion === 'soc' && 'ASMA 24/7 Security Operations Center'}
                                </div>
                                <div className="text-[11px] text-slate-300 mt-0.5">
                                  {mapRegion === 'regional'
                                    ? COMPANY_INFO.regionalOffice
                                    : COMPANY_INFO.headquarters}{' '}
                                  · Tel: {COMPANY_INFO.phone}
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => openConsultation('On-Site Executive Briefing')}
                                className="rounded-lg bg-[#00D4FF] px-3 py-1.5 text-[11px] font-semibold text-[#040D21] hover:bg-[#00FFFF] whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                {t.contact.bookVisit}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <FaqSection onOpenConsultation={openConsultation} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Global Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#030917] pt-16 pb-12 text-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200 dark:border-slate-800/80">
            <div className="lg:col-span-4 space-y-4">
              <BrandLogo compact={false} />
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 max-w-sm">
                {t.footer.description}
              </p>
              <div className="pt-1 font-mono text-xs text-slate-700 dark:text-slate-300">
                Direct Line:{' '}
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-semibold text-[#0284C7] dark:text-[#00D4FF] hover:underline"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <div className="font-display text-xs font-bold text-slate-900 dark:text-white">
                {t.footer.quickLinks}
              </div>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                {navTabs.map((tab) => (
                  <li key={tab.id}>
                    <button
                      type="button"
                      onClick={() => navigateToPage(tab.id)}
                      className="hover:text-[#0284C7] dark:hover:text-[#00D4FF] cursor-pointer"
                    >
                      {tab.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <div className="font-display text-xs font-bold text-slate-900 dark:text-white">
                {t.footer.services}
              </div>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                {SERVICES_DATA.map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setServiceFilter(s.category);
                        navigateToPage('services');
                      }}
                      className="text-left hover:text-[#0284C7] dark:hover:text-[#00D4FF] transition-colors cursor-pointer"
                    >
                      {s.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <div className="font-display text-xs font-bold text-slate-900 dark:text-white">
                {t.footer.contactInfo}
              </div>
              <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                <div>Phone: {COMPANY_INFO.phone}</div>
                <div>Email: {COMPANY_INFO.email}</div>
                <div>Corporate HQ: {COMPANY_INFO.headquarters}</div>
                <div>Regional Office: {COMPANY_INFO.regionalOffice}</div>
              </div>
              <div className="pt-2 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                <button
                  type="button"
                  onClick={() => navigateToPage('contact')}
                  className="hover:text-[#00D4FF] cursor-pointer"
                >
                  Facebook
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => navigateToPage('contact')}
                  className="hover:text-[#00D4FF] cursor-pointer"
                >
                  Instagram
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => navigateToPage('contact')}
                  className="hover:text-[#00D4FF] cursor-pointer"
                >
                  LinkedIn
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => navigateToPage('contact')}
                  className="hover:text-[#00D4FF] cursor-pointer"
                >
                  YouTube
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <div>{t.footer.rights}</div>
            <div className="flex items-center gap-4">
              <span>{t.hero.tagline}</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => openConsultation()}
                className="font-medium text-[#0284C7] dark:text-[#00D4FF] hover:underline cursor-pointer"
              >
                {t.footer.scheduleConsultation}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Executive Consultation Modal */}
      <ConsultationModal
        isOpen={modalOpen}
        initialService={modalService}
        onClose={() => setModalOpen(false)}
      />

      {/* Discreet Glassmorphic Cookie Consent Banner */}
      <CookieConsentBanner />

      {/* Smooth-Scroll Back to Top Button */}
      <BackToTopButton />

      {/* Floating Glassmorphic AI Consultation Chat Widget */}
      <FloatingChatWidget />
    </div>
  );
}
