import { Service } from '@/types';

export const services: Service[] = [
  {
    id: '1',
    title: 'Contabilidade Empresarial',
    slug: 'contabilidade-empresarial',
    description:
      'Gestão contábil completa para sua empresa, com relatórios gerenciais precisos e assessoria especializada.',
    longDescription:
      'Oferecemos serviços completos de contabilidade empresarial, incluindo escrituração contábil, demonstrações financeiras, balancetes mensais, análise de indicadores e relatórios gerenciais personalizados. Nossa equipe altamente qualificada utiliza tecnologia de ponta para garantir precisão, agilidade e conformidade com as normas contábeis vigentes.',
    icon: 'BarChart3',
    benefits: [
      'Escrituração contábil completa',
      'Demonstrações financeiras (DRE, Balanço Patrimonial)',
      'Relatórios gerenciais mensais',
      'Análise de indicadores de desempenho',
      'Assessoria contábil personalizada',
      'Conformidade com as normas do CRC e CFC',
    ],
    forWho:
      'Empresas de todos os portes que buscam uma gestão contábil profissional e estratégica.',
  },
  {
    id: '2',
    title: 'Abertura de Empresas',
    slug: 'abertura-de-empresas',
    description:
      'Realizamos todo o processo de abertura do seu negócio, desde a viabilidade até o registro final.',
    longDescription:
      'Cuidamos de todo o processo de abertura da sua empresa, desde a consulta de viabilidade e definição do regime tributário ideal até o registro na Junta Comercial, obtenção do CNPJ, Alvará de Funcionamento e inscrições municipais, estaduais e federais. Conte conosco para transformar seu projeto em realidade.',
    icon: 'Building2',
    benefits: [
      'Consulta de viabilidade de nome e endereço',
      'Definição do regime tributário mais adequado',
      'Elaboração do Contrato Social',
      'Registro na Junta Comercial',
      'Obtenção de CNPJ, Alvará e licenças',
      'Inscrições municipal, estadual e federal',
    ],
    forWho:
      'Empreendedores e investidores que desejam abrir sua empresa com segurança e agilidade.',
  },
  {
    id: '3',
    title: 'Alterações Contratuais',
    slug: 'alteracoes-contratuais',
    description:
      'Alteração de contrato social para mudanças de endereço, sócios, capital social e outras necessidades.',
    longDescription:
      'Realizamos alterações contratuais de todos os tipos, incluindo mudança de endereço, alteração de quadro societário, aumento ou redução de capital social, mudança de objeto social, alteração de regime tributário e transformação do tipo jurídico da empresa.',
    icon: 'FileEdit',
    benefits: [
      'Alteração de endereço e dados cadastrais',
      'Inclusão, exclusão ou alteração de sócios',
      'Alteração de capital social',
      'Mudança de objeto social',
      'Transformação do tipo jurídico',
      'Alteração de regime tributário',
    ],
    forWho:
      'Empresas que precisam atualizar seu contrato social por qualquer motivo.',
  },
  {
    id: '4',
    title: 'Encerramento de Empresas',
    slug: 'encerramento-de-empresas',
    description:
      'Encerramos sua empresa de forma regular, quitando todas as obrigações e evitando problemas futuros.',
    longDescription:
      'Realizamos o encerramento regular de empresas, incluindo a quitação de tributos, entrega de declarações pendentes e baixa nos órgãos competentes. Garantimos que sua empresa seja encerrada de forma legal e sem deixar pendências que possam gerar problemas futuros para os sócios.',
    icon: 'XCircle',
    benefits: [
      'Regularização de débitos tributários',
      'Entrega de declarações pendentes',
      'Baixa na Junta Comercial',
      'Cancelamento de inscrições municipais e estaduais',
      'Distrato Social',
      'Assessoria completa em todo o processo',
    ],
    forWho:
      'Empresas que desejam encerrar suas atividades de forma regular e sem pendências.',
  },
  {
    id: '5',
    title: 'Planejamento Tributário',
    slug: 'planejamento-tributario',
    description:
      'Economia legal de tributos com planejamento tributário estratégico personalizado para sua empresa.',
    longDescription:
      'Desenvolvemos planejamento tributário estratégico para identificar oportunidades legais de economia de tributos. Analisamos o regime tributário mais adequado (Simples Nacional, Lucro Presumido ou Lucro Real), identificamos benefícios fiscais aplicáveis ao seu segmento e implementamos práticas que reduzem a carga tributária da sua empresa.',
    icon: 'TrendingDown',
    benefits: [
      'Análise do melhor regime tributário',
      'Identificação de benefícios fiscais',
      'Redução legal da carga tributária',
      'Recuperação de créditos tributários',
      'Planejamento tributário preventivo',
      'Assessoria em processos fiscais',
    ],
    forWho:
      'Empresas que buscam reduzir legalmente sua carga tributária e melhorar sua competitividade.',
  },
  {
    id: '6',
    title: 'Assessoria Fiscal',
    slug: 'assessoria-fiscal',
    description:
      'Acompanhamento fiscal completo, com entrega de obrigações acessórias e suporte especializado.',
    longDescription:
      'Oferecemos assessoria fiscal completa, incluindo a elaboração e entrega de todas as obrigações acessórias (SPED Fiscal, SPED Contribuições, ECD, ECF, DCTF, DEFIS, entre outras), acompanhamento da legislação tributária, suporte em fiscalizações e orientação sobre a melhor forma de cumprir suas obrigações fiscais.',
    icon: 'ShieldCheck',
    benefits: [
      'Entrega de todas as obrigações acessórias',
      'Acompanhamento da legislação tributária',
      'Suporte em fiscalizações',
      'Elaboração de guias de recolhimento',
      'Apuração de tributos federais, estaduais e municipais',
      'Relatórios fiscais periódicos',
    ],
    forWho:
      'Empresas que precisam de uma assessoria fiscal completa e atualizada.',
  },
  {
    id: '7',
    title: 'Departamento Pessoal',
    slug: 'departamento-pessoal',
    description:
      'Gestão completa de departamento pessoal, desde a admissão até a rescisão de colaboradores.',
    longDescription:
      'Cuidamos de todo o departamento pessoal da sua empresa, incluindo admissão de funcionários, registro em carteira, cálculo de folha de pagamento, encargos sociais, benefícios, férias, 13º salário, rescisões e todas as obrigações acessórias trabalhistas (FGTS, RAIS, DIRF, CAGED, E-Social).',
    icon: 'Users',
    benefits: [
      'Admissão e registro de funcionários',
      'Cálculo da folha de pagamento',
      'Encargos sociais e benefícios',
      'Férias e 13º salário',
      'Rescisões e homologações',
      'Obrigações acessórias (eSocial, FGTS, etc.)',
    ],
    forWho:
      'Empresas com funcionários que precisam de uma gestão de RH profissional e sem erros.',
  },
  {
    id: '8',
    title: 'Folha de Pagamento',
    slug: 'folha-de-pagamento',
    description:
      'Processamento profissional da folha de pagamento com precisão e conformidade legal.',
    longDescription:
      'Processamos a folha de pagamento da sua empresa com total precisão, incluindo cálculo de salários, horas extras, comissões, benefícios, descontos legais, encargos sociais e tributos. Garantimos a conformidade com a legislação trabalhista e previdenciária, evitando passivos trabalhistas.',
    icon: 'DollarSign',
    benefits: [
      'Cálculo preciso da folha de pagamento',
      'Processamento de horas extras e comissões',
      'Cálculo de encargos e tributos',
      'Emissão de holerites e guias',
      'Conformidade com a legislação trabalhista',
      'Relatórios gerenciais de custos',
    ],
    forWho:
      'Empresas que terceirizam o processamento da folha para focar no core business.',
  },
  {
    id: '9',
    title: 'Imposto de Renda Pessoa Física',
    slug: 'imposto-de-renda-pessoa-fisica',
    description:
      'Declaração de Imposto de Renda para pessoas físicas com segurança e profissionalismo.',
    longDescription:
      'Realizamos a declaração do Imposto de Renda Pessoa Física (IRPF) com total segurança e profissionalismo. Analisamos todas as deduções legais, bens, rendimentos e informações para garantir uma declaração correta e otimizada, evitando erros que possam levar à malha fina.',
    icon: 'FileText',
    benefits: [
      'Declaração completa de IRPF',
      'Identificação de deduções legais',
      'Otimização da declaração',
      'Acompanhamento de processamento',
      'Suporte em caso de malha fina',
      'Declaração retificadora',
    ],
    forWho:
      'Pessoas físicas que buscam uma declaração de IR profissional e sem complicações.',
  },
  {
    id: '10',
    title: 'Imposto de Renda Pessoa Jurídica',
    slug: 'imposto-de-renda-pessoa-juridica',
    description:
      'Declaração de Imposto de Renda para empresas com assessoria especializada.',
    longDescription:
      'Realizamos a declaração do Imposto de Renda Pessoa Jurídica (IRPJ) e a Contribuição Social sobre o Lucro Líquido (CSLL), incluindo a elaboração da ECF (Escrituração Contábil Fiscal) e demais obrigações. Assessoramos sua empresa no cumprimento de todas as obrigações fiscais com precisão e dentro dos prazos legais.',
    icon: 'Briefcase',
    benefits: [
      'Declaração de IRPJ e CSLL',
      'Elaboração da ECF',
      'Apuração do lucro real ou presumido',
      'Compensação de prejuízos fiscais',
      'Planejamento fiscal',
      'Assessoria completa',
    ],
    forWho:
      'Empresas que precisam de uma declaração de IRPJ profissional e assessoria fiscal.',
  },
  {
    id: '11',
    title: 'Gestão Contábil para Condomínios',
    slug: 'gestao-contabil-para-condominios',
    description:
      'Contabilidade especializada para condomínios, com prestação de contas transparente.',
    longDescription:
      'Oferecemos serviços contábeis especializados para condomínios residenciais e comerciais, incluindo escrituração contábil, elaboração de demonstrações financeiras, prestação de contas aos condôminos, assessoria na assembleia, cálculo de taxas condominiais e orientação sobre a legislação condominial.',
    icon: 'Building',
    benefits: [
      'Escrituração contábil do condomínio',
      'Demonstrações financeiras mensais',
      'Prestação de contas transparente',
      'Assessoria em assembleias',
      'Cálculo de taxas condominiais',
      'Orientação sobre legislação condominial',
    ],
    forWho:
      'Síndicos e administradoras de condomínios que buscam uma gestão contábil profissional.',
  },
  {
    id: '12',
    title: 'Consultoria Empresarial',
    slug: 'consultoria-empresarial',
    description:
      'Consultoria estratégica para otimizar processos, reduzir custos e aumentar resultados.',
    longDescription:
      'Oferecemos consultoria empresarial estratégica para ajudar sua empresa a alcançar melhores resultados. Analisamos seus processos, identificamos oportunidades de melhoria, desenvolvemos planos de ação e acompanhamos a implementação das mudanças. Nossa consultoria abrange áreas financeira, tributária, operacional e de gestão.',
    icon: 'Lightbulb',
    benefits: [
      'Diagnóstico organizacional',
      'Otimização de processos',
      'Redução de custos',
      'Melhoria de resultados',
      'Planejamento estratégico',
      'Acompanhamento de metas',
    ],
    forWho:
      'Empresas que buscam melhorar sua gestão e aumentar sua competitividade no mercado.',
  },
  {
    id: '13',
    title: 'Regularização de Empresas',
    slug: 'regularizacao-de-empresas',
    description:
      'Regularização de empresas com pendências fiscais, contábeis e cadastrais.',
    longDescription:
      'Realizamos a regularização completa de empresas com pendências fiscais, contábeis, trabalhistas e cadastrais. Analisamos a situação atual, identificamos as pendências, elaboramos um plano de regularização e executamos todas as ações necessárias para colocar sua empresa em dia com o fisco e demais órgãos.',
    icon: 'CheckCircle',
    benefits: [
      'Diagnóstico completo da situação',
      'Regularização de débitos fiscais',
      'Entrega de declarações atrasadas',
      'Parcelamento de dívidas',
      'Baixa de pendências cadastrais',
      'Certidões negativas',
    ],
    forWho:
      'Empresas com pendências fiscais e contábeis que precisam se regularizar.',
  },
  {
    id: '14',
    title: 'Obrigações Acessórias',
    slug: 'obrigacoes-acessorias',
    description:
      'Entrega de todas as obrigações acessórias fiscais, contábeis e trabalhistas da sua empresa.',
    longDescription:
      'Cuidamos da elaboração e entrega de todas as obrigações acessórias da sua empresa, incluindo SPED Fiscal, SPED Contribuições, ECD, ECF, DCTF, DEFIS, DIRF, RAIS, CAGED, eSocial, REINF e demais declarações exigidas pelos órgãos fiscalizadores. Mantemos sua empresa em conformidade com todas as exigências legais.',
    icon: 'ClipboardList',
    benefits: [
      'SPED Fiscal e SPED Contribuições',
      'ECD e ECF',
      'DCTF, DEFIS e DIRF',
      'RAIS e CAGED',
      'eSocial e REINF',
      'Demais declarações acessórias',
    ],
    forWho:
      'Empresas que precisam manter a conformidade com todas as obrigações acessórias.',
  },
];

export const serviceCategories = [
  { id: 'contabil', label: 'Contábil' },
  { id: 'fiscal', label: 'Fiscal e Tributário' },
  { id: 'pessoal', label: 'Departamento Pessoal' },
  { id: 'consultoria', label: 'Consultoria' },
  { id: 'condominio', label: 'Condomínios' },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
