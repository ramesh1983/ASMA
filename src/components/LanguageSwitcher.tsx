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
        className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700/90 bg-neutral-50/90 dark:bg-[#141414]/85 px-2.5 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:border-[#B45309] dark:hover:border-[#F59E0B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Globe className="h-3.5 w-3.5 text-[#B45309] dark:text-[#F59E0B]" />
        <span>{activeOption.nativeName}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-neutral-400 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Available languages"
          className="absolute right-0 mt-2 w-48 rounded-xl border border-neutral-200 dark:border-[#F59E0B]/35 bg-white/95 dark:bg-[#141414]/95 backdrop-blur-xl p-1.5 shadow-xl z-50"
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
                    ? 'bg-[#B45309]/10 dark:bg-[#F59E0B]/15 text-[#B45309] dark:text-[#F59E0B] font-semibold'
                    : 'text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#0A0A0A]/60'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-neutral-400 dark:text-neutral-400 w-5">
                    {option.shortLabel}
                  </span>
                  <span>{option.nativeName}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-neutral-400">{option.englishName}</span>
                  {isSelected && <Check className="h-3.5 w-3.5 text-[#B45309] dark:text-[#F59E0B]" />}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
