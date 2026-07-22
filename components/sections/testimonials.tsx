'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote, Pause, Play } from 'lucide-react';
import { SectionTitle } from '@/components/shared/section-title';
import { testimonials } from '@/data/testimonials';

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => setCurrent((prev) => (prev + 1) % testimonials.length), []);
  const prev = useCallback(() => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length), []);

  // Auto-play
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [isPaused, next]);

  return (
    <section className="py-24 lg:py-32 bg-accent/30 dark:bg-gray-800/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid opacity-[0.02]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Depoimentos"
          title="O que nossos clientes dizem"
          description="A satisfação dos nossos clientes é o nosso maior patrimônio. Confira alguns depoimentos."
        />

        <div className="mt-16 max-w-4xl mx-auto">
          {/* Carrossel */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50, rotateY: -5 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: -50, rotateY: 5 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="bg-card dark:bg-gray-800 rounded-3xl p-10 md:p-14 border border-border/50 shadow-premium-lg"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                <Quote className="w-10 h-10 text-foreground/20 mb-6" />
                
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Star
                        className={`w-5 h-5 ${
                          i < testimonials[current].rating
                            ? 'text-yellow-500 fill-yellow-500'
                            : 'text-muted'
                        }`}
                      />
                    </motion.div>
                  ))}
                </div>

                <motion.p
                  key={`text-${current}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-lg md:text-xl leading-relaxed text-foreground/90 dark:text-gray-200 mb-8"
                >
                  &ldquo;{testimonials[current].content}&rdquo;
                </motion.p>

                <div className="flex items-center gap-4 pt-6 border-t border-border/50">
                  {/* Avatar - preto e branco */}
                  <motion.div
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 dark:from-gray-400 dark:to-gray-600 flex items-center justify-center text-white font-bold text-lg"
                    whileHover={{ scale: 1.1, rotate: 10 }}
                  >
                    {testimonials[current].name.charAt(0)}
                  </motion.div>
                  <div>
                    <p className="font-semibold text-foreground dark:text-gray-100">
                      {testimonials[current].name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonials[current].role} - {testimonials[current].company}
                    </p>
                  </div>

                  {/* Timer indicator */}
                  <div className="ml-auto hidden sm:flex items-center gap-2">
                    <button
                      onClick={() => setIsPaused(!isPaused)}
                      className="w-8 h-8 rounded-lg bg-accent dark:bg-gray-700 flex items-center justify-center hover:bg-foreground/10 transition-colors"
                      title={isPaused ? 'Continuar' : 'Pausar'}
                    >
                      {isPaused ? (
                        <Play className="w-3.5 h-3.5 text-muted-foreground" />
                      ) : (
                        <Pause className="w-3.5 h-3.5 text-muted-foreground" />
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controles */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <motion.button
                onClick={prev}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-12 h-12 rounded-xl bg-card dark:bg-gray-800 border border-border/50 flex items-center justify-center hover:bg-accent dark:hover:bg-gray-700 transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-foreground" />
              </motion.button>
              
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrent(index)}
                    className={`relative h-2 rounded-full transition-all duration-500 ${
                      index === current ? 'w-8 bg-foreground' : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
                    }`}
                  >
                    {index === current && (
                      <motion.div
                        className="absolute inset-0 bg-foreground rounded-full"
                        initial={{ width: '0%' }}
                        animate={{ width: isPaused ? '100%' : '100%' }}
                        style={{ animation: isPaused ? 'none' : undefined }}
                      />
                    )}
                  </button>
                ))}
              </div>

              <motion.button
                onClick={next}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-12 h-12 rounded-xl bg-card dark:bg-gray-800 border border-border/50 flex items-center justify-center hover:bg-accent dark:hover:bg-gray-700 transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-foreground" />
              </motion.button>
            </div>

            {/* Counter */}
            <p className="text-center text-sm text-muted-foreground mt-4">
              {String(current + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
