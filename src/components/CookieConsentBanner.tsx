import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, SlidersHorizontal, X } from 'lucide-react';

const STORAGE_KEY = 'asma_cookie_consent_v1';

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  personalization: boolean;
}

export const CookieConsentBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [showPreferences, setShowPreferences] = useState<boolean>(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    essential: true,
    analytics: true,
    personalization: false,
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setIsVisible(true);
      }
    } catch {
      setIsVisible(true);
    }
  }, []);

  const saveDecision = (prefs: CookiePreferences) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          ...prefs,
          timestamp: new Date().toISOString(),
        })
      );
    } catch {
      // Ignore storage errors in restricted environments
    }
    setIsVisible(false);
  };

  const handleAcceptAll = () => {
    saveDecision({ essential: true, analytics: true, personalization: true });
  };

  const handleEssentialOnly = () => {
    saveDecision({ essential: true, analytics: false, personalization: false });
  };

  const handleSaveCustom = () => {
    saveDecision(preferences);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Cookie consent and privacy preferences"
          className="fixed bottom-4 inset-x-4 z-40 mx-auto max-w-4xl"
        >
          <div className="rounded-xl border border-slate-200/90 dark:border-[#00D4FF]/25 bg-white/90 dark:bg-[#071A3D]/90 backdrop-blur-md px-4 py-3 sm:px-5 sm:py-3.5 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
              {/* Left: Discreet Privacy Copy */}
              <div className="flex items-start sm:items-center gap-3 min-w-0">
                <div className="hidden sm:flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#040D21]/80 text-[#0284C7] dark:text-[#00D4FF] shrink-0">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    Privacy &amp; Telemetry Governance:
                  </span>{' '}
                  We use essential cookies to ensure secure site operations and optional analytics to optimize enterprise performance.
                </p>
              </div>

              {/* Right: Single-line Action Controls */}
              <div className="flex items-center justify-end gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowPreferences((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700/80 bg-transparent px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-[#00D4FF]/60 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  aria-expanded={showPreferences}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#00D4FF]" />
                  <span>Preferences</span>
                </button>

                <button
                  type="button"
                  onClick={handleEssentialOnly}
                  className="inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-100/80 dark:bg-[#040D21]/80 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Essential Only
                </button>

                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="inline-flex items-center justify-center rounded-lg bg-[#071A3D] dark:bg-[#00D4FF] px-3.5 py-1.5 text-xs font-semibold text-white dark:text-[#040D21] hover:bg-[#0B2559] dark:hover:bg-[#00FFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Accept All
                </button>
              </div>
            </div>

            {/* Expandable Granular Preferences Drawer */}
            {showPreferences && (
              <div className="mt-3 pt-3 border-t border-slate-200/80 dark:border-slate-800/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-5">
                  <label className="inline-flex items-center gap-2 text-slate-500 dark:text-slate-400 cursor-not-allowed">
                    <input
                      type="checkbox"
                      checked
                      disabled
                      className="h-3.5 w-3.5 rounded accent-[#00D4FF]"
                    />
                    <span>Strictly Necessary (Always Active)</span>
                  </label>

                  <label className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preferences.analytics}
                      onChange={(e) =>
                        setPreferences((prev) => ({ ...prev, analytics: e.target.checked }))
                      }
                      className="h-3.5 w-3.5 rounded accent-[#00D4FF]"
                    />
                    <span>Performance Analytics</span>
                  </label>

                  <label className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preferences.personalization}
                      onChange={(e) =>
                        setPreferences((prev) => ({
                          ...prev,
                          personalization: e.target.checked,
                        }))
                      }
                      className="h-3.5 w-3.5 rounded accent-[#00D4FF]"
                    />
                    <span>Architecture Personalization</span>
                  </label>
                </div>

                <div className="flex items-center justify-end gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleSaveCustom}
                    className="rounded-lg border border-[#0284C7] dark:border-[#00D4FF] px-3 py-1 text-xs font-semibold text-[#0284C7] dark:text-[#00D4FF] hover:bg-[#00D4FF]/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Save Selection
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPreferences(false)}
                    className="inline-flex h-6 w-6 items-center justify-center rounded text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                    aria-label="Close preferences panel"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
