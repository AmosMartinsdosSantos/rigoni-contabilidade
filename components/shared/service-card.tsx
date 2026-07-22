'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { TiltCard } from '@/components/shared/tilt-card';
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
  CheckCircle,
  ClipboardList,
  ArrowRight,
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
  CheckCircle,
  ClipboardList,
};

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  slug: string;
  index: number;
}

export function ServiceCard({ title, description, icon, slug, index }: ServiceCardProps) {
  const Icon = iconMap[icon] || BarChart3;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <TiltCard maxTilt={6} scale={1.02} glare>
        <Link href={`/servicos/${slug}`} className="block h-full group">
          <div className="relative h-full p-8 rounded-2xl border border-border/50 bg-card dark:bg-gray-800/50 hover:bg-accent/50 dark:hover:bg-gray-800 transition-all duration-300 hover:shadow-premium-lg">
            {/* Hover gradient overlay */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                {Icon && <Icon className="w-7 h-7 text-primary" />}
              </div>

              <h3 className="text-xl font-semibold mb-3 text-foreground dark:text-gray-100 group-hover:text-primary transition-colors">
                {title}
              </h3>

              <p className="text-muted-foreground dark:text-gray-400 leading-relaxed mb-6">
                {description}
              </p>

              <div className="flex items-center gap-1 text-primary font-medium group/link">
                <span>Saiba mais</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
              </div>
            </div>
          </div>
        </Link>
      </TiltCard>
    </motion.div>
  );
}
