'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { SectionTitle } from '@/components/shared/section-title';
import { ServiceCard } from '@/components/shared/service-card';
import { services } from '@/data/services';
import { ArrowRight } from 'lucide-react';

export function Services() {
  const mainServices = services.slice(0, 6);

  return (
    <section className="py-24 lg:py-32 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid opacity-[0.02]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Nossos Serviços"
          title="Soluções contábeis completas para sua empresa"
          description="Oferecemos um portfólio completo de serviços contábeis, tributários, trabalhistas e de consultoria para atender todas as necessidades do seu negócio."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mainServices.map((service, index) => (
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

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Link href="/servicos">
            <Button size="lg" variant="outline" className="rounded-xl gap-2">
              Ver todos os serviços
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
