import { Hero } from '@/components/sections/hero';
import { AboutOwner } from '@/components/sections/about-owner';
import { About } from '@/components/sections/about';
import { Services } from '@/components/sections/services';
import { Differentials } from '@/components/sections/differentials';
import { Segments } from '@/components/sections/segments';
import { Numbers } from '@/components/sections/numbers';
import { Testimonials } from '@/components/sections/testimonials';
import { BlogPreview } from '@/components/sections/blog-preview';
import { FAQPreview } from '@/components/sections/faq-preview';
import { InstagramFeed } from '@/components/sections/instagram-feed';
import { Contact } from '@/components/sections/contact';

export default function Home() {
  return (
    <>
      <Hero />
      <AboutOwner />
      <About />
      <Services />
      <Differentials />
      <Segments />
      <Numbers />
      <Testimonials />
      <BlogPreview />
      <FAQPreview />
      <InstagramFeed />
      <Contact />
    </>
  );
}
