'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, Camera, Briefcase, PlayCircle, MessageCircle } from 'lucide-react';
import { COMPANY, NAVIGATION } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid opacity-[0.03]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="Rigoni Contabilidade"
                style={{
                  height: '56px',
                  width: 'auto',
                  objectFit: 'contain',
                }}
              />
            </Link>
            <p className="text-white/60 leading-relaxed text-sm">
              {COMPANY.slogan}
            </p>
            <div className="flex gap-3">
              <a
                href={COMPANY.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/20 transition-colors group"
                title="Instagram"
              >
                <Camera className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
              </a>
              <a
                href={COMPANY.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/20 transition-colors group"
                title="Facebook"
              >
                <MessageCircle className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
              </a>
              <a
                href={COMPANY.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/20 transition-colors group"
                title="LinkedIn"
              >
                <Briefcase className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
              </a>
              <a
                href={COMPANY.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/20 transition-colors group"
                title="YouTube"
              >
                <PlayCircle className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-widest uppercase text-white/40 mb-6">
              Links Rápidos
            </h3>
            <ul className="space-y-3">
              {NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/60 hover:text-white transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/politica-de-privacidade"
                  className="text-white/60 hover:text-white transition-colors text-sm"
                >
                  Política de Privacidade
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold tracking-widest uppercase text-white/40 mb-6">
              Serviços
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/servicos/contabilidade-empresarial"
                  className="text-white/60 hover:text-white transition-colors text-sm"
                >
                  Contabilidade Empresarial
                </Link>
              </li>
              <li>
                <Link
                  href="/servicos/planejamento-tributario"
                  className="text-white/60 hover:text-white transition-colors text-sm"
                >
                  Planejamento Tributário
                </Link>
              </li>
              <li>
                <Link
                  href="/servicos/departamento-pessoal"
                  className="text-white/60 hover:text-white transition-colors text-sm"
                >
                  Departamento Pessoal
                </Link>
              </li>
              <li>
                <Link
                  href="/servicos/abertura-de-empresas"
                  className="text-white/60 hover:text-white transition-colors text-sm"
                >
                  Abertura de Empresas
                </Link>
              </li>
              <li>
                <Link
                  href="/servicos/gestao-contabil-para-condominios"
                  className="text-white/60 hover:text-white transition-colors text-sm"
                >
                  Gestão para Condomínios
                </Link>
              </li>
              <li>
                <Link
                  href="/servicos"
                  className="text-white hover:text-white/80 transition-colors text-sm font-medium"
                >
                  Todos os serviços →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold tracking-widest uppercase text-white/40 mb-6">
              Contato
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${COMPANY.phoneRaw}`}
                  className="flex items-start gap-3 text-white/60 hover:text-white transition-colors text-sm"
                >
                  <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{COMPANY.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-start gap-3 text-white/60 hover:text-white transition-colors text-sm"
                >
                  <Mail className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{COMPANY.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/60 text-sm">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <p>{COMPANY.address.street}</p>
                    <p>{COMPANY.address.complement}</p>
                    <p>{COMPANY.address.neighborhood}</p>
                    <p>
                      {COMPANY.address.city} - {COMPANY.address.state}
                    </p>
                    <p>CEP: {COMPANY.address.zip}</p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} {COMPANY.name}. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/politica-de-privacidade"
                className="text-white/40 hover:text-white transition-colors text-sm"
              >
                Política de Privacidade
              </Link>
              <Link
                href="/faq"
                className="text-white/40 hover:text-white transition-colors text-sm"
              >
                FAQ
              </Link>
              <Link
                href="/contato"
                className="text-white/40 hover:text-white transition-colors text-sm"
              >
                Contato
              </Link>
              <span className="hidden md:block text-white/20">|</span>
              <span className="text-white/30 hover:text-white/50 transition-colors text-sm">
                Desenvolvido por AmosTec
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
