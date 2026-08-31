# Empresta Aê — Controle de Equipamentos

Sistema web para controlar empréstimos e devoluções de notebooks e tablets em uma escola. A aplicação foi pensada para professores, funcionários e administradores que precisam de uma interface simples, clara e acessível.

O projeto é uma SPA estática, sem build, dependências, frameworks ou backend. Toda a demonstração funciona com HTML5, CSS3, JavaScript Vanilla ES6+, módulos nativos, dados mockados e LocalStorage.

## Funcionalidades

### Professor

- Login simulado com mensagens amigáveis e opção de mostrar a senha;
- Dashboard com equipamentos sob responsabilidade, empréstimos, pendências e problemas;
- Novo empréstimo guiado por sala, equipamentos e confirmação;
- Leitura de QR Code simulada, com estados de permissão, leitura, sucesso e erro;
- Alternativa permanente para digitar o código do equipamento;
- Bloqueio de novo empréstimo quando há equipamentos pendentes;
- Devolução item a item, por QR simulado ou código digitado;
- Devolução de equipamentos retirados por outro professor, com os dois responsáveis registrados;
- Renovação de empréstimo para outra sala;
- Histórico pessoal com busca, período e status;
- Registro e acompanhamento de problemas;
- Lembrete visual de devolução às 21:30;
- Tutorial inicial e ajuda reabrível.

### Administrador

- Dashboard geral com equipamentos disponíveis, em uso e em manutenção;
- Indicadores de empréstimos, pendências e professores bloqueados;
- Gráfico leve de empréstimos dos últimos sete dias, sem bibliotecas externas;
- Inventário de notebooks e tablets com busca, filtros, cadastro, edição e detalhes;
- QR Code visual simulado para cada equipamento;
- Gestão de professores, histórico individual, bloqueio e desbloqueio;
- Gestão de salas e carrinhos;
- Registro, filtro e conclusão de manutenções;
- Histórico geral com filtros por professor, sala, status e equipamento;
- Configurações locais, exportação de backup JSON e restauração dos dados de demonstração.

## Tecnologias e restrições

- HTML5 semântico;
- CSS3 com variáveis, Grid, Flexbox, animações curtas e media queries;
- JavaScript Vanilla ES6+;
- Módulos nativos com `import` e `export`;
- Arquitetura MVC com camada de Services;
- LocalStorage como persistência local;
- SVGs inline próprios para os ícones;
- Nenhuma dependência externa;
- Nenhum framework;
- Nenhum backend;
- Nenhuma etapa de instalação ou compilação.

## Como executar

Por usar módulos JavaScript nativos, abra o projeto por qualquer servidor HTTP estático. Não é necessário instalar dependências.

Com Python disponível:

```bash
python -m http.server 4173
```

Depois acesse:

```text
http://localhost:4173
```

Também é possível usar uma extensão de servidor estático do editor. Abrir o `index.html` diretamente pelo protocolo `file://` pode ser bloqueado pelo navegador por causa das regras de segurança dos módulos ES.

## Acessos de demonstração

| Perfil | Usuário | Senha |
| --- | --- | --- |
| Professor com empréstimo ativo | `joao.professor` | `prof123` |
| Professora livre para testar novo empréstimo | `maria.professora` | `prof123` |
| Administrador | `admin` ou `admin@escola.br` | `admin123` |

O seletor “Visualizar como” permite alternar rapidamente entre Professor e Administrador. Ele existe somente para demonstrar as duas experiências e não representa autenticação real.

## Fluxos recomendados para demonstração

### Novo empréstimo

1. Entre como `maria.professora`;
2. Abra **Novo empréstimo**;
3. Selecione uma sala;
4. Use o scanner simulado ou digite um código disponível, como `NB-009`;
5. Confira os dados e confirme;
6. Observe a atualização do dashboard, inventário e histórico.

### Devolução

1. Abra **Devolver**;
2. Selecione o empréstimo;
3. Identifique todos os equipamentos pelo scanner simulado ou código;
4. Confirme a devolução;
5. Verifique o registro do responsável e a liberação dos equipamentos.

### Administração

1. Alterne para **Administrador**;
2. Consulte os indicadores no dashboard;
3. Teste os filtros e detalhes em **Equipamentos**;
4. Acompanhe **Professores**, **Salas**, **Carrinhos** e **Manutenção**;
5. Use o **Histórico geral** para cruzar movimentações.

## Arquitetura

```text
Usuário
  ↓
View / Componentes
  ↓
Controller
  ↓
Service / Model
  ↓
Mock Data + LocalStorage
```

Estrutura principal:

```text
.
├── index.html
├── assets/
│   └── icons/
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── global.css
│   ├── components.css
│   ├── layout.css
│   └── responsive.css
└── js/
    ├── app.js
    ├── components/
    ├── controllers/
    ├── data/
    │   └── mockData.js
    ├── models/
    ├── services/
    ├── state/
    │   └── AppState.js
    ├── utils/
    └── views/
```

### Responsabilidades

- **Models:** representam usuários, equipamentos, empréstimos, salas, carrinhos, manutenções e eventos;
- **Views:** geram a apresentação e os estados visuais;
- **Controllers:** recebem ações da interface e coordenam os casos de uso;
- **Services:** concentram regras de negócio e persistência;
- **Components:** fornecem sidebar, header, modal, toast, badges, cards, scanner, tutorial e outros blocos reutilizáveis;
- **AppState:** mantém sessão visual, rota e rascunhos temporários dos fluxos;
- **Router:** controla a SPA por hash, sem recarregar páginas.

## Dados locais

As chaves usadas no LocalStorage são:

```text
empresta-ae:database:v1
empresta-ae:session:v1
empresta-ae:tutorial:v1
```

Em **Configurações**, o administrador pode exportar os dados em JSON ou restaurar a base inicial.

> A sessão, o QR Code e a câmera são simulações de Front-End. Este projeto não deve ser usado em produção como sistema de autenticação ou inventário compartilhado sem um backend seguro.

## Acessibilidade

- Estrutura semântica com títulos, regiões, navegação, listas e tabelas;
- Labels associados a todos os campos;
- Foco visível e navegação por teclado;
- Link “Ir para o conteúdo principal”;
- Modais com foco inicial, fechamento por `Esc` e contenção de foco;
- Regiões `aria-live` para mensagens e notificações;
- Ícones decorativos escondidos de tecnologias assistivas;
- Status identificados por texto, não apenas por cor;
- Alvos de toque ampliados no celular;
- Contraste consistente;
- Respeito a `prefers-reduced-motion`.

## Responsividade

A interface foi ajustada para desktop, notebook, tablet e celular:

- Sidebar fixa no desktop e drawer no mobile;
- Cards reorganizados de quatro colunas até uma coluna;
- Tabelas transformadas em cartões legíveis em telas estreitas;
- Scanner ampliado no celular;
- Modais adaptados como painéis inferiores;
- Botões e campos com área de toque confortável;
- Ausência de rolagem horizontal nos fluxos principais.

## Verificações realizadas

- Login inválido e login válido;
- Alternância imediata entre Professor e Administrador;
- Novo empréstimo completo;
- Validação de equipamento inexistente, indisponível e duplicado;
- Scanner QR simulado;
- Devolução completa e atualização do inventário;
- Bloqueio de empréstimo por pendência;
- Renovação de sala;
- Histórico e filtros;
- Cadastro duplicado de equipamento;
- Navegação por todas as telas administrativas;
- Proteção das rotas exclusivas de perfil;
- Drawer mobile;
- Layouts em 390 × 844 e 1440 × 900;
- Console do navegador sem erros ou avisos.

## Próximos passos — API e backend

Os Services já isolam o acesso a dados e contêm comentários `TODO` nos pontos de migração. Para uma versão de produção:

- Substituir LocalStorage por API REST ou GraphQL;
- Implementar autenticação real, hash de senha, sessão segura e controle de permissões no servidor;
- Criar banco de dados transacional e trilha de auditoria imutável;
- Gerar e ler QR Codes reais;
- Integrar câmera com `getUserMedia` e biblioteca de leitura auditada;
- Criar notificações agendadas no backend;
- Sincronizar atualizações entre dispositivos;
- Adicionar testes unitários, de integração e E2E automatizados;
- Implementar paginação no servidor para históricos extensos;
- Adicionar política de backup, recuperação e retenção de dados;
- Revisar LGPD, segurança, logs e observabilidade antes da implantação.
