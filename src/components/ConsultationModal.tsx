import React, { useState } from 'react';
import { X, CheckCircle2, PhoneCall, Calendar, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, SERVICES_DATA } from '../data/companyData';

interface ConsultationModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  initialService = 'Artificial Intelligence Solutions',
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [selectedService, setSelectedService] = useState(initialService);
  const [projectScope, setProjectScope] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError('Please complete your name, business email, and phone number.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid corporate or personal email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
    >
      <div className="relative w-full max-w-xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#071A3D] p-6 sm:p-8 shadow-2xl">
        <button
          type="button"
          onClick={resetAndClose}
          className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#00D4FF]/15 text-[#0284C7] dark:text-[#00D4FF]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3
              id="consultation-modal-title"
              className="font-display text-2xl font-bold text-slate-900 dark:text-white"
            >
              Consultation Briefing Confirmed
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
              Thank you, <span className="font-semibold text-slate-900 dark:text-white">{name}</span>. Our solutions architecture team for{' '}
              <span className="font-semibold text-[#0284C7] dark:text-[#00D4FF]">{selectedService}</span> will reach out within 4 business hours.
            </p>
            <div className="mt-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#040D21]/70 p-4 text-left text-xs text-slate-600 dark:text-slate-300 space-y-1">
              <div>
                <span className="text-slate-400">Organization:</span> {company || 'Enterprise Inquiry'}
              </div>
              <div>
                <span className="text-slate-400">Contact:</span> {email} · {phone}
              </div>
              <div>
                <span className="text-slate-400">Direct Priority Line:</span> {COMPANY_INFO.phone}
              </div>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-[#00D4FF] px-6 py-2.5 text-sm font-semibold text-[#040D21] hover:bg-[#00FFFF] transition-colors whitespace-nowrap"
            >
              Return to ASMA Intelligent Systems
            </button>
          </div>
        ) : (
          <div>
            <div className="text-xs font-medium text-[#0284C7] dark:text-[#00D4FF]">
              Executive Architecture Briefing · Direct Line {COMPANY_INFO.phone}
            </div>
            <h3
              id="consultation-modal-title"
              className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white"
            >
              Schedule a Free Consultation
            </h3>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              Connect with an ASMA principal architect to evaluate your roadmap across AI, Cloud, Cybersecurity, Infrastructure, or Custom Software.
            </p>

            {error && (
              <div className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs font-medium text-red-600 dark:text-red-300">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarav Sharma"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#040D21]/80 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#00D4FF] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="aarav@enterprise.com"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#040D21]/80 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#00D4FF] focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#040D21]/80 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#00D4FF] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Global Systems Ltd."
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#040D21]/80 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#00D4FF] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Primary Practice Area
                </label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#040D21] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#00D4FF] focus:outline-none"
                >
                  {SERVICES_DATA.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Architectural Objectives & Timeline
                </label>
                <textarea
                  rows={3}
                  value={projectScope}
                  onChange={(e) => setProjectScope(e.target.value)}
                  placeholder="Briefly describe your target architecture, cloud migration goals, or AI use case..."
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#040D21]/80 px-3.5 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#00D4FF] focus:outline-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00D4FF] transition-colors whitespace-nowrap"
                >
                  <PhoneCall className="h-4 w-4 text-[#0284C7] dark:text-[#00D4FF]" />
                  <span>Call Direct: {COMPANY_INFO.phone}</span>
                </a>
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#00D4FF] px-5 py-2.5 text-sm font-semibold text-[#040D21] hover:bg-[#00FFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Confirm Consultation Request</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
