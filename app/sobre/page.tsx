'use client';

import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/shared/section-title';
import { teamMembers, timelineEvents } from '@/data/team';
import { COMPANY } from '@/lib/constants';
import { Target, Eye, Heart, CheckCircle } from 'lucide-react';

const mission = {
  icon: Target,
  title: 'Missão',
  description:
    'Oferecer soluções contábeis estratégicas que impulsionem o crescimento sustentável dos nossos clientes, com excelência, ética e inovação.',
};

const vision = {
  icon: Eye,
  title: 'Visão',
  description:
    'Ser referência em contabilidade estratégica na região de Cascavel - PR, reconhecida pela qualidade dos serviços e pelo compromisso com os resultados dos clientes.',
};

const values = [
  'Ética e Transparência',
  'Compromisso com Resultados',
  'Inovação e Tecnologia',
  'Atendimento Personalizado',
  'Responsabilidade Social',
  'Melhoria Contínua',
];

export default function Sobre() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#2a2a2a]" />
        <div className="absolute inset-0 bg-grid opacity-[0.08]" />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-white/10 rounded-full blur-[128px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-sm font-semibold tracking-widest uppercase text-foreground dark:text-white mb-4">
              Sobre Nós
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Conheça a história da
              <br />
              <span className="text-gradient">Rigoni Contabilidade</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-white/60 leading-relaxed">
              Mais de 20 anos de dedicação, expertise e compromisso com o sucesso dos nossos clientes em Cascavel e região.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <SectionTitle
              subtitle="Nossa História"
              title="Uma trajetória de dedicação e crescimento"
              description="Desde 2002, construímos uma história baseada em confiança, profissionalismo e resultados."
            />

            <motion.div
              className="mt-12 space-y-6 text-muted-foreground leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p>
                A <strong>Rigoni Contabilidade</strong> nasceu em 2002, na cidade de Cascavel - Paraná, 
                idealizada por <strong>Patriki Rigoni</strong>, contador com vasta experiência e visão empreendedora.
              </p>
              <p>
                Desde o início, o objetivo foi claro: oferecer serviços contábeis que fossem além da 
                burocracia, atuando como verdadeiros parceiros estratégicos dos clientes.
              </p>
              <p>
                Ao longo de mais de 20 anos, o escritório cresceu, a equipe se expandiu e o portfólio 
                de serviços se diversificou. Hoje, atendemos empresas de todos os portes, condomínios, 
                profissionais liberais e prestadores de serviços, sempre com o mesmo compromisso com a 
                excelência.
              </p>
              <p>
                Acreditamos que uma contabilidade bem feita é a base para o crescimento sustentável 
                de qualquer negócio. Por isso, investimos constantemente em tecnologia, capacitação 
                da equipe e inovação nos processos.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-24 lg:py-32 bg-accent/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-8 rounded-2xl bg-card border border-border/50 hover:shadow-premium-lg transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-foreground/10 flex items-center justify-center mb-6">
                <mission.icon className="w-7 h-7 text-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-4">{mission.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {mission.description}
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-8 rounded-2xl bg-card border border-border/50 hover:shadow-premium-lg transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-foreground/10 flex items-center justify-center mb-6">
                <vision.icon className="w-7 h-7 text-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-4">{vision.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {vision.description}
              </p>
            </motion.div>

            {/* Values */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-8 rounded-2xl bg-card border border-border/50 hover:shadow-premium-lg transition-all duration-300 md:col-span-2 lg:col-span-1"
            >
              <div className="w-14 h-14 rounded-xl bg-foreground/10 flex items-center justify-center mb-6">
                <Heart className="w-7 h-7 text-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-4">Valores</h3>
              <ul className="space-y-3">
                {values.map((value, index) => (
                  <li key={index} className="flex items-center gap-3 text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-foreground shrink-0" />
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="Linha do Tempo"
            title="Nossa jornada"
            description="Marcos importantes que construíram nossa história."
          />

          <div className="mt-16 relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-border" />

            <div className="space-y-12">
              {timelineEvents.map((event, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative pl-20"
                >
                  {/* Dot */}
                  <div className="absolute left-6 top-1 w-4 h-4 rounded-full bg-foreground border-4 border-foreground/20" />

                  <div className="p-6 rounded-2xl bg-accent/30 border border-border/50 hover:shadow-premium transition-all duration-300">
                    <span className="text-sm font-bold text-foreground">{event.year}</span>
                    <h3 className="text-lg font-semibold mt-1 mb-2">{event.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-24 lg:py-32 bg-accent/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="Equipe"
            title="Conheça nosso time"
            description="Profissionais dedicados e apaixonados pelo que fazem."
          />

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-32 h-32 mx-auto rounded-2xl bg-gradient-to-br from-foreground/20 to-foreground/10 flex items-center justify-center mb-5 group-hover:shadow-premium-lg transition-all duration-300">
                  <span className="text-4xl font-bold text-foreground">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h3 className="text-lg font-semibold">{member.name}</h3>
                <p className="text-sm text-foreground font-medium mt-1">{member.role}</p>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
