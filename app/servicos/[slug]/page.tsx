'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { getServiceBySlug, services } from '@/data/services';
import { COMPANY } from '@/lib/constants';
import { CheckCircle, ArrowLeft, Phone, ArrowRight } from 'lucide-react';
import {
  BarChart3,
  Building2,
  FileEdit,
  XCircle,
  TrendingDown,
  ShieldCheck,
  Users,
  DollarSign,
  FileText,
  Briefcase,
  Building,
  Lightbulb,
  CheckCircle as CheckCircleIcon,
  ClipboardList,
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  BarChart3,
  Building2,
  FileEdit,
  XCircle,
  TrendingDown,
  ShieldCheck,
  Users,
  DollarSign,
  FileText,
  Briefcase,
  Building,
  Lightbulb,
  CheckCircleIcon,
  ClipboardList,
};

export default function ServicoDetalhe() {
  const params = useParams();
  const slug = params.slug as string;
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Serviço não encontrado</h1>
          <p className="text-muted-foreground mb-8">
            O serviço que você está procurando não existe.
          </p>
          <Link href="/servicos">
            <Button className="rounded-xl">Ver todos os serviços</Button>
          </Link>
        </div>
      </div>
    );
  }

  const Icon = iconMap[service.icon] || BarChart3;
  const otherServices = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628] via-[#0f1f3d] to-[#1a2d5a]" />
        <div className="absolute inset-0 bg-grid opacity-[0.08]" />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/servicos"
              className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar para serviços
            </Link>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center">
                <Icon className="w-8 h-8 text-primary" />
              </div>
              <div>
                <span className="text-sm font-semibold tracking-widest uppercase text-primary">
                  Serviço
                </span>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-1">
                  {service.title}
                </h1>
              </div>
            </div>

            <p className="max-w-3xl text-lg text-white/60 leading-relaxed">
              {service.longDescription}
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link href="/contato">
                <Button size="lg" className="rounded-xl gap-2">
                  Solicitar Orçamento
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <a
                href={`https://wa.me/${COMPANY.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-xl gap-2 border-white/20 text-white hover:bg-white/10"
                >
                  <Phone className="w-4 h-4" />
                  Falar pelo WhatsApp
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6">Benefícios</h2>
              <div className="space-y-4">
                {service.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="p-8 rounded-2xl bg-accent/30 border border-border/50"
            >
              <h3 className="text-xl font-semibold mb-4">Para quem é este serviço?</h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.forWho}
              </p>
              <div className="mt-6 pt-6 border-t border-border/50">
                <Link href="/contato">
                  <Button className="rounded-xl w-full gap-2">
                    Solicitar Orçamento
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Other Services */}
      {otherServices.length > 0 && (
        <section className="py-24 bg-accent/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-16">
              Outros serviços que podem te interessar
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {otherServices.map((s, index) => {
                const OtherIcon = iconMap[s.icon] || BarChart3;
                return (
                  <Link key={s.id} href={`/servicos/${s.slug}`}>
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="p-6 rounded-2xl bg-card border border-border/50 hover:shadow-premium-lg hover:-translate-y-1 transition-all duration-300"
                    >
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                        <OtherIcon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-semibold mb-2">{s.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {s.description}
                      </p>
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
