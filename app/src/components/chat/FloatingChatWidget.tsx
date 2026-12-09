import { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LiveChat from './LiveChat';
import FreemiCharacter from './FreemiCharacter';

function useBackgroundDetector() {
  const [onDark, setOnDark] = useState(false);
  const widgetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const check = () => {
      if (!widgetRef.current) return;
      const rect = widgetRef.current.getBoundingClientRect();
      const cy = rect.top + rect.height / 2;

      const sections = document.querySelectorAll('section, footer, [data-theme]');
      let isDark = false;

      for (const section of sections) {
        const sRect = section.getBoundingClientRect();
        if (cy >= sRect.top && cy <= sRect.bottom) {
          const el = section as HTMLElement;
          const classes = el.className + ' ';

          const hasDarkBg =
            classes.includes('bg-wellness-red') ||
            classes.includes('bg-charcoal') ||
            classes.includes('bg-gradient-to-br from-wellness-red') ||
            el.getAttribute('data-theme') === 'dark';

          if (!hasDarkBg) {
            const bgDivs = el.querySelectorAll(':scope > div');
            for (const bgDiv of bgDivs) {
              const bgClasses = bgDiv.className + ' ';
              if (
                (bgClasses.includes('bg-wellness-red') ||
                 bgClasses.includes('bg-charcoal') ||
                 bgClasses.includes('bg-gradient-to-br from-wellness-red')) &&
                bgClasses.includes('absolute') &&
                bgClasses.includes('inset-0')
              ) {
                isDark = true;
                break;
              }
            }
          } else {
            isDark = true;
          }
          break;
        }
      }
      setOnDark(isDark);
    };

    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check, { passive: true });
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  return { onDark, widgetRef };
}

export default function FloatingChatWidget() {
  const [open, setOpen] = useState(false);
  const { onDark, widgetRef } = useBackgroundDetector();

  return (
    <>
      {/* Widget button */}
      <div
        ref={widgetRef}
        className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-[9999]"
        style={{ overflow: 'visible' }}
      >
        <motion.button
          onClick={() => setOpen(!open)}
          whileTap={{ scale: 0.9 }}
          className="flex items-center justify-center"
          style={{ overflow: 'visible' }}
        >
          <AnimatePresence mode="wait">
            {open ? (
              <motion.div
                key="close"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                className="w-14 h-14 rounded-2xl flex items-center justify-center transition-colors duration-500"
                style={{
                  background: onDark
                    ? 'linear-gradient(135deg, #FFFFFF, #F8F5F2)'
                    : 'linear-gradient(135deg, #C1122F, #8A0F24)',
                  boxShadow: onDark
                    ? '0 4px 20px rgba(255,255,255,0.3)'
                    : '0 4px 20px rgba(193,18,47,0.4)',
                }}
              >
                <X size={22} style={{ color: onDark ? '#C1122F' : '#FFFFFF' }} />
              </motion.div>
            ) : (
              <motion.div
                key="character"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                className="relative"
              >
                <motion.div
                  initial={{ opacity: 0, y: 5, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 1.5, duration: 0.4, type: 'spring', stiffness: 200 }}
                  className="absolute -top-12 right-0 whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-semibold shadow-lg pointer-events-none transition-colors duration-500"
                  style={{
                    background: onDark ? '#C1122F' : '#FFFFFF',
                    color: onDark ? '#FFFFFF' : '#C1122F',
                    border: `1px solid ${onDark ? 'rgba(255,255,255,0.2)' : 'rgba(193,18,47,0.12)'}`,
                    boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
                  }}
                >
                  Ask me about Lauren! ✨
                  <div
                    className="absolute -bottom-1 right-5 w-2.5 h-2.5 rotate-45 transition-colors duration-500"
                    style={{
                      background: onDark ? '#C1122F' : '#FFFFFF',
                      borderRight: `1px solid ${onDark ? 'rgba(255,255,255,0.2)' : 'rgba(193,18,47,0.12)'}`,
                      borderBottom: `1px solid ${onDark ? 'rgba(255,255,255,0.2)' : 'rgba(193,18,47,0.12)'}`,
                    }}
                  />
                </motion.div>
                <FreemiCharacter size="sm" color={onDark ? '#FFFFFF' : '#C1122F'} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[9998] flex flex-col md:inset-auto md:bottom-24 md:right-6 md:w-[400px] md:h-[620px] md:rounded-2xl overflow-hidden"
            style={{ background: '#FFFFFF' }}
          >
            <LiveChat onClose={() => setOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
