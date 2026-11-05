import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export const BackToTopButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;

      // Determine threshold based on Hero / Banner section height or 480px fallback
      const heroEl = document.getElementById('page-hero-boundary');
      const threshold = heroEl ? Math.max(heroEl.offsetHeight - 120, 320) : 480;

      setIsVisible(currentScrollY > threshold);

      if (docHeight > 0) {
        const pct = Math.min(Math.max(currentScrollY / docHeight, 0), 1);
        setScrollProgress(pct);
      } else {
        setScrollProgress(0);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // SVG progress circle geometry
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - scrollProgress * circumference;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Back to top of page"
          title="Back to top"
          className="group fixed bottom-20 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200/90 dark:border-[#00D4FF]/40 bg-white/85 dark:bg-[#071A3D]/85 backdrop-blur-xl text-slate-800 dark:text-[#00D4FF] shadow-lg shadow-slate-950/20 dark:shadow-[#00D4FF]/15 hover:border-[#0284C7] dark:hover:border-[#00FFFF] hover:text-[#0284C7] dark:hover:text-[#00FFFF] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D4FF]"
        >
          {/* Circular Scroll Progress Ring */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
            viewBox="0 0 48 48"
            aria-hidden="true"
          >
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="opacity-15"
            />
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="text-[#0284C7] dark:text-[#00FFFF] transition-all duration-150"
            />
          </svg>

          <ArrowUp className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
