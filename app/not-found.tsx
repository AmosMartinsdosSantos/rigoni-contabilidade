'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#2a2a2a]" />
      <div className="absolute inset-0 bg-grid opacity-[0.08]" />

      {/* Content */}
      <div className="relative text-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="text-8xl md:text-9xl font-bold text-gradient mb-6"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            404
          </motion.div>

          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Página não encontrada
          </h1>

          <p className="text-lg text-white/60 max-w-md mx-auto mb-10">
            A página que você está procurando pode ter sido removida, renomeada ou está temporariamente indisponível.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/">
              <Button size="lg" className="rounded-xl gap-2">
                <Home className="w-4 h-4" />
                Página Inicial
              </Button>
            </Link>
            <button onClick={() => window.history.back()}>
              <Button
                size="lg"
                variant="outline"
                className="rounded-xl gap-2 border-white/20 text-white hover:bg-white/10"
              >
                <ArrowLeft className="w-4 h-4" />
                Voltar
              </Button>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
