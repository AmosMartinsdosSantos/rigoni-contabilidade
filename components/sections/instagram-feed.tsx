'use client';

import { motion } from 'framer-motion';
import { COMPANY } from '@/lib/constants';
import { ArrowUpRight, Heart, MessageCircle, TrendingUp, Users, FileText, Target, Calendar, GraduationCap } from 'lucide-react';

const mockPosts = [
  {
    icon: TrendingUp,
    label: 'Resultados',
    color: 'from-emerald-400 to-emerald-600',
    likes: '1.2k',
    comments: '45',
  },
  {
    icon: FileText,
    label: 'Dicas Contábeis',
    color: 'from-blue-400 to-blue-600',
    likes: '892',
    comments: '32',
  },
  {
    icon: Users,
    label: 'Equipe',
    color: 'from-violet-400 to-violet-600',
    likes: '2.1k',
    comments: '78',
  },
  {
    icon: Target,
    label: 'Planejamento',
    color: 'from-rose-400 to-rose-600',
    likes: '654',
    comments: '21',
  },
  {
    icon: Calendar,
    label: 'Obrigações',
    color: 'from-amber-400 to-amber-600',
    likes: '1.5k',
    comments: '56',
  },
  {
    icon: GraduationCap,
    label: 'Conhecimento',
    color: 'from-cyan-400 to-cyan-600',
    likes: '3.4k',
    comments: '112',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

export function InstagramFeed() {
  return (
    <section className="py-24 lg:py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full opacity-[0.04] bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#FCAF45] blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full opacity-[0.03] bg-gradient-to-tr from-[#FCAF45] via-[#F77737] to-[#833AB4] blur-[120px]" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid opacity-[0.04]" />

      {/* Decorative floating elements */}
      <motion.div
        className="absolute top-20 left-[8%] w-3 h-3 rounded-full opacity-20"
        style={{ background: 'linear-gradient(135deg, #833AB4, #FD1D1D)' }}
        animate={{ y: [-10, 10, -10], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-32 right-[12%] w-4 h-4 rounded-full opacity-20"
        style={{ background: 'linear-gradient(135deg, #F77737, #FCAF45)' }}
        animate={{ y: [8, -8, 8], opacity: [0.1, 0.25, 0.1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      {/* Camera icon watermark */}
      <motion.div
        className="absolute top-1/2 -translate-y-1/2 right-[-5%] opacity-[0.02] pointer-events-none select-none"
        animate={{ rotate: [0, 5, 0, -5, 0], scale: [1, 1.02, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 24 24" className="w-64 h-64 text-white" fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-3 mb-6">
            {/* Instagram Camera Icon */}
            <motion.svg
              viewBox="0 0 24 24"
              className="w-6 h-6"
              fill="none"
              animate={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              <defs>
                <linearGradient id="ig-icon" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#833AB4" />
                  <stop offset="50%" stopColor="#FD1D1D" />
                  <stop offset="100%" stopColor="#FCAF45" />
                </linearGradient>
              </defs>
              <rect x="2" y="2" width="20" height="20" rx="5" stroke="url(#ig-icon)" strokeWidth="1.5" fill="none" />
              <circle cx="12" cy="12" r="5" stroke="url(#ig-icon)" strokeWidth="1.5" fill="none" />
              <circle cx="17.5" cy="6.5" r="1.5" fill="url(#ig-icon)" />
            </motion.svg>
            <span className="text-sm font-semibold tracking-[0.2em] uppercase bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCAF45] bg-clip-text text-transparent">
              Instagram
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Acompanhe nosso{' '}
            <span className="bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCAF45] bg-clip-text text-transparent">
              dia a dia
            </span>
          </h2>

          <p className="text-lg text-white/50 max-w-2xl mx-auto leading-relaxed">
            Dicas contábeis, bastidores do escritório, novidades e muito mais.
            Siga a Rigoni no Instagram e fique por dentro de tudo!
          </p>
        </motion.div>

        {/* Posts Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {mockPosts.map((post, index) => {
            const Icon = post.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative rounded-2xl overflow-hidden aspect-square cursor-pointer"
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${post.color} opacity-80 group-hover:opacity-100 transition-opacity duration-300`}>
                  {/* Pattern overlay */}
                  <div className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.2) 1px, transparent 1px)`,
                      backgroundSize: '20px 20px',
                    }}
                  />
                </div>

                {/* Content */}
                <div className="relative h-full flex flex-col items-center justify-center p-5">
                  <div className="mb-3">
                    <Icon className="w-8 h-8 text-white/90" strokeWidth={1.5} />
                  </div>
                  <span className="text-xs font-medium text-white/80 text-center leading-tight">
                    {post.label}
                  </span>

                  {/* Hover overlay with engagement stats */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-5">
                    <div className="flex items-center gap-1.5 text-white">
                      <Heart className="w-4 h-4" fill="white" />
                      <span className="text-xs font-semibold">{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-white">
                      <MessageCircle className="w-4 h-4" fill="white" />
                      <span className="text-xs font-semibold">{post.comments}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <motion.a
            href={COMPANY.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-white font-semibold text-sm tracking-wide relative overflow-hidden group"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] via-[#F77737] to-[#FCAF45] group-hover:scale-105 transition-transform duration-300" />

            {/* Shine effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
              style={{
                background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.6) 50%, transparent 60%)',
                transform: 'translateX(-100%)',
              }}
            />

            <span className="relative flex items-center gap-3">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              Siga @rigoni.contabilidade
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </motion.a>

          <p className="mt-4 text-sm text-white/30 tracking-wide">
            Conteúdo exclusivo para quem quer estar à frente nos negócios
          </p>
        </motion.div>
      </div>
    </section>
  );
}
