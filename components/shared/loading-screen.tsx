'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  minimumDuration?: number;
}

export function LoadingScreen({ minimumDuration = 2200 }: LoadingScreenProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [showText, setShowText] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [showTagline, setShowTagline] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const dismissedRef = useRef(false);

  useEffect(() => {
    // Staggered entrance animations
    const t1 = setTimeout(() => setShowText(true), 400);
    const t2 = setTimeout(() => setShowSubtitle(true), 800);
    const t3 = setTimeout(() => setShowTagline(true), 1100);

    // Progress bar animation (optimized with ref to avoid re-renders)
    const startTime = Date.now();
    const duration = minimumDuration - 200;
    const tick = () => {
      if (dismissedRef.current) return;
      const elapsed = Date.now() - startTime;
      const p = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - p, 3);
      if (progressRef.current) {
        progressRef.current.style.width = `${eased * 100}%`;
      }
      if (p < 1) requestAnimationFrame(tick);
    };
    const raf = requestAnimationFrame(tick);

    // Auto-dismiss after minimum duration
    const dismissTimer = setTimeout(() => {
      dismissedRef.current = true;
      setIsVisible(false);
    }, minimumDuration);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      cancelAnimationFrame(raf);
      clearTimeout(dismissTimer);
    };
  }, [minimumDuration]);

  const handleDismiss = () => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="loading-screen"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden cursor-pointer"
          onClick={handleDismiss}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
        >
          {/* Background */}
          <div className="absolute inset-0 bg-[#0a0a0a]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.015] to-transparent" />

          {/* Grain texture overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'repeat',
              backgroundSize: '256px 256px',
            }}
          />

          {/* Ambient light orbs */}
          <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-primary/5 rounded-full blur-[120px] animate-pulse-soft" />
          <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-white/[0.03] rounded-full blur-[100px] animate-pulse-soft" style={{ animationDelay: '1.5s' }} />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center pointer-events-none">
            {/* Logo */}
            <motion.div
              className="mb-8"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                duration: 0.8,
                ease: [0.34, 1.56, 0.64, 1],
              }}
            >
              <img
                src="/images/logo.png"
                alt="Rigoni Contabilidade"
                style={{
                  height: '96px',
                  width: 'auto',
                  objectFit: 'contain',
                }}
              />
            </motion.div>

            {/* RIGONI text */}
            <div className="h-14 overflow-hidden mb-1">
              <motion.h1
                className="text-4xl md:text-5xl font-bold tracking-tight text-white"
                initial={{ y: 80, opacity: 0 }}
                animate={showText ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
              >
                Rigoni
              </motion.h1>
            </div>

            {/* Decorative line */}
            <motion.div
              className="h-[2px] w-0 bg-white/20 rounded-full mb-1"
              initial={{ width: 0 }}
              animate={showSubtitle ? { width: 120 } : {}}
              transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
            />

            {/* CONTABILIDADE */}
            <div className="h-8 overflow-hidden">
              <motion.p
                className="text-sm font-semibold tracking-[0.25em] text-white/60"
                initial={{ y: 30, opacity: 0 }}
                animate={showSubtitle ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
              >
                CONTABILIDADE
              </motion.p>
            </div>

            {/* Tagline */}
            <motion.p
              className="mt-6 text-xs tracking-[0.2em] text-white/30"
              initial={{ opacity: 0, y: 10 }}
              animate={showTagline ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              ESTRATÉGIA & CONFIANÇA
            </motion.p>

            {/* Loading bar */}
            <motion.div
              className="mt-12 w-40 h-[2px] bg-white/10 rounded-full overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              <div
                ref={progressRef}
                className="h-full bg-white/60 rounded-full"
                style={{ width: '0%' }}
              />
            </motion.div>
          </div>

          {/* Bottom hint */}
          <motion.p
            className="absolute bottom-8 text-[10px] tracking-widest text-white/15"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.6 }}
          >
            Toque para continuar
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
