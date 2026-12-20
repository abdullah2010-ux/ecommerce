import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface IntroAnimationProps {
  onComplete?: () => void;
}

export const IntroAnimation: React.FC<IntroAnimationProps> = ({ onComplete }) => {
  // 'zoom' | 'slogan' | 'shrink' | 'complete'
  const [phase, setPhase] = useState<'zoom' | 'slogan' | 'shrink' | 'complete'>('zoom');

  useEffect(() => {
    // Phase 1: Majestic DHR Zoom Out into center (0ms -> 1400ms)
    const sloganTimer = setTimeout(() => {
      setPhase('slogan');
    }, 1400);

    // Phase 2: Slogan reveals left-to-right (1400ms -> 3800ms)
    const shrinkTimer = setTimeout(() => {
      setPhase('shrink');
    }, 3800);

    // Phase 3: Shrink & translate directly onto the top Navbar DHR logo, revealing website (3800ms -> 5200ms)
    const completeTimer = setTimeout(() => {
      setPhase('complete');
      if (onComplete) onComplete();
    }, 5200);

    return () => {
      clearTimeout(sloganTimer);
      clearTimeout(shrinkTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setPhase('complete');
    if (onComplete) onComplete();
  };

  if (phase === 'complete') return null;

  return (
    <AnimatePresence>
      <motion.div
        key="intro-backdrop"
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === 'shrink' ? 0 : 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-[100] bg-black text-white flex flex-col items-center justify-center overflow-hidden select-none pointer-events-auto"
      >
        {/* Subtle background ambient spotlight glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-900/80 via-black to-black pointer-events-none" />

        {/* Skip button in top corner */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === 'slogan' || phase === 'shrink' ? 0.6 : 0 }}
          whileHover={{ opacity: 1 }}
          onClick={handleSkip}
          className="absolute top-6 right-6 text-[10px] tracking-[0.25em] uppercase text-neutral-400 hover:text-white transition-opacity py-1 px-3 border border-neutral-800 rounded-full z-20 cursor-pointer"
        >
          Skip Intro
        </motion.button>

        <div className="relative z-10 flex flex-col items-center justify-center px-4">
          {/* Main DHR White Logo */}
          <motion.div
            initial={{ scale: 4.5, opacity: 0, filter: 'blur(16px)' }}
            animate={
              phase === 'zoom'
                ? { scale: 1, opacity: 1, filter: 'blur(0px)', y: 0 }
                : phase === 'slogan'
                ? { scale: 1, opacity: 1, filter: 'blur(0px)', y: -16 }
                : { scale: 0.28, opacity: 0, filter: 'blur(0px)', y: 'calc(-50vh + 40px)' }
            }
            transition={{
              duration: phase === 'zoom' ? 1.5 : phase === 'shrink' ? 1.4 : 1.0,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="font-serif-display text-7xl sm:text-9xl tracking-tighter text-white font-bold uppercase drop-shadow-2xl text-center origin-center"
          >
            DHR
          </motion.div>

          {/* Slogan beneath DHR - Left to Right reveal */}
          <div className="mt-4 flex flex-col items-center gap-3 overflow-hidden">
            <motion.div
              initial={{ clipPath: 'inset(0% 100% 0% 0%)', opacity: 0 }}
              animate={
                phase === 'slogan' || phase === 'shrink'
                  ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: phase === 'shrink' ? 0 : 1 }
                  : { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0 }
              }
              transition={{
                duration: phase === 'shrink' ? 0.8 : 1.5,
                ease: [0.22, 1, 0.36, 1],
                delay: phase === 'slogan' ? 0.2 : 0,
              }}
              className="text-xs sm:text-sm font-light tracking-[0.45em] sm:tracking-[0.6em] text-neutral-300 uppercase whitespace-nowrap px-2"
            >
              LUXURY PRET — WEAR CONFIDENCE
            </motion.div>

            {/* Accent divider line sweeping left-to-right */}
            <motion.div
              initial={{ scaleX: 0, transformOrigin: 'left' }}
              animate={
                phase === 'slogan'
                  ? { scaleX: 1 }
                  : { scaleX: 0 }
              }
              transition={{
                duration: 1.3,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-full h-[1px] bg-gradient-to-r from-neutral-500 via-neutral-300 to-transparent"
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
