'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { SectionTitle } from '@/components/shared/section-title';
import { blogPosts } from '@/data/blog';
import { ArrowRight, Calendar, Clock, Tag } from 'lucide-react';

export function BlogPreview() {
  const posts = blogPosts.slice(0, 3);

  return (
    <section className="py-24 lg:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-[0.02]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Blog"
          title="Últimas do blog"
          description="Fique por dentro das novidades do mundo contábil, tributário e empresarial."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <Link href={`/blog/${post.slug}`}>
                <div className="rounded-2xl bg-card border border-border/50 overflow-hidden hover:shadow-premium-lg hover:-translate-y-1 transition-all duration-300">
                  {/* Image placeholder - B&W */}
                  <div className="h-48 bg-gradient-to-br from-foreground/10 to-foreground/5 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-xl bg-foreground/10 flex items-center justify-center">
                      <Tag className="w-8 h-8 text-foreground/40" />
                    </div>
                  </div>

                  <div className="p-6">
                    <span className="inline-block px-3 py-1 text-xs font-medium bg-foreground/10 text-foreground rounded-full mb-4">
                      {post.category}
                    </span>

                    <h3 className="text-lg font-semibold mb-3 group-hover:text-foreground transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(post.publishedAt).toLocaleDateString('pt-BR')}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Link href="/blog">
            <Button size="lg" variant="outline" className="rounded-xl gap-2">
              Ver todos os artigos
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
