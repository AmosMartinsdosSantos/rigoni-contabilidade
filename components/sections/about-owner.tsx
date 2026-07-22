'use client';

import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const highlights = [
  'Atendimento personalizado para cada cliente',
  'Contabilidade estratégica focada em resultados',
  'Especialistas em empresas e condomínios',
  'Equipe especializada e em constante atualização',
];

export function AboutOwner() {
  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid opacity-[0.02]" />
      <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-accent/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block text-sm font-semibold tracking-widest uppercase text-primary mb-4">
            Sobre a Rigoni Contabilidade
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-foreground">
            Conheça quem está por trás
            <br />
            <span className="text-primary">da sua contabilidade</span>
          </h2>
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left - Photos */}
          <motion.div
            className="lg:col-span-5 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            {/* Owner Photo */}
            <motion.div
              className="relative"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-premium-lg">
                <img
                  src="/images/patriki.png"
                  alt="Patriki - Rigoni Contabilidade"
                  className="w-full h-auto object-cover"
                  style={{
                    maxHeight: '600px',
                    objectPosition: 'center top',
                  }}
                />
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl border-2 border-primary/10 -z-10" />
            </motion.div>

            {/* Team Photo */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-premium-lg group">
                <img
                  src="/images/foto1.png"
                  alt="Equipe Rigoni Contabilidade"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{
                    maxHeight: '400px',
                    objectPosition: 'center center',
                  }}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-semibold tracking-wide">
                    NOSSA EQUIPE
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 w-full h-full rounded-2xl border-2 border-primary/10 -z-10" />
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
          >
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-primary/60 mb-4">
              Fundador &amp; CEO
            </span>

            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              Mais de 20 anos ajudando empresas a crescerem com soluções contábeis inteligentes, atendimento próximo e tecnologia.
            </h3>

            <p className="text-muted-foreground leading-relaxed mb-8">
              Fundada em 2002, a Rigoni Contabilidade construiu uma sólida reputação 
              baseada em confiança, profissionalismo e resultados. Nosso compromisso é 
              oferecer um serviço contábil que vai além dos números — entendemos o seu 
              negócio para propor soluções que realmente fazem a diferença.
            </p>

            {/* Highlights */}
            <motion.div
              className="space-y-4 mb-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground/80">{item}</span>
                </div>
              ))}
            </motion.div>


          </motion.div>
        </div>
      </div>
    </section>
  );
}
