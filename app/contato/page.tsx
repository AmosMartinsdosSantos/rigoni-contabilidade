'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { COMPANY } from '@/lib/constants';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export default function Contato() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao enviar mensagem');
      }

      setStatus('success');
      setFormData({ name: '', company: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Erro ao enviar mensagem');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#2a2a2a]" />
        <div className="absolute inset-0 bg-grid opacity-[0.08]" />
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-white/10 rounded-full blur-[128px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-sm font-semibold tracking-widest uppercase text-foreground dark:text-white mb-4">
              Contato
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Entre em contato
              <br />
              <span className="text-gradient">conosco</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-white/60 leading-relaxed">
              Estamos prontos para ajudar sua empresa a crescer. Escolha o canal de sua preferência.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Form */}
            <motion.div
              className="lg:col-span-3"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold mb-2">Envie sua mensagem</h2>
              <p className="text-muted-foreground mb-8">
                Preencha o formulário abaixo e entraremos em contato em breve.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Nome <span className="text-red-500">*</span></label>
                    <Input
                      placeholder="Seu nome completo"
                      className="rounded-xl h-12"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Empresa</label>
                    <Input
                      placeholder="Nome da empresa"
                      className="rounded-xl h-12"
                      value={formData.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">E-mail <span className="text-red-500">*</span></label>
                    <Input
                      type="email"
                      placeholder="seu@email.com"
                      className="rounded-xl h-12"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Telefone</label>
                    <Input
                      type="tel"
                      placeholder="(45) 99999-9999"
                      className="rounded-xl h-12"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Assunto</label>
                  <Input
                    placeholder="Como podemos ajudar?"
                    className="rounded-xl h-12"
                    value={formData.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Mensagem <span className="text-red-500">*</span></label>
                  <Textarea
                    placeholder="Conte-nos mais sobre sua necessidade..."
                    className="rounded-xl min-h-[160px] resize-none"
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    required
                  />
                </div>

                {/* Success Message */}
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-green-50 border border-green-200 text-green-800"
                  >
                    <CheckCircle className="w-5 h-5 shrink-0" />
                    <p className="text-sm font-medium">
                      Mensagem enviada com sucesso! Entraremos em contato em breve.
                    </p>
                  </motion.div>
                )}

                {/* Error Message */}
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <p className="text-sm font-medium">{errorMessage}</p>
                  </motion.div>
                )}

                <Button type="submit" size="lg" className="w-full rounded-xl gap-2 h-12" disabled={status === 'loading'}>
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Enviar Mensagem
                    </>
                  )}
                </Button>
              </form>
            </motion.div>

            {/* Info Sidebar */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-2xl font-bold mb-8">Informações de Contato</h2>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-6 rounded-2xl bg-accent/30 border border-border/50">
                  <div className="w-12 h-12 rounded-xl bg-foreground/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Telefone / WhatsApp</h4>
                    <a href={`tel:${COMPANY.phoneRaw}`} className="text-muted-foreground hover:text-foreground transition-colors">
                      {COMPANY.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 rounded-2xl bg-accent/30 border border-border/50">
                  <div className="w-12 h-12 rounded-xl bg-foreground/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">E-mail</h4>
                    <a href={`mailto:${COMPANY.email}`} className="text-muted-foreground hover:text-foreground transition-colors">
                      {COMPANY.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 rounded-2xl bg-accent/30 border border-border/50">
                  <div className="w-12 h-12 rounded-xl bg-foreground/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Endereço</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {COMPANY.address.street}<br />
                      {COMPANY.address.complement}<br />
                      {COMPANY.address.neighborhood}<br />
                      {COMPANY.address.city} - {COMPANY.address.state}<br />
                      CEP: {COMPANY.address.zip}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 rounded-2xl bg-accent/30 border border-border/50">
                  <div className="w-12 h-12 rounded-xl bg-foreground/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Horário de Atendimento</h4>
                    <p className="text-muted-foreground text-sm">
                      {COMPANY.hours.weekdays}<br />
                      {COMPANY.hours.saturday}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href={`https://wa.me/${COMPANY.whatsappRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="lg" className="w-full rounded-xl gap-2">
                    <MessageCircle className="w-4 h-4" />
                    Falar pelo WhatsApp
                  </Button>
                </a>
              </div>

              {/* Map */}
              <div className="mt-6 rounded-2xl overflow-hidden border border-border/50 h-[250px]">
                <iframe
                  src={COMPANY.googleMapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização Rigoni Contabilidade"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
