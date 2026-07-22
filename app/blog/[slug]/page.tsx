'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { getBlogPostBySlug, blogPosts } from '@/data/blog';
import { Calendar, Clock, Tag, ArrowLeft, ArrowRight } from 'lucide-react';

export default function BlogPost() {
  const params = useParams();
  const slug = params.slug as string;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Artigo não encontrado</h1>
          <p className="text-muted-foreground mb-8">
            O artigo que você está procurando não existe.
          </p>
          <Link href="/blog">
            <Button className="rounded-xl">Ver todos os artigos</Button>
          </Link>
        </div>
      </div>
    );
  }

  const otherPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628] via-[#0f1f3d] to-[#1a2d5a]" />
        <div className="absolute inset-0 bg-grid opacity-[0.08]" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar para o blog
            </Link>

            <span className="inline-block px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full mb-4">
              {post.category}
            </span>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-white/60 text-sm">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {new Date(post.publishedAt).toLocaleDateString('pt-BR')}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {post.readTime} de leitura
              </span>
              <span className="flex items-center gap-2">
                <Tag className="w-4 h-4" />
                {post.tags.slice(0, 3).join(', ')}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="prose prose-lg max-w-none"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </section>

      {/* Other Posts */}
      {otherPosts.length > 0 && (
        <section className="py-24 bg-accent/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-16">
              Artigos relacionados
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {otherPosts.map((p, index) => (
                <Link key={p.id} href={`/blog/${p.slug}`}>
                  <motion.article
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group"
                  >
                    <div className="rounded-2xl bg-card border border-border/50 overflow-hidden hover:shadow-premium-lg hover:-translate-y-1 transition-all duration-300">
                      <div className="h-40 bg-gradient-to-br from-primary/10 to-blue-500/10 flex items-center justify-center">
                        <Tag className="w-8 h-8 text-primary/40" />
                      </div>
                      <div className="p-6">
                        <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-3">
                          {p.category}
                        </span>
                        <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                          {p.title}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {p.excerpt}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                </Link>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link href="/blog">
                <Button variant="outline" className="rounded-xl gap-2">
                  Ver todos os artigos
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
