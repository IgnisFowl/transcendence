# Side Quest — respostas para a avaliação

Este documento organiza respostas curtas para o checklist de avaliação recebido e indica o que precisa ser demonstrado ou confirmado pela equipe. As respostas descrevem o código e a documentação atuais; não substituem a presença dos integrantes, a demonstração ao vivo nem a validação do avaliador.

**Legenda**

- **Implementado**: há suporte no código/documentação; demonstre durante a avaliação.
- **Pendente**: depende de confirmação da equipe ou de teste ao vivo.
- **Parcial / risco**: há implementação, mas o requisito pode não ser aceito sem uma demonstração ou ajuste.

## 1. Preliminares

### Todos os integrantes estão presentes?

**Resposta:** Pendente — confirmar que os cinco integrantes estarão presentes. Se alguém faltar, a avaliação pode parar nesta etapa.

### Cada integrante consegue explicar sua função, contribuição e uma funcionalidade que implementou?

**Resposta:** Pendente — cada pessoa deve preparar uma explicação verdadeira, apoiada em commits/PRs. O README ainda tem campos vazios para papéis e contribuições; não atribua trabalho sem confirmação de quem o realizou.

Use este roteiro individual:

> Meu papel acordado foi **[PO / PM / Tech Lead / Developer]**. Trabalhei em **[arquivos ou funcionalidade]**. Implementei **[uma contribuição específica]**. Um desafio foi **[desafio real]**, que resolvi com **[decisão ou solução]**. Posso mostrar isso em **[commit/PR]**.

### O README contém todas as seções obrigatórias?

**Resposta:** **Ainda não.** O README explica o produto, execução, tecnologias, banco de dados, funcionalidades e módulos. Porém, a tabela de papéis/contribuições está vazia, e a organização do projeto, a distribuição de tarefas, as ferramentas/canais usados e a atribuição de funcionalidades a integrantes ainda precisam ser preenchidas pela equipe. Complete essas partes antes da avaliação.

### Pelo menos dois integrantes conseguem explicar o projeto, tecnologias e coordenação?

**Resposta:** Pendente — dois integrantes devem preparar respostas coerentes. Sugestão de explicação do projeto:

> Side Quest transforma hábitos pessoais em missões com XP, ouro, níveis e conquistas. Usuários podem interagir na Taverna em tempo real, manter aliados, enviar desafios e acompanhar perfis e ranking. O sistema tem papéis diferentes para herói, convidado, moderador e mestre.

### O histórico Git mostra colaboração de toda a equipe?

**Resposta:** Pendente — conferir o histórico completo do repositório durante a avaliação. O recorte recente consultado não basta para confirmar commits significativos de todos os cinco integrantes. Este documento não infere autoria ou divisão de trabalho a partir dos nomes do README.

### Repositório esperado, clone limpo, aliases e scripts de avaliação

**Resposta:** Pendente — o grupo deve clonar o repositório oficial em uma pasta vazia e confirmar o endereço/branch esperado. Examinem juntos quaisquer scripts de teste ou automação que o avaliador pedir para usar. Não foi identificada uma necessidade de aliases especiais para o fluxo normal do projeto.

## 2. Requisitos gerais

### O projeto tem frontend, backend e banco de dados?

**Resposta:** **Sim.** React/Vite apresenta a aplicação, FastAPI fornece REST e WebSocket, e PostgreSQL persiste os dados via SQLAlchemy. No Compose, o PostgreSQL e o backend não publicam portas no host.

### A implantação funciona com um comando?

**Resposta:** **Sim, com configuração inicial.** Depois de preencher `.env`, `make` (ou `make up`) executa `docker compose up -d --build`. A configuração Compose, a construção das imagens e um smoke test HTTPS do frontend/API foram verificados. A equipe ainda deve demonstrar a inicialização a partir de uma instalação limpa.

### Funciona no Google Chrome estável sem erros ou avisos no console?

**Resposta:** Pendente — não foi feita uma sessão de validação manual no Chrome DevTools. Testar fluxos principais, desktop e celular, e conferir o console antes de responder “sim”.

### Política de Privacidade e Termos estão acessíveis e têm conteúdo relevante?

**Resposta:** **Implementado.** Os botões “Privacidade” e “Termos” ficam na navegação e abrem documentos distintos. A Política descreve os dados armazenados, uso, exportação, exclusão e a condição de envio por SMTP. Os Termos descrevem uso, conteúdo e disponibilidade. Demonstre ambos sem login e com login.

### Há suporte a vários usuários ao mesmo tempo?

**Resposta:** **Implementado; demonstrar ao vivo.** Usuários autenticados podem usar a aplicação simultaneamente; chat, presença e desafios são transmitidos por WebSocket. A conclusão simultânea da mesma missão foi testada contra PostgreSQL: só uma requisição recebeu a recompensa. Mostre também dois navegadores/contas e as atualizações em tempo real.

## 3. Requisitos técnicos

### A interface é clara, responsiva e acessível em dispositivos diferentes?

**Resposta:** **Parcial / precisa de demonstração.** Há layouts adaptáveis e regras para telas menores, inclusive para a navegação, Taverna e formulários. Ainda é necessário testar pelo menos desktop e celular/tablet. A acessibilidade completa — teclado, foco, leitores de tela e contraste — não foi certificada.

### É usado um framework CSS ou uma solução de estilo?

**Resposta:** **Solução própria implementada; confirmar aceitação.** O projeto usa CSS próprio em `frontend/src/index.css` e um sistema reutilizável em `frontend/src/design/system.jsx` com dez componentes, paleta, tipografia e ícones Lucide. Não foi identificado Tailwind, Bootstrap ou outro framework CSS de terceiros. Como o checklist alerta que CSS simples não basta, expliquem que a solução é um design system próprio e demonstrem os componentes reutilizados; se o avaliador exigir um framework CSS externo, este item é um risco.

### As credenciais estão protegidas por variáveis de ambiente?

**Resposta:** **Sim para a configuração atual do repositório.** `.env` está no `.gitignore`, `.env.example` contém campos sem segredos e o Compose exige credenciais/configuração próprias para banco, JWT e administrador. Não há credenciais administrativas padrão na documentação atual. Não compartilhe o `.env`; a equipe deve também verificar o histórico Git antes da avaliação.

### O banco tem esquema e relações definidos?

**Resposta:** **Sim.** Os modelos SQLAlchemy definem usuários, missões, amizades, mensagens, notificações, conquistas, desafios, ledger e registros de e-mail. As entidades relacionadas usam chaves estrangeiras, por exemplo, missão → usuário, mensagem → autor e conquista do usuário → usuário/conquista. Mostre `backend/models.py` e o resumo no README.

### O cadastro/login usa autenticação segura e senhas com hash e salt?

**Resposta:** **Sim.** Cadastro, criação pelo administrador e atualização de senha usam bcrypt com `gensalt()` para gerar um salt novo por hash. O login usa `bcrypt.checkpw`; a senha em texto puro não é armazenada. Novas senhas devem ter ao menos 12 caracteres, uma letra maiúscula, um número e um símbolo, e não podem exceder 72 bytes UTF-8 (limite do bcrypt). A mesma política é aplicada no frontend e no backend.

### A validação de formulários existe no frontend e no backend?

**Resposta:** **Implementada, com testes manuais a demonstrar.** O frontend valida campos relevantes e o backend valida os dados com schemas Pydantic e verificações de negócio. SQLAlchemy parametriza as consultas; React escapa texto renderizado por padrão. Demonstre casos inválidos no navegador e chamadas inválidas à API. Não afirme que todos os cenários de XSS/injeção foram testados se não executar esses testes na avaliação.

### HTTPS é usado em todas as conexões com o backend?

**Resposta:** **Sim na configuração Compose atual.** O navegador acessa Nginx por HTTPS; `/api`, documentação e `/ws` passam de Nginx para FastAPI também por HTTPS, com verificação do certificado interno. PostgreSQL e FastAPI permanecem em rede interna, sem portas publicadas no host. Um teste de inicialização e chamada HTTPS à API passou; demonstre `https://localhost`. O certificado é local e não equivale a um certificado público de produção.

## 4. Módulos e pontuação

O README declara **16 pontos**. A tabela abaixo relaciona as alegações aos módulos do subject oficial. A pontuação final só existe depois de cada módulo ser demonstrado e aceito.

| Módulo do subject | Tipo | Pontos | Evidência / demonstração |
| --- | --- | ---: | --- |
| Frameworks no frontend e backend | Major | 2 | React e FastAPI. Demonstrar interface, rotas da API e estrutura. |
| Funcionalidades em tempo real (WebSockets) | Major | 2 | Presença, mensagens, desafios e notificações em tempo real. Demonstrar duas sessões conectadas e desconexão/reconexão. |
| Interação entre usuários | Major | 2 | Chat, perfis, adicionar/remover aliados e lista de amigos. Demonstrar fluxo completo entre duas contas. |
| Gestão padrão de usuários | Major | 2 | Perfil, bio, avatar e estado online dos aliados. Demonstrar upload, remoção e perfil de outro usuário. |
| ORM | Minor | 1 | SQLAlchemy nos modelos e consultas. |
| Sistema de gamificação | Minor | 1 | XP/nível, conquistas, ranking, persistência e feedback visual. Não é o módulo “game statistics”; este projeto não declara um jogo PvP. |
| Sistema de notificações | Minor | 1 | Notificações para ações de criação, atualização e exclusão; demonstrar diferentes ações e marcação como lida. |
| PWA | Minor | 1 | Manifest, ícones, service worker e cache da interface. **Parcial / risco:** offline é apenas a casca do app; API, login e recursos do jogo não funcionam sem rede. Demonstrar instalação e abertura offline. |
| Design system próprio | Minor | 1 | Dez componentes reutilizáveis, CSS/paleta, tipografia e ícones. Mostrar o sistema e usos reais. |
| Permissões avançadas | Major | 2 | Papéis admin/moderator/user/guest, operações administrativas e interface condicionada ao papel. Demonstrar permissões pela UI e confirmar que o backend também as impõe. |
| Conformidade GDPR | Minor | 1 | Exportação legível, exclusão com `EXCLUIR` e confirmação. **Parcial / risco:** o envio de e-mail depende de SMTP configurado e não foi testado com um servidor real. Configure SMTP e demonstre as confirmações para reivindicar o ponto integral. |
| **Total declarado** |  | **16** | 5 Major = 10 pontos; 6 Minor = 6 pontos. |

### Os módulos Major reivindicados estão funcionais?

**Resposta:** **Há implementação para os cinco módulos Major declarados, mas cada um exige demonstração.** A lista é: frameworks (2), WebSockets (2), interação entre usuários (2), gestão padrão de usuários (2) e permissões avançadas (2). O teste de smoke confirmou frontend/API e o teste PostgreSQL confirmou uma condição concorrente de recompensa. Isso não substitui a demonstração dos fluxos sociais, presença, perfis e papéis.

### Os módulos Minor reivindicados estão funcionais?

**Resposta:** **Quatro têm evidência direta no código; dois exigem atenção especial.** ORM, gamificação, notificações e design system estão implementados. O PWA tem instalação/cache da casca, mas não funcionamento offline dos recursos dependentes de API. GDPR oferece exportação e exclusão; o envio de e-mails depende de configurar e demonstrar SMTP. Se PWA ou GDPR não forem validados, a equipe deve recalcular a pontuação somente com os módulos aceitos.

### Há módulos de escolha personalizados?

**Resposta:** **Não reivindicamos módulo personalizado.** GDPR é um módulo Minor descrito no próprio subject, em Data and Analytics; não é necessário justificá-lo como “Module of choice”.

### Os módulos validados chegam a 14 pontos?

**Resposta:** **Meta declarada: 16; resultado final pendente da defesa.** Os módulos não condicionados a SMTP/PWA somam até 14 pontos segundo a lista acima. A equipe não deve afirmar que atingiu 14 pontos validados até demonstrar os módulos, especialmente os módulos Major e os riscos indicados. O avaliador conta somente módulos que cumpram o subject.

## 5. Qualidade e compreensão do projeto

### O código é organizado, legível e consistente?

**Resposta:** **Razoavelmente organizado.** O frontend separa componentes, sistema de design, catálogo e API; o backend separa modelos e conexão de banco. Um ponto a explicar é que muitas rotas estão concentradas em `backend/main.py`. A equipe deve conseguir localizar e explicar as partes centrais.

### A equipe consegue justificar as decisões técnicas?

**Resposta sugerida (ajustar à experiência real):**

> Escolhemos React/Vite para compor a interface em componentes e FastAPI para as rotas REST e WebSockets. PostgreSQL com SQLAlchemy oferece persistência relacional para usuários, missões e relações entre entidades. Docker Compose coordena frontend, backend, banco, geração de certificados e Nginx. As senhas usam bcrypt; o token de sessão é JWT. Nginx fornece o ponto de entrada HTTPS e encaminha as conexões ao backend por HTTPS.

Cada integrante deve também explicar um trade-off real que conhece, por exemplo, o certificado autoassinado para desenvolvimento local e a dependência de SMTP para e-mails.

### Há evidência de trabalho em equipe?

**Resposta:** Pendente — conferir o histórico Git completo, PRs/revisões, distribuição real de tarefas e explicações dos cinco integrantes. A tabela de contribuições no README está vazia, portanto não use o README atual como prova de divisão do trabalho.

## 6. Funcionalidade e avaliação final

### A aplicação é estável e funcional?

**Resposta:** **Parcialmente verificada.** Passaram a build do frontend, a build das imagens, a configuração TLS/Nginx, o smoke test HTTPS do frontend/API, a validação de hash bcrypt e o teste concorrente de conclusão de missão em PostgreSQL. Não foi executada uma suíte de testes automatizados do projeto nem uma revisão manual completa em Chrome. Antes da avaliação, demonstre cadastro/login, classe, missão/recompensa, desafio, chat, amizade, perfil/avatar, notificações, exportação/exclusão e os papéis.

### A aplicação demonstra esforço, aprendizado e criatividade?

**Resposta sugerida:**

> O projeto aplica conceitos de frontend/backend, persistência relacional, autenticação, controle de permissões e comunicação em tempo real a um rastreador de hábitos com temática RPG. Para sustentar esta resposta, cada integrante deve explicar o que aprendeu e mostrar uma parte que implementou ou validou pessoalmente.

### O projeto pode ser considerado bem-sucedido?

**Resposta:** Pendente até a avaliação. A base funcional e os módulos estão documentados, mas a conclusão depende da validação dos requisitos obrigatórios, da presença e compreensão dos integrantes, do README completo e de pelo menos 14 pontos demonstrados.

## 7. Bônus

**Resposta:** Não reivindicar bônus antes de a parte obrigatória estar aprovada e a gestão de erros ser avaliada. O README lista 16 pontos — no máximo 2 acima do mínimo de 14 —, então o teto potencial com os módulos atualmente declarados é 2 pontos extras, sujeito à validação de cada módulo e às regras do avaliador.

## 8. Antes da defesa

- Preencher no README o papel real de cada integrante, a organização do trabalho, as ferramentas/canais usados e contribuições com commits/PRs.
- Confirmar que todos os cinco integrantes estarão presentes e conseguem explicar o projeto e a própria contribuição.
- Revisar o histórico Git completo e verificar que os commits refletem a colaboração real.
- Testar no Chrome estável, em desktop e celular; observar erros/avisos do console e acessibilidade básica.
- Demonstrar os fluxos funcionais e os papéis usando pelo menos duas contas/sessões.
- Se reivindicar GDPR, configurar SMTP e testar e-mails reais; se reivindicar PWA, demonstrar instalação e o comportamento offline real, explicando que recursos da API precisam de rede.
- Recalcular a pontuação apenas com módulos demonstrados que atendam aos critérios do subject.
