import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ArrowRight, PhoneCall } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export interface FaqItem {
  id: string;
  index: string;
  category: 'AI & Data' | 'Cloud & DevOps' | 'Security & Compliance' | 'Engagement & SLA';
  question: string;
  answer: string;
  keyTakeaway: string;
}

const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    index: '01',
    category: 'AI & Data',
    question: 'How does ASMA ensure data privacy when deploying custom Enterprise AI and LLM pipelines?',
    answer:
      'All enterprise AI models and Retrieval-Augmented Generation (RAG) pipelines are deployed within your dedicated virtual private cloud (AWS VPC or Azure VNet) or sovereign on-premise cluster. Your proprietary telemetry and documents are encrypted at rest and in transit, and are never used to train public foundation models.',
    keyTakeaway: 'Zero public data retention · Private VPC & Sovereign Cloud isolation',
  },
  {
    id: 'faq-2',
    index: '02',
    category: 'Cloud & DevOps',
    question: 'Can you migrate legacy ERP and monolithic workloads to AWS or Azure with zero operational downtime?',
    answer:
      'Yes. Our Cloud & DevOps practice utilizes phased blue-green cutovers, real-time database replication, and Infrastructure-as-Code (Terraform/Bicep) landing zones. Mission-critical transactions remain active throughout the transition, backed by automated rollback safeguards and a 99.99% availability SLA.',
    keyTakeaway: 'Phased blue-green cutover · Automated IaC validation · 99.99% Uptime SLA',
  },
  {
    id: 'faq-3',
    index: '03',
    category: 'Security & Compliance',
    question: 'What regulatory frameworks do your Cybersecurity and Infrastructure architectures support?',
    answer:
      'We engineer continuous compliance controls and automated audit reporting aligned with ISO/IEC 27001, SOC 2 Type II, HIPAA, PCI-DSS, and GDPR. Our 24/7 Security Operations Center (SOC) provides real-time SIEM/SOAR telemetry correlation and automated endpoint containment in under 12 minutes.',
    keyTakeaway: 'ISO 27001, SOC 2 Type II, HIPAA & PCI-DSS · < 12 min Mean Time to Contain',
  },
  {
    id: 'faq-4',
    index: '04',
    category: 'Engagement & SLA',
    question: 'How is 24/7 Technical Support structured for managed infrastructure and mission-critical software?',
    answer:
      'Every enterprise deployment includes direct escalation access to our global Network and Security Operations Centers (NOC/SOC). We provide proactive synthetic monitoring, predictive hardware and cluster health alerts, and dedicated principal engineers bound by strict response and resolution SLAs.',
    keyTakeaway: '24/7/365 NOC & SOC coverage · Dedicated principal solutions architects',
  },
  {
    id: 'faq-5',
    index: '05',
    category: 'Engagement & SLA',
    question: 'How do we initiate a technical discovery or custom software engineering engagement?',
    answer:
      'Engagements begin with a complimentary Executive Architecture Briefing. Our principal architects evaluate your current systems estate, security posture, and target business KPIs to deliver a phased technical blueprint, timeline, and transparent Total Cost of Ownership (TCO) estimate.',
    keyTakeaway: 'Complimentary Architecture Briefing · Fixed-scope & dedicated pod models',
  },
  {
    id: 'faq-6',
    index: '06',
    category: 'Cloud & DevOps',
    question: 'Do we retain full ownership of custom source code, AI weights, and Kubernetes manifests?',
    answer:
      'Absolutely. Upon deployment, your organization retains 100% intellectual property ownership of all custom application source code, fine-tuned model weights, CI/CD pipelines, and Terraform infrastructure definitions, complete with comprehensive architectural runbooks.',
    keyTakeaway: '100% client IP ownership · Zero vendor lock-in · Complete runbook handover',
  },
];

interface FaqSectionProps {
  onOpenConsultation: (topic?: string) => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenConsultation }) => {
  const [openId, setOpenId] = useState<string>(FAQ_DATA[0].id);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'AI & Data', 'Cloud & DevOps', 'Security & Compliance', 'Engagement & SLA'];

  const filteredFaqs =
    activeCategory === 'All'
      ? FAQ_DATA
      : FAQ_DATA.filter((item) => item.category === activeCategory);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      className="py-20 lg:py-28 border-b border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-100/60 dark:bg-[#141414]/25"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="text-xs font-medium text-[#B45309] dark:text-[#F59E0B]">
              07 · Enterprise Architecture &amp; Delivery FAQ
            </div>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-3 max-w-2xl text-base text-neutral-600 dark:text-neutral-300">
              Clear answers regarding AI data sovereignty, zero-downtime cloud migrations, cybersecurity compliance, and 24/7 enterprise SLA governance.
            </p>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            className="flex flex-wrap items-center gap-1 rounded-xl bg-neutral-200/70 dark:bg-[#141414]/80 p-1 border border-neutral-200 dark:border-neutral-800"
            role="tablist"
            aria-label="Filter FAQ by topic"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-white dark:bg-[#F59E0B] text-neutral-900 dark:text-[#0A0A0A] font-semibold shadow-xs'
                    : 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Glassmorphism Accordion List */}
          <div className="lg:col-span-8 space-y-3.5">
            {filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-colors backdrop-blur-md ${
                    isOpen
                      ? 'border-[#B45309] dark:border-[#F59E0B]/60 bg-white/95 dark:bg-[#141414]/75 shadow-md'
                      : 'border-neutral-200 dark:border-neutral-800/90 bg-white/75 dark:bg-[#141414]/40 hover:border-neutral-300 dark:hover:border-neutral-700'
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggleItem(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                          <span className="font-mono font-semibold text-[#B45309] dark:text-[#F59E0B] tabular-nums">
                            {faq.index}.
                          </span>
                          <span>{faq.category}</span>
                        </div>
                        <div className="mt-1 font-display text-base sm:text-lg font-bold text-neutral-900 dark:text-white">
                          {faq.question}
                        </div>
                      </div>
                      <span
                        className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-transform duration-150 ${
                          isOpen
                            ? 'rotate-180 border-[#B45309] dark:border-[#F59E0B] bg-[#F59E0B]/15 text-[#B45309] dark:text-[#F59E0B]'
                            : 'border-neutral-200 dark:border-neutral-700/80 text-neutral-500 dark:text-neutral-400'
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${faq.id}`}
                        role="region"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.16 }}
                        className="px-6 pb-6 pt-1 border-t border-neutral-100 dark:border-neutral-800/70"
                      >
                        <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                          {faq.answer}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-neutral-100 dark:border-neutral-800/60 text-xs">
                          <span className="font-mono text-[#B45309] dark:text-[#FBBF24]">
                            {faq.keyTakeaway}
                          </span>
                          <button
                            type="button"
                            onClick={() => onOpenConsultation(`FAQ Inquiry: ${faq.category}`)}
                            className="inline-flex items-center gap-1 font-semibold text-neutral-900 dark:text-[#F59E0B] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>Ask an Architect</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right Column: Direct Architectural Advisory Card */}
          <div className="lg:col-span-4 rounded-2xl border border-neutral-200 dark:border-[#F59E0B]/30 bg-white/85 dark:bg-[#141414]/70 backdrop-blur-md p-7 flex flex-col justify-between">
            <div>
              <div className="text-xs font-medium text-[#B45309] dark:text-[#F59E0B]">
                Custom Technical Due Diligence
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-neutral-900 dark:text-white">
                Need a Custom Security or Architecture Questionnaire?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                Our principal engineers assist enterprise procurement and infosec teams with custom RFP responses, network topology diagrams, and compliance attestations.
              </p>

              <div className="mt-6 space-y-2.5 border-t border-neutral-200 dark:border-neutral-800 pt-5 text-xs text-neutral-600 dark:text-neutral-300">
                <div>· Custom SLA &amp; Disaster Recovery Runbooks</div>
                <div>· Sovereign AI &amp; Hybrid Cloud Cost Modeling</div>
                <div>· SOC 2 Type II &amp; ISO 27001 Security Briefings</div>
              </div>
            </div>

            <div className="mt-7 space-y-3">
              <button
                type="button"
                onClick={() => onOpenConsultation('Enterprise Technical Due Diligence')}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#141414] dark:bg-[#F59E0B] px-5 py-3 text-xs font-semibold text-white dark:text-[#0A0A0A] hover:bg-[#262626] dark:hover:bg-[#FBBF24] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request Architecture Briefing</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={COMPANY_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-200 dark:border-neutral-700/80 bg-neutral-50 dark:bg-[#0A0A0A]/70 px-4 py-2.5 text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:border-[#F59E0B] transition-colors whitespace-nowrap"
              >
                <PhoneCall className="h-3.5 w-3.5 text-[#B45309] dark:text-[#F59E0B]" />
                <span>Direct Advisory: {COMPANY_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
