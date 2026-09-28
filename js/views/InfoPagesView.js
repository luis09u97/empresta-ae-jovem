import { icon } from '../components/Icon.js';

const teamMembers = [
  ['Cauã Dos Santos Felix', 'Back-end / Lógica de Negócio', ['Controllers', 'Services', 'RPCs no Supabase', 'Fluxos do sistema', 'Regras de negócio']],
  ['Leandro Villca Alanoca', 'Banco de Dados', ['Modelagem do banco', 'Migrations', 'PostgreSQL', 'Supabase', 'Row Level Security (RLS)']],
  ['Gabriel Ferreira Dos Santos', 'Testes e Qualidade', ['Planejamento dos testes', 'Casos de teste', 'Verificação das funcionalidades', 'Registro de evidências', 'Qualidade do sistema']],
  ['Luis Fernando Quispe Mamani', 'Front-end', ['Views', 'Components', 'Interfaces', 'Integração das funcionalidades', 'Desenvolvimento da parte visual']],
  ['Julio Cesar Piloto De Paula', 'UX/UI', ['Experiência do usuário', 'Organização das telas', 'Usabilidade', 'Interface', 'Estrutura visual dos componentes']],
  ['Ryan Lucas Franca Rodrigues', 'Versionamento e Integração', ['Git', 'GitHub', 'Versionamento', 'Integração do código', 'Organização das versões do projeto']],
  ['Paul Henrique Ponce Mamani', 'Relatório e Documentação', ['Documentação técnica', 'Organização do relatório', 'Requisitos', 'Descrição do sistema', 'Registro das informações do projeto']],
];

const termsSections = [
  ['1. Objetivo do sistema', 'O Empresta Aê facilita o controle dos equipamentos utilizados no ambiente escolar, centralizando empréstimos, devoluções, renovações, disponibilidade, manutenção, histórico, salas, carrinhos, ocorrências e eventos relevantes para auditoria.'],
  ['2. Usuários do sistema', 'Professores acessam recursos do seu perfil, como dashboard, empréstimos, devoluções, pendências, histórico e registro de problemas. Administradores acompanham indicadores gerais e gerenciam equipamentos, professores, salas, carrinhos, manutenção e operações administrativas previstas pelo sistema.'],
  ['3. Regras para empréstimos', 'Somente equipamentos disponíveis podem ser emprestados. Equipamentos em manutenção não são considerados disponíveis, o mesmo equipamento não pode ser duplicado no mesmo fluxo e professores com pendências ficam impedidos de criar novo empréstimo até a regularização.'],
  ['4. Regras para devoluções', 'A devolução deve identificar cada equipamento antes da confirmação. Quando realizada por pessoa diferente do responsável original, o sistema deve registrar tanto o responsável original quanto quem realizou a devolução.'],
  ['5. Renovações', 'O sistema prevê renovação de empréstimos. Ao renovar, o empréstimo ativo é transferido para a sala selecionada conforme as regras definidas, sem contornar bloqueios ou pendências existentes.'],
  ['6. Equipamentos em manutenção', 'Equipamentos em manutenção não podem ser tratados como disponíveis. O administrador pode acompanhar e gerenciar dados de manutenção, e os registros de problemas auxiliam na identificação de equipamentos que precisam de verificação.'],
  ['7. Responsabilidade dos usuários', 'O usuário deve utilizar apenas funções permitidas ao seu perfil, informar dados corretos, respeitar os procedimentos da instituição, comunicar problemas, não compartilhar credenciais e não tentar manipular mecanismos de controle de acesso.'],
  ['8. Controle de acesso e segurança', 'A arquitetura documentada utiliza Supabase Auth, PostgreSQL, Row Level Security, constraints, funções, RPCs, controle por perfil e registros de auditoria. Regras críticas devem ser reforçadas no banco de dados, não apenas na interface.'],
  ['9. Auditoria e histórico', 'Alterações relevantes devem contribuir para inventário, histórico e eventos de auditoria, ajudando no acompanhamento das operações e na identificação de mudanças importantes.'],
  ['10. Uso adequado do sistema', 'O sistema deve ser usado apenas para controle de equipamentos e operações previstas. É proibido tentar obter acesso não autorizado, alterar dados sem permissão, interferir no funcionamento, usar credenciais de terceiros ou explorar vulnerabilidades.'],
  ['11. Proteção de dados', 'Os dados devem ser acessados apenas por usuários autorizados, respeitando perfis, permissões, regras aplicáveis e políticas da instituição responsável pelo sistema.'],
  ['12. Disponibilidade das funcionalidades', 'Algumas funcionalidades descritas podem estar em desenvolvimento ou previstas para evolução futura, como leitura real de QR Code, sincronização em tempo real e notificações agendadas.'],
  ['13. Limitações da versão atual', 'A versão atual possui limitações técnicas. A leitura de QR Code e câmera permanecem simuladas, e medidas de segurança e implantação ainda precisam ser concluídas antes de uso real como controle patrimonial.'],
  ['14. Manutenção e evolução', 'O Empresta Aê poderá receber correções e novas funcionalidades, incluindo sincronização em tempo real, notificações, leitura real de QR Code, melhorias de segurança, acessibilidade e gerenciamento.'],
  ['15. Alterações destes termos', 'Estes termos poderão ser atualizados conforme mudanças no sistema, nas regras de utilização ou na evolução do projeto.'],
  ['16. Aceitação', 'Ao utilizar o Empresta Aê, o usuário declara estar ciente das regras apresentadas e compromete-se a utilizar o sistema conforme seu perfil e as normas da instituição.'],
  ['17. Contato', 'Para dúvidas, problemas ou solicitações, o usuário deverá utilizar o canal definido pela instituição responsável. Instituição: E.E. Fernando Pessoa. Projeto: Empresta Aê. Área: Educação / gestão de patrimônio escolar. Ano: 2026.'],
];

const manualSteps = [
  ['Entrar no sistema', 'Use seu usuário e senha. Depois do login, o sistema identifica seu perfil e mostra apenas as funções disponíveis para você.', 'users'],
  ['Acompanhar o dashboard', 'Veja equipamentos, empréstimos, devoluções, pendências e indicadores importantes logo na tela inicial.', 'home'],
  ['Criar empréstimo', 'Acesse Novo empréstimo, selecione a sala, escolha equipamentos disponíveis, confira os dados e confirme a retirada.', 'plus'],
  ['Registrar devolução', 'Entre em Devolver, identifique o empréstimo, confira os equipamentos relacionados e confirme a devolução.', 'return'],
  ['Consultar histórico', 'Use Histórico para acompanhar empréstimos, devoluções, datas, responsáveis e movimentações anteriores.', 'history'],
  ['Avisar problema', 'Em Problemas, selecione o equipamento, descreva a situação encontrada e confirme o registro para acompanhamento.', 'warning'],
];

const manualTips = [
  'Não compartilhe suas credenciais.',
  'Confira os equipamentos antes de confirmar um empréstimo.',
  'Verifique pendências antes de tentar uma nova retirada.',
  'Comunique problemas encontrados nos equipamentos.',
  'Atualize a página se algo não carregar como esperado.',
  'Use apenas as funções disponíveis para o seu perfil.',
];

const renderResponsibilities = (items) => `
  <ul>
    ${items.map((item) => `<li>${item}</li>`).join('')}
  </ul>`;

export class InfoPagesView {
  renderManual() {
    return `
      <section class="info-page manual-page">
        <article class="card info-hero manual-hero">
          <span class="info-hero__icon">${icon('book', { size: 34 })}</span>
          <div>
            <p class="eyebrow">Manual de uso</p>
            <h2>Bem-vindo ao Empresta Aê</h2>
            <p>Este manual mostra, de forma simples, como consultar equipamentos, realizar empréstimos, registrar devoluções, acompanhar pendências e usar o sistema com segurança.</p>
          </div>
        </article>
        <section class="manual-overview" aria-label="Resumo animado de uso">
          <article class="card manual-demo manual-demo--login">
            <span>${icon('users')}</span>
            <strong>Login</strong>
            <p>Acesse com sua própria conta.</p>
            <i></i>
          </article>
          <article class="card manual-demo manual-demo--dashboard">
            <span>${icon('home')}</span>
            <strong>Dashboard</strong>
            <p>Entenda sua situação rapidamente.</p>
            <i></i>
          </article>
          <article class="card manual-demo manual-demo--loan">
            <span>${icon('laptop')}</span>
            <strong>Empréstimos</strong>
            <p>Registre retiradas e devoluções.</p>
            <i></i>
          </article>
        </section>
        <section class="manual-flow" aria-label="Passo a passo">
          ${manualSteps.map(([title, text, iconName], index) => `
            <article class="card manual-step" style="--step-delay:${index * 80}ms">
              <span class="manual-step__number">${String(index + 1).padStart(2, '0')}</span>
              <span class="manual-step__icon">${icon(iconName)}</span>
              <div>
                <h3>${title}</h3>
                <p>${text}</p>
              </div>
            </article>`).join('')}
        </section>
        <section class="manual-split">
          <article class="card manual-panel">
            <h2>${icon('check')} Boas práticas</h2>
            <ul>
              ${manualTips.map((tip) => `<li>${tip}</li>`).join('')}
            </ul>
          </article>
          <article class="card manual-panel">
            <h2>${icon('help')} Se algo não funcionar</h2>
            <ol>
              <li>Confira sua conexão com a internet.</li>
              <li>Atualize a página.</li>
              <li>Veja se está usando a conta correta.</li>
              <li>Confira se existe alguma pendência.</li>
              <li>Procure o responsável pelo sistema se o problema continuar.</li>
            </ol>
          </article>
        </section>
        <article class="card info-closing manual-closing">
          <h2>Controle organizado, simples e responsável</h2>
          <p>O Empresta Aê é uma ferramenta de apoio ao controle dos equipamentos e deve ser utilizado de acordo com as regras estabelecidas pela instituição.</p>
          <small>E.E. Fernando Pessoa - Curso Técnico em Desenvolvimento de Sistemas - 2026.</small>
        </article>
      </section>`;
  }

  renderAbout() {
    return `
      <section class="info-page">
        <article class="card info-hero">
          <span class="info-hero__icon">${icon('users', { size: 34 })}</span>
          <div>
            <p class="eyebrow">Nossa equipe</p>
            <h2>Conheça a equipe por trás do Empresta Aê</h2>
            <p>O Empresta Aê foi desenvolvido por estudantes do Curso Técnico em Desenvolvimento de Sistemas da E.E. Fernando Pessoa. Cada integrante contribui em uma área específica para desenvolver, testar, documentar e evoluir o sistema.</p>
          </div>
        </article>
        <div class="team-grid">
          ${teamMembers.map(([name, role, responsibilities]) => `
            <article class="card team-card">
              <header>
                <span>${name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</span>
                <div><h3>${name}</h3><p>${role}</p></div>
              </header>
              <strong>Principais responsabilidades</strong>
              ${renderResponsibilities(responsibilities)}
            </article>`).join('')}
        </div>
        <article class="card info-closing">
          <h2>Um projeto feito em equipe</h2>
          <p>Back-end, banco de dados, front-end, UX/UI, testes, versionamento e documentação trabalham em conjunto para construir e evoluir a solução.</p>
          <strong>Uma equipe. Diferentes responsabilidades. Um único projeto.</strong>
          <small>Curso Técnico em Desenvolvimento de Sistemas - E.E. Fernando Pessoa - 2026.</small>
        </article>
      </section>`;
  }

  renderTerms() {
    return `
      <section class="info-page">
        <article class="card info-hero">
          <span class="info-hero__icon">${icon('fileText', { size: 34 })}</span>
          <div>
            <p class="eyebrow">Última atualização: 2026</p>
            <h2>Termos de Uso</h2>
            <p>Bem-vindo ao Empresta Aê. Estes termos estabelecem regras gerais de utilização, funcionalidades disponíveis e responsabilidades dos usuários do sistema.</p>
          </div>
        </article>
        <article class="card legal-document">
          <p>O Empresta Aê é um sistema web desenvolvido para auxiliar no controle de empréstimos, devoluções, renovações e manutenção de equipamentos escolares, como notebooks e tablets.</p>
          <p>O sistema foi desenvolvido no contexto do Curso Técnico em Desenvolvimento de Sistemas da E.E. Fernando Pessoa e utiliza uma arquitetura com front-end web e backend baseado em Supabase/PostgreSQL.</p>
          ${termsSections.map(([title, text]) => `
            <section>
              <h3>${title}</h3>
              <p>${text}</p>
            </section>`).join('')}
          <footer>
            <strong>Empresta Aê</strong>
            <span>Controle de empréstimos. Organização. Responsabilidade.</span>
            <small>© 2026 Empresta Aê - Projeto desenvolvido no Curso Técnico em Desenvolvimento de Sistemas da E.E. Fernando Pessoa.</small>
          </footer>
        </article>
      </section>`;
  }
}
