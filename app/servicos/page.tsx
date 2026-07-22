'use client';

import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/shared/section-title';
import { ServiceCard } from '@/components/shared/service-card';
import { services } from '@/data/services';

export default function Servicos() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#2a2a2a]" />
        <div className="absolute inset-0 bg-grid opacity-[0.08]" />
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-white/10 rounded-full blur-[128px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-sm font-semibold tracking-widest uppercase text-foreground dark:text-white mb-4">
              Serviços
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Soluções contábeis
              <br />
              <span className="text-gradient">completas para sua empresa</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-white/60 leading-relaxed">
              Oferecemos um portfólio completo de serviços contábeis, tributários, trabalhistas e
              de consultoria para atender todas as necessidades do seu negócio.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.description}
                icon={service.icon}
                slug={service.slug}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
