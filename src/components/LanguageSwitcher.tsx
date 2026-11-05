import React, { useEffect, useRef, useState } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { LANGUAGE_OPTIONS, LanguageCode } from '../data/translations';

interface LanguageSwitcherProps {
  currentLang: LanguageCode;
  onChangeLang: (lang: LanguageCode) => void;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  currentLang,
  onChangeLang,
}) => {
  const [open, setOpen] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === currentLang) || LANGUAGE_OPTIONS[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select Language"
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700/90 bg-slate-50/90 dark:bg-[#071A3D]/85 px-2.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-[#0284C7] dark:hover:border-[#00D4FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Globe className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#00D4FF]" />
        <span>{activeOption.nativeName}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Available languages"
          className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-200 dark:border-[#00D4FF]/35 bg-white/95 dark:bg-[#071A3D]/95 backdrop-blur-xl p-1.5 shadow-xl z-50"
        >
          {LANGUAGE_OPTIONS.map((option) => {
            const isSelected = option.code === currentLang;
            return (
              <button
                key={option.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChangeLang(option.code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#0284C7]/10 dark:bg-[#00D4FF]/15 text-[#0284C7] dark:text-[#00D4FF] font-semibold'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#040D21]/60'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-slate-400 dark:text-slate-400 w-5">
                    {option.shortLabel}
                  </span>
                  <span>{option.nativeName}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-slate-400">{option.englishName}</span>
                  {isSelected && <Check className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#00D4FF]" />}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
