import { TeamMember, TimelineEvent } from '@/types';

export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Patriki Rigoni',
    role: 'Fundador e Contador',
    photo: '',
    bio: 'Fundador da Rigoni Contabilidade em 2002. Contador com vasta experiência em gestão empresarial e tributária.',
  },
  {
    id: '2',
    name: 'Maria Rigoni',
    role: 'Diretora Administrativa',
    photo: '',
    bio: 'Responsável pela gestão administrativa e relacionamento com clientes. Mais de 15 anos de experiência no setor.',
  },
  {
    id: '3',
    name: 'Carlos Oliveira',
    role: 'Contador Sênior',
    photo: '',
    bio: 'Especialista em planejamento tributário e contabilidade empresarial. CRC ativo e pós-graduado em Direito Tributário.',
  },
  {
    id: '4',
    name: 'Ana Paula Santos',
    role: 'Analista Contábil',
    photo: '',
    bio: 'Responsável pela contabilidade de condomínios e departamento pessoal. Formada em Ciências Contábeis.',
  },
];

export const timelineEvents: TimelineEvent[] = [
  {
    year: '2002',
    title: 'Fundação',
    description:
      'Patriki Rigoni funda o escritório de contabilidade em Cascavel - PR, com o objetivo de oferecer serviços contábeis de excelência.',
  },
  {
    year: '2005',
    title: 'Primeira Grande Expansão',
    description:
      'A equipe é ampliada e o escritório se muda para um espaço maior para atender a crescente demanda de clientes.',
  },
  {
    year: '2010',
    title: 'Especialização em Condomínios',
    description:
      'Inauguramos a divisão especializada em contabilidade para condomínios, segmento que se tornou referência na região.',
  },
  {
    year: '2015',
    title: 'Modernização Tecnológica',
    description:
      'Implementamos sistemas modernos de gestão contábil e plataforma online para clientes, revolucionando nossa forma de atender.',
  },
  {
    year: '2020',
    title: 'Consultoria Estratégica',
    description:
      'Lançamos a divisão de consultoria empresarial, ampliando nossa atuação para além da contabilidade tradicional.',
  },
  {
    year: '2024',
    title: 'Inovação Digital',
    description:
      'Mais de 20 anos de história, centenas de clientes ativos e uma equipe pronta para os desafios do futuro.',
  },
];
