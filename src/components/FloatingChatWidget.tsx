import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquareCode, X, Send, CheckCircle2, PhoneCall, BrainCircuit } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

const DEFAULT_AI_INTENT =
  "Hi ASMA team, I'd like to start an AI consultation to explore custom machine learning, predictive analytics, or enterprise AI automation for our organization.";

export const FloatingChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [intentMessage, setIntentMessage] = useState<string>(DEFAULT_AI_INTENT);
  const [error, setError] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please enter your name and work email.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setPhone('');
    setIntentMessage(DEFAULT_AI_INTENT);
    setError('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label="Start an AI Consultation"
            className="mb-3 w-[calc(100vw-2.5rem)] max-w-sm rounded-2xl border border-slate-200/90 dark:border-[#00D4FF]/40 bg-white/90 dark:bg-[#071A3D]/90 backdrop-blur-xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 dark:border-slate-800/90 bg-slate-100/80 dark:bg-[#040D21]/85 px-4 py-3.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00D4FF]/15 text-[#0284C7] dark:text-[#00D4FF] shrink-0">
                  <BrainCircuit className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-sm font-bold text-slate-900 dark:text-white truncate">
                    AI Solutions Desk
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    ASMA Intelligent Systems · Direct Inquiry
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-white transition-colors cursor-pointer"
                aria-label="Close AI consultation widget"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 sm:p-5">
              {submitted ? (
                <div className="py-4 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#0284C7] dark:text-[#00D4FF]" />
                  <h4 className="mt-2.5 font-display text-base font-bold text-slate-900 dark:text-white">
                    AI Consultation Request Sent
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    Thank you, <span className="font-semibold text-slate-900 dark:text-white">{name}</span>. An ASMA AI architect will reach out to{' '}
                    <span className="font-mono">{email}</span> shortly.
                  </p>
                  <div className="mt-4 flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-[#00D4FF] transition-colors cursor-pointer"
                    >
                      New Message
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="rounded-lg bg-[#00D4FF] px-3.5 py-1.5 text-xs font-semibold text-[#040D21] hover:bg-[#00FFFF] transition-colors cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                  {error && (
                    <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-[11px] font-medium text-red-600 dark:text-red-300">
                      {error}
                    </div>
                  )}

                  {/* Quick Intent Presets */}
                  <div>
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                      Consultation Focus
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        {
                          label: 'AI Automation',
                          text: "Hi ASMA team, I'd like to start an AI consultation focused on intelligent workflow automation and custom LLM agents.",
                        },
                        {
                          label: 'Predictive ML',
                          text: "Hi ASMA team, I'd like to start an AI consultation for predictive analytics and machine learning models.",
                        },
                        {
                          label: 'AI Chatbots',
                          text: "Hi ASMA team, I'd like to start an AI consultation to deploy an enterprise-grade conversational AI assistant.",
                        },
                      ].map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => setIntentMessage(preset.text)}
                          className="rounded-md border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#040D21]/70 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:text-slate-300 hover:border-[#00D4FF] hover:text-[#0284C7] dark:hover:text-[#00D4FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="widget-name"
                      className="block text-[11px] font-medium text-slate-700 dark:text-slate-300 mb-1"
                    >
                      Your Name *
                    </label>
                    <input
                      id="widget-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#040D21]/85 px-3 py-2 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#00D4FF] focus:outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label
                        htmlFor="widget-email"
                        className="block text-[11px] font-medium text-slate-700 dark:text-slate-300 mb-1"
                      >
                        Work Email *
                      </label>
                      <input
                        id="widget-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-lg border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#040D21]/85 px-3 py-2 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#00D4FF] focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="widget-phone"
                        className="block text-[11px] font-medium text-slate-700 dark:text-slate-300 mb-1"
                      >
                        Phone (Optional)
                      </label>
                      <input
                        id="widget-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 81050 13336"
                        className="w-full rounded-lg border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#040D21]/85 px-3 py-2 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#00D4FF] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="widget-intent"
                      className="block text-[11px] font-medium text-slate-700 dark:text-slate-300 mb-1"
                    >
                      Consultation Intent
                    </label>
                    <textarea
                      id="widget-intent"
                      rows={3}
                      value={intentMessage}
                      onChange={(e) => setIntentMessage(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#040D21]/85 px-3 py-2 text-xs text-slate-900 dark:text-white focus:border-[#00D4FF] focus:outline-none"
                    />
                  </div>

                  <div className="pt-1 flex items-center justify-between gap-2">
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 dark:text-slate-400 hover:text-[#0284C7] dark:hover:text-[#00D4FF] transition-colors whitespace-nowrap"
                    >
                      <PhoneCall className="h-3 w-3 text-[#0284C7] dark:text-[#00D4FF]" />
                      <span>{COMPANY_INFO.phone}</span>
                    </a>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#071A3D] dark:bg-[#00D4FF] px-4 py-2 text-xs font-semibold text-white dark:text-[#040D21] hover:bg-[#0B2559] dark:hover:bg-[#00FFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Start AI Consultation</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Glassmorphic Floating Trigger Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close AI consultation chat' : 'Open AI consultation chat'}
        className="group inline-flex items-center gap-2.5 rounded-full border border-slate-200/90 dark:border-[#00D4FF]/50 bg-white/90 dark:bg-[#071A3D]/85 backdrop-blur-md px-4 py-3 text-xs font-semibold text-slate-900 dark:text-white shadow-lg shadow-[#040D21]/20 dark:shadow-[#00D4FF]/15 hover:border-[#0284C7] dark:hover:border-[#00FFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#071A3D] dark:bg-[#00D4FF] text-white dark:text-[#040D21]">
          {isOpen ? <X className="h-4 w-4" /> : <MessageSquareCode className="h-4 w-4" />}
        </span>
        <span className="pr-1">AI Consultation</span>
      </motion.button>
    </div>
  );
};
