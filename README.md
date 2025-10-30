# 🏢 Plataforma de Inovação Aberta Corporativa
<img src="./src/assets/co.inova.png" alt="Image" height="150" style="display: block; margin: 40px auto;">

## 🧠 Sobre:
>Plataforma web de inovação aberta voltada para corporações, com foco na
gestão de desafios, captação de ideias e conexão com startups. A plataforma segui um funil estruturado de inovação e permitir o atendimento a
múltiplas empresas.

## ⚙️ Funcionalidades principais:

- **Cadastro e gestão de empresas e startups**
- **Convite de cadastro de usuários por email**
- **Cadastro de desafios**
- **Funil de Inovação para organização de ideias de um desafios**
- **Workflow de conexão com startups**
- **Área administrativa com dashboards e indicadores**

## 👨‍💻 Tecnologias utilizadas:

- **NestJs / NodeJs**
- **PostgreSQL / Prisma (ORM)**
- **Swagger / Class-Validator**
- **Bcrypt / JWT**
- **Docker-compose**

## 📋 Pré-Requisitos:

- Antes de começar, você precisa ter instalado:
- **[Node.js](https://nodejs.org/)**

- **[Docker Desktop](https://www.docker.com/products/docker-desktop/)**

---

- [Tutorial Node.Js](https://www.youtube.com/watch?v=-jft_9PlffQ)

- [Tutorial Docker](https://www.youtube.com/watch?v=WrV5N28Uh0o)

## 📦 Instalação:

**Iniciar o Projeto:**

- Clone este repositório no git bash.

```bash
git clone https://github.com/Amontada-Valley-Codes/plataforma-de-inovacao-aberta-corporativa-Squad01-BackEnd.git
```

- Execute no terminal.

```bash
npm i
```

## 👨‍💻 Uso

- Para configurar o ambiente de desenvolvimento e executar o projeto localmente, acesse o [Tutorial](./tutorial.md)


## 🧰 Estrutura do Projeto

```bash 
src/
 ┣ auth/          # Autenticação e segurança (JWT + BCRYPT)
 ┣ challenge/     # Gestão de desafios
 ┣ comments/      # Gestão de comentários
 ┣ companies/     # Gestão de empresas
 ┣ connections/   # Conexão entre Startup e Empresas
 ┣ evaluations/   # Avaliação de Ideias
 ┣ idea/          # Gestão de Ideias
 ┣ invitations/   # Envio de Cadastro dos membros da empresa
 ┣ poc/           # Gestão da POC
 ┣ prisma/        # Configurações e migrações do Prisma
 ┣ scripts/       # Scripts de cadastro do admin e startups
 ┣ startup/       # Gestão de startups
 ┣ user/          # Gestão de usuários
 ┣ app.module.ts
 ┗ main.ts        # Ponto de entrada da aplicação

```

## 👥 Equipe

| [<img src="https://avatars.githubusercontent.com/u/189528881?v=4"><br><strong>Amaral Neto</strong>](https://github.com/amaralneto10) | [<img src="https://avatars.githubusercontent.com/u/197404558?v=4"><br><strong>Bianca Lucas</strong>](https://github.com/bianca-lucas) | [<img src="https://avatars.githubusercontent.com/u/206602577?v=4"><br><strong>Felipe Carneiro</strong>](https://github.com/felipechaves10) | [<img src="https://avatars.githubusercontent.com/u/206603036?s=400&u=7b60aec9f3fb45a4cc5ddb653cc070bc1f20b869&v=4"><br><strong>Pedro Henrique</strong>](https://github.com/PedroMoreno07) |
| :----------------------------------------------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |