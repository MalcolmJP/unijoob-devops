# Unijoob · site da academia

Site para a Unijoob, academia de formação em Benfica, Luanda. Hoje as inscrições chegam por mensagens privadas no Instagram; este site organiza-as.

- **Página pública (`/`)**: cursos, como te inscreves, próximas turmas, perguntas frequentes e um formulário de pré-inscrição.
- **Painel da academia (`/admin`)**: login com palavra-passe, lista de pré-inscrições com estado (nova, contactada, inscrita) e gestão de cursos.

> Protótipo académico. Não é o site oficial da Unijoob.

## Tecnologias

| Camada | Tecnologia |
|---|---|
| Frontend | React 18 + Vite, Tailwind CSS 4, ícones Lucide, React Router |
| Backend | Node.js + Express |
| Base de dados | SQLite (módulo `node:sqlite`, já incluído no Node.js 22) |

## Como correr

Precisas do Node.js 22.13 ou mais recente.

```bash
npm install
```

Cria o ficheiro `.env` a partir de `.env.example` e escolhe a palavra-passe do painel (`ADMIN_PASSWORD`).

**Enquanto desenvolves** (React em 5173 e API em 3000, com recarregamento automático):

```bash
npm run dev
```

Abre http://localhost:5173 e http://localhost:5173/admin.

**Na apresentação** (tudo num só servidor, funciona sem internet):

```bash
npm run build
npm start
```

Abre http://localhost:3000 e http://localhost:3000/admin.

Para começar com a base de dados limpa, pára o servidor e apaga `data/unijoob.db`. No arranque seguinte, os cursos iniciais voltam a ser criados.

## Estrutura

```text
server/
  index.js          arranca o Express, serve a API e o site compilado
  db.js             cria a base de dados e as tabelas
  seed.js           cursos iniciais
  auth.js           login do painel e chaves de acesso
  validation.js     regras de validação
  routes/public.js  GET /api/courses, POST /api/registrations
  routes/admin.js   login, pré-inscrições e cursos (protegido)
src/
  brand.js          nome, morada, Instagram, WhatsApp e fotos
  api.js            chamadas ao backend
  format.js         datas, kwanzas e telefones
  pages/            Landing.jsx (site) e Admin.jsx (painel)
  components/       uma peça por secção; admin/ tem as do painel
data/unijoob.db     base de dados (criada sozinha, fora do Git)
```

## API

| Método | Rota | Acesso | O que faz |
|---|---|---|---|
| GET | `/api/courses` | Público | Cursos visíveis |
| POST | `/api/registrations` | Público | Guarda uma pré-inscrição (valida nome, telefone angolano e curso) |
| POST | `/api/admin/login` | Público | Confirma a palavra-passe e devolve uma chave de acesso |
| POST | `/api/admin/logout` | Painel | Termina a sessão |
| GET | `/api/admin/registrations` | Painel | Todas as pré-inscrições |
| PATCH | `/api/admin/registrations/:id` | Painel | Muda o estado |
| GET | `/api/admin/courses` | Painel | Todos os cursos, incluindo os escondidos |
| POST | `/api/admin/courses` | Painel | Cria um curso |
| PUT | `/api/admin/courses/:id` | Painel | Edita, mostra ou esconde um curso |
| DELETE | `/api/admin/courses/:id` | Painel | Elimina um curso sem pré-inscrições (com pré-inscrições responde 409 e sugere escondê-lo) |

## Base de dados

- **`courses`**: `id`, `name`, `description`, `duration`, `schedule`, `start_date`, `registration_fee` (Kz), `image_url`, `visible`, `created_at`
- **`registrations`**: `id`, `name`, `phone`, `course_id` → `courses.id`, `message`, `status` (`nova`, `contactada`, `inscrita`), `created_at`

Um curso só pode ser eliminado se não tiver pré-inscrições. Os outros escondem-se, o que mantém as pré-inscrições ligadas a eles.

## Trocar a marca ou as fotos

Está tudo em `src/brand.js`:

- **Fotos**: as actuais estão em `public/images/` e foram recortadas de publicações da página da Unijoob no Facebook, sem o texto das publicações. Para trocar, põe outro ficheiro na pasta e muda o caminho em `brand.js`. A foto de cada curso muda-se no painel, no campo "Link da imagem".
- **WhatsApp**: o número em `whatsapp` é o que aparece na capa do Facebook da Unijoob (+244 922 228 655). Se o apagares, os botões abrem as mensagens do Instagram.
- **Outra academia**: muda o nome, a morada, o Instagram e as fotos. O logótipo está em `src/components/Logo.jsx`.
