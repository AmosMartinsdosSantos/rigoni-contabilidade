'use client';

import { motion } from 'framer-motion';

export default function PoliticaDePrivacidade() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628] via-[#0f1f3d] to-[#1a2d5a]" />
        <div className="absolute inset-0 bg-grid opacity-[0.08]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-sm font-semibold tracking-widest uppercase text-primary mb-4">
              Legal
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Política de
              <br />
              <span className="text-gradient">Privacidade</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="prose prose-lg max-w-none text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold text-foreground mb-6">Política de Privacidade da Rigoni Contabilidade</h2>
            <p>
              A Rigoni Contabilidade, inscrita no CNPJ sob o nº [CNPJ], valoriza a privacidade e a proteção dos dados pessoais dos seus clientes, visitantes do site e usuários dos nossos serviços.
            </p>
            <p>
              Esta Política de Privacidade descreve como coletamos, utilizamos, armazenamos e protegemos as informações pessoais dos usuários, em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018).
            </p>

            <h3 className="text-xl font-bold text-foreground mt-10 mb-4">1. Dados que coletamos</h3>
            <p>Podemos coletar as seguintes informações pessoais quando você utiliza nosso site ou serviços:</p>
            <ul>
              <li>Nome completo</li>
              <li>E-mail</li>
              <li>Número de telefone</li>
              <li>Nome da empresa</li>
              <li>CNPJ</li>
              <li>Informações financeiras e contábeis necessárias para a prestação dos serviços</li>
              <li>Dados de navegação (cookies, endereço IP, tipo de navegador)</li>
            </ul>

            <h3 className="text-xl font-bold text-foreground mt-10 mb-4">2. Como utilizamos seus dados</h3>
            <p>Utilizamos seus dados pessoais para as seguintes finalidades:</p>
            <ul>
              <li>Prestação dos serviços contábeis contratados</li>
              <li>Comunicação sobre nossos serviços e novidades</li>
              <li>Atendimento a solicitações e dúvidas</li>
              <li>Cumprimento de obrigações legais e regulatórias</li>
              <li>Melhoria da experiência do usuário em nosso site</li>
              <li>Envio de orçamentos e propostas</li>
            </ul>

            <h3 className="text-xl font-bold text-foreground mt-10 mb-4">3. Compartilhamento de dados</h3>
            <p>
              Não compartilhamos seus dados pessoais com terceiros, exceto quando necessário para a prestação dos serviços contratados, para cumprimento de obrigações legais ou com seu consentimento explícito.
            </p>

            <h3 className="text-xl font-bold text-foreground mt-10 mb-4">4. Armazenamento e segurança</h3>
            <p>
              Adotamos medidas técnicas e organizacionais adequadas para proteger seus dados pessoais contra acesso não autorizado, alteração, divulgação ou destruição. Seus dados são armazenados em servidores seguros e acessíveis apenas por pessoal autorizado.
            </p>

            <h3 className="text-xl font-bold text-foreground mt-10 mb-4">5. Seus direitos</h3>
            <p>De acordo com a LGPD, você tem os seguintes direitos:</p>
            <ul>
              <li>Confirmar a existência de tratamento de seus dados</li>
              <li>Acessar seus dados pessoais</li>
              <li>Corrigir dados incompletos, inexatos ou desatualizados</li>
              <li>Solicitar a portabilidade dos dados</li>
              <li>Solicitar a eliminação dos dados</li>
              <li>Revogar o consentimento a qualquer momento</li>
            </ul>

            <h3 className="text-xl font-bold text-foreground mt-10 mb-4">6. Cookies</h3>
            <p>
              Nosso site utiliza cookies para melhorar a experiência de navegação. Você pode configurar seu navegador para recusar cookies, mas isso pode afetar o funcionamento de algumas funcionalidades do site.
            </p>

            <h3 className="text-xl font-bold text-foreground mt-10 mb-4">7. Contato</h3>
            <p>
              Se você tiver dúvidas sobre esta Política de Privacidade ou desejar exercer seus direitos, entre em contato conosco:
            </p>
            <p>
              <strong>Rigoni Contabilidade</strong><br />
              E-mail: rigonicont@gmail.com<br />
              Telefone: (45) 3322-0776<br />
              Endereço: Rua Visconde de Guarapuava, 4320 - Sala 01 - 2º Andar, Bairro Canadá, Cascavel - PR
            </p>

            <h3 className="text-xl font-bold text-foreground mt-10 mb-4">8. Atualizações</h3>
            <p>
              Esta Política de Privacidade pode ser atualizada periodicamente. Recomendamos que você revise esta página regularmente para se manter informado sobre como protegemos suas informações.
            </p>

            <p className="mt-10 text-sm text-muted-foreground">
              Última atualização: Janeiro de 2025.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
