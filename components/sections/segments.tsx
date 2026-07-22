'use client';

import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/shared/section-title';
import { segments } from '@/data/segments';
import {
  Building2,
  Building,
  Stethoscope,
  Wrench,
  Store,
  Factory,
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Building2,
  Building,
  Stethoscope,
  Wrench,
  Store,
  Factory,
};

export function Segments() {
  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-[0.02]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Segmentos"
          title="Atendemos diversos segmentos"
          description="Soluções especializadas para cada tipo de negócio, com profissionais que entendem as particularidades do seu setor."
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {segments.map((segment, index) => {
            const Icon = iconMap[segment.icon] || Building2;
            return (
              <motion.div
                key={segment.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="h-full p-8 rounded-2xl bg-accent/30 border border-border/50 hover:border-primary/20 hover:shadow-premium-lg transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                    {Icon && <Icon className="w-7 h-7 text-primary" />}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{segment.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {segment.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
