
# ♻️ EcoColeta API

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Swagger](https://img.shields.io/badge/Swagger-85EA2D?style=for-the-badge&logo=swagger&logoColor=black)

## 📖 Sobre o projeto

O EcoColeta é uma aplicação web para gerenciar usuários, pontos de coleta, materiais recicláveis e solicitações de coleta seletiva. A Sprint 1 implementou a API REST em Express com SQLite. A Sprint 2 adicionou a interface em React e Vite, que consulta e grava dados na mesma API.

O projeto foi desenvolvido como atividade acadêmica de Back-end, tendo como base os Objetivos de Desenvolvimento Sustentável (ODS) da Organização das Nações Unidas (ONU).

## 🌎 ODS 11 – Cidades e Comunidades Sustentáveis

### Problema identificado

A falta de informações sobre pontos de coleta e o descarte inadequado de resíduos recicláveis contribuem para a poluição ambiental e dificultam a construção de cidades sustentáveis.

### Solução proposta

Desenvolver uma API que permita organizar informações sobre pontos de coleta, cadastrar materiais recicláveis e gerenciar solicitações de coleta, incentivando práticas sustentáveis e o descarte correto de resíduos.

## 🎯 Objetivos

- Incentivar a reciclagem e a coleta seletiva.
- Facilitar o acesso a informações sobre pontos de coleta.
- Organizar o gerenciamento de materiais recicláveis.
- Permitir o acompanhamento de solicitações de coleta.
- Contribuir para a sustentabilidade urbana.

## 🚀 Funcionalidades

- Cadastro de usuários.
- Consulta, atualização e exclusão de usuários.
- Gerenciamento de pontos de coleta.
- Cadastro e gerenciamento de materiais recicláveis.
- Criação de solicitações de coleta.
- Atualização do status das solicitações.
- Armazenamento persistente de dados.
- Validação de informações obrigatórias.
- Documentação da API com Swagger.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| Node.js | Ambiente de execução |
| JavaScript | Linguagem de programação |
| React e Vite | Interface e compilação do Front-End |
| Express | Desenvolvimento da API REST |
| SQLite | Banco de dados |
| Better SQLite3 | Integração com o banco |
| Swagger | Documentação da API |
| Dotenv | Variáveis de ambiente |
| CORS | Configuração de acesso |
| Nodemon | Desenvolvimento |
| Git e GitHub | Controle de versão |

## 📁 Estrutura do projeto

```text
ecocoleta-api/
├── frontend/          # Interface React
│   └── src/           # Páginas, componentes e integração HTTP
├── src/               # API Express
│   ├── database/
│   │   └── database.js
│   ├── routes/
│   │   ├── usuarios.js
│   │   ├── pontos.js
│   │   ├── materiais.js
│   │   └── solicitacoes.js
│   ├── swagger.js
│   └── server.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Instalação e execução

### Pré-requisitos

- Node.js compatível com as dependências (recomendado: 22.12 ou superior na linha 22 LTS).
- NPM.
- Git.

### 1. Clonar o repositório

```bash
git clone https://github.com/matheusdossantos0669/ecocoleta-api.git
```

### 2. Acessar a pasta

```bash
cd ecocoleta-api
```

### 3. Instalar as dependências

```bash
npm ci
```

### 4. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
PORT=3000
```

### 5. Executar a aplicação

Modo de desenvolvimento:

```bash
npm run dev
```

Modo normal:

```bash
npm start
```

O servidor estará disponível em:

http://localhost:3000

O banco de dados SQLite será criado automaticamente durante a inicialização da aplicação.

## Interface web da Sprint 2

Com a API em execução, abra um segundo terminal na raiz do repositório:

```bash
cd frontend
npm ci
npm run dev
```

Abra http://localhost:5173. A interface usa http://localhost:3000 por padrão. Se alterar a porta da API, copie `frontend/.env.example` para `frontend/.env`, ajuste `VITE_API_URL` e reinicie o Vite. A configuração também é usada ao compilar a interface.

| Tela | Operações disponíveis |
|---|---|
| Visão geral | Totais dos quatro cadastros, solicitações recentes e contagem por status |
| Usuários, pontos de coleta e materiais | Listar, cadastrar, editar e excluir |
| Solicitações | Listar, cadastrar, atualizar status e excluir |
| Sobre | Apresentação do projeto e relação com o ODS 11 |

### Como verificar a integração

1. Cadastre um usuário com e-mail de teste, um ponto e um material. Edite os três e atualize a página para verificar a persistência.
2. Crie uma solicitação escolhendo os três registros e informando uma quantidade positiva. Confira a nova solicitação e os totais na visão geral.
3. Atualize o status da solicitação para **Concluída**. Confira a mudança na lista e na contagem por status.
4. Tente excluir um registro vinculado e confira a mensagem da API. Exclua a solicitação e depois os registros de teste.
5. Pare a API, confira a mensagem de conexão na interface, inicie a API e use **Tentar novamente**.
6. Abra as telas em uma janela estreita e confira a navegação, os formulários e a rolagem horizontal das tabelas.

Na pasta `frontend`, use `npm run build` para compilar a interface e `npm run preview` para conferir a compilação localmente com a API em execução.


## 📚 Endpoints da API

### Rota principal

| Método | Endpoint | Descrição |
|---|---|---|
| GET | / | Informações da API |

### Usuários

| Método | Endpoint | Descrição |
|---|---|---|
| GET | /usuarios | Listar usuários |
| GET | /usuarios/:id | Buscar usuário |
| POST | /usuarios | Cadastrar usuário |
| PUT | /usuarios/:id | Atualizar usuário |
| DELETE | /usuarios/:id | Excluir usuário |

### Pontos de coleta

| Método | Endpoint | Descrição |
|---|---|---|
| GET | /pontos-coleta | Listar pontos |
| GET | /pontos-coleta/:id | Buscar ponto |
| POST | /pontos-coleta | Cadastrar ponto |
| PUT | /pontos-coleta/:id | Atualizar ponto |
| DELETE | /pontos-coleta/:id | Excluir ponto |

### Materiais recicláveis

| Método | Endpoint | Descrição |
|---|---|---|
| GET | /materiais | Listar materiais |
| POST | /materiais | Cadastrar material |
| PUT | /materiais/:id | Atualizar material |
| DELETE | /materiais/:id | Excluir material |

### Solicitações de coleta

| Método | Endpoint | Descrição |
|---|---|---|
| GET | /solicitacoes | Listar solicitações |
| POST | /solicitacoes | Criar solicitação |
| PATCH | /solicitacoes/:id | Atualizar status |
| DELETE | /solicitacoes/:id | Excluir solicitação |

## 🧪 Exemplos de requisições

As requisições POST, PUT e PATCH devem utilizar o cabeçalho:

```text
Content-Type: application/json
```

### Cadastrar usuário

POST /usuarios

```json
{
  "nome": "Usuario Teste",
  "email": "usuario@example.com",
  "telefone": "66900000000"
}
```

### Cadastrar ponto de coleta

POST /pontos-coleta

```json
{
  "nome": "EcoPonto Central",
  "endereco": "Rua Principal, 100",
  "cidade": "Rondonópolis",
  "responsavel": "Responsavel Teste"
}
```

### Cadastrar material

POST /materiais

```json
{
  "nome": "Plástico",
  "descricao": "Garrafas e embalagens plásticas"
}
```

### Criar solicitação

POST /solicitacoes

```json
{
  "usuario_id": 1,
  "ponto_id": 1,
  "material_id": 1,
  "quantidade": 5
}
```

Os IDs informados devem corresponder a registros existentes no banco de dados.

### Atualizar status

PATCH /solicitacoes/1

```json
{
  "status": "Concluída"
}
```

## 📋 Status das solicitações

- Pendente
- Em andamento
- Concluída
- Cancelada

## 📊 Códigos de resposta HTTP

| Código | Descrição |
|---|---|
| 200 | Requisição realizada com sucesso |
| 201 | Registro criado com sucesso |
| 400 | Dados inválidos ou incorretos |
| 404 | Registro ou rota não encontrada |
| 409 | Conflito de informações |
| 500 | Erro interno do servidor |

## 🗄️ Banco de dados

O projeto utiliza SQLite para armazenamento das informações.

O banco de dados é composto por quatro tabelas:

- usuarios
- pontos_coleta
- materiais
- solicitacoes

A tabela de solicitações possui relacionamentos com as tabelas de usuários, pontos de coleta e materiais recicláveis por meio de chaves estrangeiras.

## 📑 Documentação Swagger

A interface Swagger está disponível após iniciar o servidor:

http://localhost:3000/api-docs

A documentação dos endpoints está em desenvolvimento.

As requisições também podem ser realizadas utilizando o Postman.

## 🔒 Segurança e privacidade

O projeto utiliza consultas SQL parametrizadas e validações básicas de entrada.

Os arquivos de configuração local, banco de dados e dependências são ignorados pelo Git.

Esta é uma API acadêmica, destinada ao aprendizado e à execução local. Ainda não possui autenticação e autorização de usuários, portanto não deve ser utilizada em produção com dados pessoais reais.

## 🔮 Melhorias futuras

- Implementação de autenticação JWT.
- Integração com mapas e geolocalização.
- Filtros de busca por cidade e material.
- Notificações de solicitações.
- Testes automatizados.
- Hospedagem da API em nuvem.

## 👨‍💻 Autor

**Matheus dos Santos Silva**

GitHub: https://github.com/matheusdossantos0669

## 🎓 Finalidade acadêmica

Projeto desenvolvido para a atividade de Back-end — API, com foco no ODS 11: Cidades e Comunidades Sustentáveis.

---

♻️ Tecnologia e sustentabilidade para construir cidades melhores.
