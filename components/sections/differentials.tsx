'use client';

import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/shared/section-title';
import { differentials } from '@/data/differentials';
import {
  Award,
  HeartHandshake,
  GraduationCap,
  Cpu,
  Shield,
  Lightbulb,
  Rocket,
  Target,
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Award,
  HeartHandshake,
  GraduationCap,
  Cpu,
  Shield,
  Lightbulb,
  Rocket,
  Target,
};

export function Differentials() {
  return (
    <section className="py-24 lg:py-32 bg-accent/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Diferenciais"
          title="Por que escolher a Rigoni Contabilidade?"
          description="Somos mais que um escritório de contabilidade. Somos parceiros estratégicos do seu negócio."
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {differentials.map((item, index) => {
            const Icon = iconMap[item.icon] || Award;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="h-full p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/20 hover:shadow-premium-lg transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                    {Icon && <Icon className="w-6 h-6 text-primary" />}
                  </div>
                  <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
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
