'use client';

import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/shared/section-title';
import { CheckCircle } from 'lucide-react';

const highlights = [
  'Fundada em 2002 com mais de 20 anos de experiência',
  'Equipe especializada e em constante atualização',
  'Atendimento personalizado para cada cliente',
  'Foco em soluções estratégicas e resultados',
  'Tecnologia de ponta para gestão contábil',
];

export function About() {
  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text */}
          <div>
            <SectionTitle
              subtitle="Sobre Nós"
              title="Mais de 20 anos cuidando do sucesso dos nossos clientes"
              description="A Rigoni Contabilidade nasceu em 2002, em Cascavel - PR, com a missão de oferecer serviços contábeis que vão além da burocracia. Acreditamos que uma contabilidade bem feita é a base para o crescimento sustentável de qualquer negócio."
              align="left"
            />

            <motion.div
              className="mt-10 space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              className="mt-10 p-6 rounded-2xl bg-accent/50 border border-border/50"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <p className="text-base leading-relaxed text-muted-foreground italic">
                &ldquo;Nossa paixão é ver nossos clientes prosperarem. Cada empresa que atendemos 
                é uma parceria que levamos a sério, com dedicação, transparência e compromisso 
                com resultados.&rdquo;
              </p>
              <div className="mt-4 pt-4 border-t border-border/50">
                <p className="font-semibold text-foreground">Patriki Rigoni</p>
                <p className="text-sm text-muted-foreground">Fundador</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Stats Cards */}
          <div className="grid grid-cols-2 gap-4">
            <motion.div
              className="p-8 rounded-2xl bg-accent/50 border border-border/50"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="text-4xl font-bold text-primary mb-2">2002</div>
              <p className="text-sm text-muted-foreground">Ano de fundação</p>
            </motion.div>

            <motion.div
              className="p-8 rounded-2xl bg-accent/50 border border-border/50"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="text-4xl font-bold text-primary mb-2">+20</div>
              <p className="text-sm text-muted-foreground">Anos de experiência</p>
            </motion.div>

            <motion.div
              className="p-8 rounded-2xl bg-accent/50 border border-border/50"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="text-4xl font-bold text-primary mb-2">+500</div>
              <p className="text-sm text-muted-foreground">Empresas atendidas</p>
            </motion.div>

            <motion.div
              className="p-8 rounded-2xl bg-accent/50 border border-border/50"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div className="text-4xl font-bold text-primary mb-2">+300</div>
              <p className="text-sm text-muted-foreground">Clientes ativos</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
