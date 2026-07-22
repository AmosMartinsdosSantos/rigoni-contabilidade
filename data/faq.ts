import { FAQItem } from '@/types';

export const faqItems: FAQItem[] = [
  {
    id: '1',
    question: 'Preciso de contador para abrir minha empresa?',
    answer:
      'Sim, a presença de um contador é obrigatória para a abertura de qualquer empresa no Brasil. O contador é responsável por registrar a empresa nos órgãos competentes, definir o regime tributário mais adequado e garantir que todos os documentos estejam corretos. Na Rigoni Contabilidade, cuidamos de todo esse processo para você.',
    category: 'Abertura de Empresa',
  },
  {
    id: '2',
    question: 'Quanto tempo leva para abrir uma empresa?',
    answer:
      'O prazo para abertura de empresa varia conforme o tipo de atividade e o município onde será aberta. Em média, com a Rigoni Contabilidade, o processo pode levar de 5 a 15 dias úteis, desde a consulta de viabilidade até a obtenção do CNPJ e alvará de funcionamento.',
    category: 'Abertura de Empresa',
  },
  {
    id: '3',
    question: 'Qual a diferença entre Simples Nacional, Lucro Presumido e Lucro Real?',
    answer:
      'O Simples Nacional é um regime tributário simplificado para micro e pequenas empresas com faturamento de até R$ 4,8 milhões anuais. O Lucro Presumido é para empresas com faturamento de até R$ 78 milhões, onde o lucro é presumido pela Receita Federal. O Lucro Real é obrigatório para algumas empresas e calcula os impostos sobre o lucro real apurado. Cada regime tem suas vantagens, e a Rigoni ajuda a escolher o mais adequado para seu negócio.',
    category: 'Impostos',
  },
  {
    id: '4',
    question: 'Quais os principais impostos que uma empresa precisa pagar?',
    answer:
      'Os principais impostos variam conforme o regime tributário, mas incluem: IRPJ (Imposto de Renda Pessoa Jurídica), CSLL (Contribuição Social sobre o Lucro), PIS, COFINS, ICMS (estadual), ISS (municipal) e CPP (Contribuição Previdenciária Patronal). No Simples Nacional, todos esses tributos são recolhidos em uma única guia mensal.',
    category: 'Impostos',
  },
  {
    id: '5',
    question: 'Como é calculada a folha de pagamento?',
    answer:
      'A folha de pagamento é calculada considerando o salário bruto do funcionário, descontos legais (INSS, IRRF), benefícios (vale-transporte, vale-refeição), horas extras, adicionais, comissões, entre outros. A empresa também deve recolher os encargos patronais (FGTS, INSS patronal, etc.). A Rigoni Contabilidade realiza todo esse processo com precisão e dentro da legislação.',
    category: 'Folha de Pagamento',
  },
  {
    id: '6',
    question: 'O que é MEI e quem pode se formalizar como MEI?',
    answer:
      'O MEI (Microempreendedor Individual) é uma categoria criada para formalizar pequenos empreendedores com faturamento de até R$ 81.000,00 por ano, que não participem como sócio em outra empresa e tenham no máximo um funcionário. O MEI paga uma guia mensal fixa de tributos e tem direitos como CNPJ, emissão de notas fiscais e benefícios previdenciários.',
    category: 'MEI',
  },
  {
    id: '7',
    question: 'Preciso declarar Imposto de Renda como MEI?',
    answer:
      'Sim, o MEI precisa declarar o Imposto de Renda Pessoa Física (IRPF) caso se enquadre nos critérios de obrigatoriedade. Além disso, o MEI deve entregar anualmente a Declaração Anual do Simples Nacional (DASN-SIMEI), comprovando o faturamento do ano anterior.',
    category: 'MEI',
  },
  {
    id: '8',
    question: 'O que são obrigações acessórias?',
    answer:
      'Obrigações acessórias são declarações e informações que as empresas devem entregar periodicamente aos órgãos fiscalizadores (Receita Federal, Secretaria da Fazenda, Caixa Econômica Federal, etc.). Exemplos incluem SPED Fiscal, ECD, ECF, DCTF, DEFIS, DIRF, RAIS, CAGED e eSocial. A Rigoni cuida de todas essas entregas para sua empresa.',
    category: 'Impostos',
  },
  {
    id: '9',
    question: 'Como funciona a contabilidade para condomínios?',
    answer:
      'A contabilidade para condomínios inclui a escrituração contábil das receitas e despesas, elaboração de demonstrações financeiras mensais, prestação de contas aos condôminos, assessoria nas assembleias, orientação sobre a legislação condominial e apoio na gestão financeira. A Rigoni é especialista nesse segmento.',
    category: 'Condomínios',
  },
  {
    id: '10',
    question: 'Quais documentos preciso fornecer para a contabilidade da minha empresa?',
    answer:
      'Os documentos básicos incluem: notas fiscais de vendas e compras, extratos bancários, comprovantes de despesas, folha de pagamento, guias de tributos pagos, contratos, holerites e demais documentos que envolvam movimentação financeira da empresa. A Rigoni disponibiliza um sistema online para facilitar o envio desses documentos.',
    category: 'Abertura de Empresa',
  },
  {
    id: '11',
    question: 'O que acontece se minha empresa não entregar as obrigações acessórias no prazo?',
    answer:
      'A não entrega ou entrega em atraso das obrigações acessórias pode gerar multas que variam de R$ 500,00 a R$ 5.000,00 por declaração, podendo chegar a valores mais altos em casos de reincidência. Além disso, a empresa fica com o CPF/CNPJ irregular, o que impede a obtenção de certidões negativas, participação em licitações e financiamentos.',
    category: 'Impostos',
  },
  {
    id: '12',
    question: 'Como escolher o melhor regime tributário para minha empresa?',
    answer:
      'A escolha do regime tributário depende de diversos fatores como faturamento, atividade da empresa, margem de lucro, quantidade de funcionários e planejamento de crescimento. A Rigoni Contabilidade realiza uma análise completa do seu negócio para recomendar o regime mais vantajoso, considerando todos esses aspectos.',
    category: 'Impostos',
  },
];

export const faqCategories = [
  { id: 'all', label: 'Todas' },
  { id: 'Abertura de Empresa', label: 'Abertura de Empresa' },
  { id: 'Impostos', label: 'Impostos' },
  { id: 'Folha de Pagamento', label: 'Folha de Pagamento' },
  { id: 'MEI', label: 'MEI' },
  { id: 'Condomínios', label: 'Condomínios' },
];
