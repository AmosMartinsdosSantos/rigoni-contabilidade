'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ParticlesBackground } from '@/components/shared/particles-background';
import { COMPANY } from '@/lib/constants';
import { Phone, ArrowRight } from 'lucide-react';

const floatingWords = ['Estratégia', 'Resultados', 'Crescimento', 'Confiança'];

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background - gradiente escuro para claro */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#2a2a2a]" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid opacity-[0.06]" />

      {/* Animated Gradient Orbs - tons de cinza */}
      <motion.div
        className="absolute top-1/4 -left-32 w-96 h-96 bg-white/5 rounded-full blur-[128px]"
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-1/4 -right-32 w-96 h-96 bg-white/5 rounded-full blur-[128px]"
        animate={{
          x: [0, -30, 0],
          y: [0, 20, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[128px]"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Particles */}
      <ParticlesBackground />

      {/* Floating words */}
      {floatingWords.map((word, i) => (
        <motion.span
          key={word}
          className="absolute text-white/[0.03] font-heading font-bold text-6xl md:text-8xl pointer-events-none select-none"
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0.02, 0.04, 0.02],
            x: [0, Math.sin(i) * 20, 0],
            y: [0, Math.cos(i) * 30, 0],
          }}
          transition={{
            duration: 6 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 1.5,
          }}
          style={{
            top: `${15 + i * 18}%`,
            left: `${i % 2 === 0 ? 5 : 65}%`,
            transform: `rotate(${i * 15 - 10}deg)`,
          }}
        >
          {word}
        </motion.span>
      ))}

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <span className="text-white">Contabilidade</span>
            <br />
            <span className="text-gradient">Estratégica</span>
            <br />
            <span className="text-white">para seu negócio</span>
          </motion.h1>

          <motion.p
            className="max-w-2xl mx-auto text-lg md:text-xl text-white/60 leading-relaxed mb-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Soluções contábeis inteligentes para empresas e condomínios. 
            Mais de 20 anos transformando desafios em oportunidades.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Link href="/contato">
                <Button
                  size="lg"
                  className="rounded-xl text-base px-8 py-6 gap-2 shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-black/30 transition-all duration-300"
                >
                  Solicitar Orçamento
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <a
                href={`https://wa.me/${COMPANY.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  variant="default"
                  className="rounded-xl text-base px-8 py-6 gap-2 bg-[#25D366] text-white hover:bg-[#20bd5a] shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-black/30 transition-all duration-300"
                >
                  <Phone className="w-4 h-4" />
                  Falar pelo WhatsApp
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
