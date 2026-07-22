export const COMPANY = {
  name: 'Rigoni Contabilidade',
  slogan: 'Contabilidade estratégica para seu negócio.',
  founded: 2002,
  experience: '+20 anos de experiência',
  phone: '(45) 3322-0776',
  phoneRaw: '554533220776',
  whatsapp: '(45) 9125-6010',
  whatsappRaw: '554591256010',
  email: 'rigonicont@gmail.com',
  address: {
    street: 'Rua Visconde de Guarapuava, 4320',
    complement: 'Sala 01 - 2º Andar',
    neighborhood: 'Bairro Canadá',
    city: 'Cascavel',
    state: 'Paraná',
    zip: '85813-710',
    full: 'Rua Visconde de Guarapuava, 4320 - Sala 01 - 2º Andar, Bairro Canadá, Cascavel - PR, CEP 85813-710',
  },
  hours: {
    weekdays: 'Segunda a Sexta: 08h00 às 18h00',
    saturday: 'Sábado: 08h00 às 12h00',
  },
  social: {
    instagram: 'https://instagram.com/rigoni.contabilidade',
    facebook: 'https://facebook.com/rigonicontabilidade',
    linkedin: 'https://linkedin.com/company/rigonicontabilidade',
    youtube: 'https://youtube.com/@rigonicontabilidade',
  },
  googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3634.1!2d-53.4683!3d-24.9578!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDU3JzI4LjAiUyA1M8KwMjgnMDUuOSJX!5e0!3m2!1spt-BR!2sbr!4v1',
} as const;

export const NAVIGATION = [
  { label: 'Home', href: '/' },
  { label: 'Sobre', href: '/sobre' },
  { label: 'Serviços', href: '/servicos' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contato', href: '/contato' },
] as const;

export const SITE_CONFIG = {
  title: 'Rigoni Contabilidade - Contabilidade Estratégica em Cascavel - PR',
  description:
    'Com mais de 20 anos de experiência, a Rigoni Contabilidade oferece soluções contábeis estratégicas para empresas e condomínios em Cascavel - PR. Contabilidade empresarial, tributária, fiscal, departamento pessoal e consultoria.',
  keywords:
    'contabilidade, Cascavel, Paraná, contabilidade empresarial, contabilidade para condomínios, planejamento tributário, abertura de empresas, departamento pessoal, contador Cascavel',
  url: 'https://rigonicontabilidade.com.br',
  locale: 'pt_BR',
  ogImage: '/images/og-image.jpg',
} as const;

export const COMPANY_NUMBERS = {
  years: 20,
  companiesServed: 500,
  activeClients: 300,
  declarationsDone: 5000,
};
