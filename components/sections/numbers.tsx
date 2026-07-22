'use client';

import { SectionTitle } from '@/components/shared/section-title';
import { AnimatedCounter } from '@/components/shared/animated-counter';

export function Numbers() {
  return (
    <section className="py-24 lg:py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid opacity-[0.05]" />
      
      {/* Gradient Orbs - tons de cinza */}
      <div className="absolute top-0 -left-32 w-96 h-96 bg-white/10 rounded-full blur-[128px]" />
      <div className="absolute bottom-0 -right-32 w-96 h-96 bg-white/10 rounded-full blur-[128px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Números"
          title="Nossa trajetória em números"
          description="Resultados que comprovam nossa dedicação e compromisso com a excelência."
          light
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <AnimatedCounter end={20} suffix="+" label="Anos de experiência" duration={2} />
          <AnimatedCounter end={500} suffix="+" label="Empresas atendidas" duration={2.5} />
          <AnimatedCounter end={300} suffix="+" label="Clientes ativos" duration={2.5} />
          <AnimatedCounter end={5000} suffix="+" label="Declarações realizadas" duration={3} />
        </div>
      </div>
    </section>
  );
}
