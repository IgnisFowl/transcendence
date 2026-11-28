*This project has been created as part of the 42 curriculum by aarie-c2, elianmik, dydaniel, nade-lim, brnascim.*

# ⚔️ Side Quest: Crônicas da Automotivação (ft_transcendence)

[![42 Project](https://img.shields.io/badge/42-ft__transcendence-blue)](https://42.fr)
[![Docker](https://img.shields.io/badge/Docker-Comando--Único-blue?logo=docker)](https://www.docker.com/)
[![HTTPS](https://img.shields.io/badge/Segurança-HTTPS-brightgreen?logo=nginx)](https://nginx.org/)
[![Pontuação de Módulos](https://img.shields.io/badge/Módulos-16_Pontos-gold)](https://42.fr)

---

## 📖 Descrição

O **Side Quest** é uma aplicação web gamificada no estilo RPG de produtividade e rastreamento de hábitos em tempo real, desenvolvida para o projeto final **ft_transcendence** do Common Core da 42.

Em vez de listas de tarefas tradicionais e entediantes, o **Side Quest** transforma seus hábitos da vida real em uma aventura épica de RPG:
- **Questionário de Seleção de Classe**: Seis cenas do dia a dia somam tendências. Se duas classes ficam perto, uma última cena decide, e o resultado mostra a pontuação antes de gravar a classe:
  - 🧙‍♂️ **Mago**: Foco em Estudos, Leitura e Aprendizado (**Inteligência**)
  - ⚔️ **Guerreiro**: Foco em Exercícios, Academia e Treino Físico (**Força**)
  - 🗡️ **Ladino**: Foco em Disciplina, Produtividade e Agilidade (**Destreza**)
  - 🌿 **Clérigo**: Foco em Meditação, Sono e Saúde Mental (**Sabedoria**)
  - 🎭 **Bardo**: Foco em Socialização, Idiomas e Criatividade (**Carisma**)
- **Missões Diárias e Progressão de RPG**: Conclua hábitos diários para ganhar XP e ouro, subir de nível, desbloquear conquistas e aparecer no ranking.
- **Taverna e aliados**: Converse em tempo real, veja quem está online, abra o perfil de outro herói e adicione ou remova amigos.
- **Desafios entre heróis**: Envie uma missão para outro jogador. Quem recebe ganha XP e ouro ao concluir.
- **Mesa da guilda**: o mestre cria contas, muda o papel e exclui heróis. O moderador vê a lista e apaga mensagens da Taverna. O convidado só observa o ranking e a Taverna.
- **Exemplos de missão**: a tela oferece três hábitos por classe, do menor para o mais longo. A pessoa escolhe qual adicionar. Isso não é um módulo de IA.

---

## 🚀 Instruções de Execução

### Pré-requisitos
- [Docker](https://www.docker.com/) e [Docker Compose](https://docs.docker.com/compose/)

### Configuração
Copie `.env.example` para `.env` e configure todos os valores obrigatórios. Gere segredos fortes localmente; valores hexadecimais evitam caracteres que precisariam de escape na URL do banco:

```bash
cp .env.example .env
openssl rand -hex 24  # use a saída em POSTGRES_PASSWORD
openssl rand -hex 32  # use a saída em SECRET_KEY
```

Defina também `ADMIN_EMAIL`, `ADMIN_USERNAME` e `ADMIN_PASSWORD`. A senha deve ter pelo menos 12 caracteres, uma letra maiúscula, um número e um símbolo, e no máximo 72 bytes UTF-8. O `.env` não deve ser compartilhado nem enviado ao Git. O Compose monta `DATABASE_URL` usando o serviço interno `postgres`.

Para enviar e-mails de confirmação, preencha `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD` e `SMTP_FROM`. O envio usa STARTTLS. Sem SMTP, exportações são registradas localmente, mas nenhum e-mail é enviado; a resposta na tela confirma a exclusão da conta.

### Implantação com Makefile (Padrão 42)
Siga o padrão clássico da 42 utilizando o `Makefile` na raiz do repositório:

```bash
# Para compilar e subir a aplicação em segundo plano:
make

# Ou explicitamente:
make up
```

### Regras Principais do Makefile:
- `make` ou `make up`: Compila as imagens Docker e inicia todos os contêineres em HTTPS em segundo plano (`-d`).
- `make down`: Para os contêineres mantendo os dados persistidos.
- `make status`: Exibe o estado e portas de todos os contêineres rodando.
- `make logs`: Exibe os logs unificados em tempo real.
- `make clean`: Para os contêineres e remove os volumes.
- `make fclean`: Limpeza profunda. Apaga todos os contêineres, volumes e imagens Docker.
- `make re`: Executa `fclean` e reconstrói todo o ambiente do zero.

A aplicação iniciará todos os serviços em contêineres:
- **Proxy Nginx**: `https://localhost` (porta 443; HTTP redireciona para HTTPS)
- **Frontend (React)**: servido pelo Nginx, sem porta de host separada
- **Backend (FastAPI + WebSockets)**: acesso interno pelo Nginx via HTTPS
- **Banco de Dados PostgreSQL**: acesso interno apenas pelo backend

As portas do proxy estão vinculadas a `127.0.0.1`; os serviços de backend e banco não publicam portas no host. Um certificado local é gerado na primeira inicialização. O navegador pode avisar que ele não é confiável; essa configuração é para desenvolvimento local, não para implantação pública.

---

## 🛠️ Tecnologias e Escolhas Arquiteturais

- **Frontend**: React 18 em JavaScript, Vite, CSS próprio e ícones Lucide. O cliente usa `fetch` e o WebSocket nativo.
- **Backend**: Python 3.11, FastAPI e WebSockets nativos. Senhas com bcrypt, sessão com JWT.
- **Banco de Dados**: PostgreSQL 15 com SQLAlchemy. As relações ficam no código em `backend/models.py`.
- **Proxy e Segurança**: Nginx termina HTTPS e encaminha `/api` e `/ws` ao backend por HTTPS com validação do certificado interno.
- **DevOps**: Docker Compose sobe tudo com `make`. Segredos ficam no `.env`; `make clean` remove os volumes do projeto e seus dados.

---

## 🗄️ Resumo do Esquema do Banco de Dados

O banco de dados utiliza PostgreSQL via SQLAlchemy:
- **User**: e-mail, senha com hash, papel (`admin`, `moderator`, `user` ou `guest`), classe, nível, XP, ouro e atributos.
- **Habit**: título, categoria, dificuldade, ofensiva e data da última conclusão. Pertence a um usuário.
- **Friendship**: liga dois usuários. Adicionar um aliado cria o vínculo nos dois sentidos.
- **ChatMessage**: mensagens da taverna, ligadas ao autor.
- **Notification**: criação, atualização e exclusão feitas pelo usuário.
- **Achievement** e **UserAchievement**: conquistas desbloqueadas.
- **Challenge**: desafio enviado de um herói para outro.
- **EmailLog**: confirmação de exportação e o estado de entrega correspondente. Os registros associados são removidos com a conta.
- **LedgerEntry**: cada missão concluída (XP) e cada gasto ou devolução de ouro. Pertence a um usuário.

---

## 🏆 Matriz de Módulos e Cálculo de Pontos (Total: 16 Pontos)

1. **Frameworks no frontend e no backend** (Major - 2 pts): React e FastAPI.
2. **WebSockets** (Major - 2 pts): presença online, taverna e desafios em tempo real. A conexão e a desconexão atualizam a lista de heróis.
3. **Interação entre usuários** (Major - 2 pts): chat persistido, perfil público e lista de amigos com adicionar e remover.
4. **Gestão de usuários** (Major - 2 pts): editar a bio, enviar um avatar (PNG, JPEG ou WebP, até 2 MB) ou manter o retrato padrão com a inicial, ver amigos online e abrir a ficha do herói.
5. **ORM** (Minor - 1 pt): SQLAlchemy.
6. **Gamificação** (Minor - 1 pt): XP e nível, conquistas e ranking. Os três ficam no banco e aparecem na interface.
7. **Notificações** (Minor - 1 pt): criar, atualizar e excluir missão, perfil, avatar, amigo, mensagem ou desafio gera uma notificação.
8. **GDPR** (Minor - 1 pt): exportar JSON, excluir a conta digitando EXCLUIR e enviar e-mails de confirmação quando SMTP estiver configurado. Sem SMTP, a exportação é registrada localmente e a exclusão é confirmada na tela.
9. **Sistema de design** (Minor - 1 pt): paleta em `frontend/src/index.css`, tipografia Cinzel e Inter, ícones Lucide, e 10 componentes em `frontend/src/design/system.jsx`: Button, Card, Field, Badge, Avatar, ProgressBar, Modal, Pill, Stat e EmptyState.
10. **PWA** (Minor - 1 pt): `manifest.json`, ícones 192 e 512, e `sw.js`. O app pode ser instalado e a interface abre offline depois da primeira visita.
11. **Permissões avançadas** (Major - 2 pts): quatro papéis (mestre, moderador, herói e convidado). O mestre cria, edita e exclui contas. O moderador lista contas e apaga mensagens. O convidado só lê o ranking e a Taverna. A tela muda com o papel.

Total: 16 pontos. A exigência do sujeito é 14. Os 2 extras são uma reserva se algum módulo for recusado.

Na primeira subida, o Compose cria a conta administrativa usando `ADMIN_EMAIL`, `ADMIN_USERNAME` e `ADMIN_PASSWORD` definidos no `.env`. Essa conta não recebe credenciais padrão.

---

## 👥 Equipe

Preencher esta seção com as funções e contribuições confirmadas pela equipe antes da avaliação. Registre somente trabalho que cada integrante consiga explicar e vincule os PRs ou commits correspondentes.

| Login | Papel acordado pela equipe | Contribuição confirmada e PRs/commits |
| --- | --- | --- |
| aarie-c2 |  |  |
| elianmik |  |  |
| dydaniel |  |  |
| nade-lim |  |  |
| brnascim |  |  |

## 📋 Organização

Completar também os papéis obrigatórios da equipe e a pessoa responsável por apresentar cada módulo, de acordo com o sujeito e com o trabalho efetivamente realizado.

---

## 📚 Recursos e Uso de IA

- **Documentação**: [React Docs](https://react.dev/), [FastAPI Docs](https://fastapi.tiangolo.com/), [SQLAlchemy Docs](https://docs.sqlalchemy.org/), [Docker Docs](https://docs.docker.com/).
- **Uso de Ferramentas de IA**: um assistente de código ajudou a ligar o frontend ao backend, a persistir hábitos, amigos, chat, XP, notificações e a exportação de dados. O código foi revisado no repositório.
