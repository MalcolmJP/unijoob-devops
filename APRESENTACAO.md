# Guia da apresentação

## Antes de entrar na sala

1. Corre `npm run build` e depois `npm start`.
2. Abre dois separadores: `http://localhost:3000` (site) e `http://localhost:3000/admin` (painel). Entra no painel.
3. Se quiseres a base de dados vazia, pára o servidor, apaga `data/unijoob.db` e volta a correr `npm start`.
4. Opcional: abre `data/unijoob.db` no **DB Browser for SQLite** para mostrar os registos a aparecer.

## Estrutura (5 a 7 minutos)

| Parte | Tempo | O que dizer |
|---|---|---|
| Problema | 1 min | A Unijoob, uma academia em Luanda, só tem Instagram. As inscrições chegam por mensagem privada ("envia o teu nome e contacto"), sem registo nem organização. |
| Solução | 1 min | Um site com pré-inscrição e um painel onde a academia vê e acompanha cada pedido. |
| Demonstração | 3 min | O percurso abaixo. |
| Arquitectura | 1 min | React → Express → SQLite (diagrama abaixo). |
| Próximos passos | 30 s | Pagamento da inscrição, verificação de certificados, notificações. |

## Demonstração (percurso)

1. **Site**: mostra o topo, os cursos (vêm da base de dados) e as próximas turmas.
2. **Erro de propósito**: carrega em "Quero inscrever-me" com o formulário vazio. Aparecem os erros.
3. **Pré-inscrição**: preenche nome, telefone (9 dígitos a começar por 9) e curso. Aparece "Pré-inscrição enviada".
4. **Painel**: actualiza a lista. O pedido aparece como "Nova". Mostra o botão do WhatsApp e muda o estado para "Contactada".
5. **Cursos**: no separador Cursos, esconde um curso e mostra que desaparece do site.

## Arquitectura (para desenhar ou mostrar)

```text
Navegador (React)
   │  pedidos HTTP com JSON (fetch)
   ▼
Servidor Node.js + Express
   │  valida os dados, confirma a sessão do painel
   ▼
SQLite (data/unijoob.db): tabelas courses e registrations
```

## Guião curto em inglês

> "Unijoob is a vocational training academy in Luanda, Angola. Today it only has an Instagram page, and people sign up by sending a private message with their name and phone number. Nothing is recorded or organised. I built a full-stack website: visitors see the courses and send a pre-registration, and the academy manages every request in an admin panel. The frontend is React, the backend is Node.js with Express, and the data is stored in SQLite."

## Perguntas prováveis

**Why SQLite and not MySQL or MongoDB?**
It is a real relational database stored in one file, with no server to install. For one academy it is enough, and the same SQL tables would move to PostgreSQL or MySQL if the site grew.

**How is the admin panel protected?**
The password lives in the `.env` file, not in the code. The server compares it in constant time and returns a random 64-character token. Every admin route checks that token, and logout deletes it.

**How do you validate the data?**
Twice. The browser checks the fields to give quick feedback, and the server checks everything again, because a user could bypass the browser. Phone numbers must be Angolan: 9 digits starting with 9, with or without +244.

**How do you prevent SQL injection?**
Every query uses parameters (`?`), so user input is never pasted into the SQL text.

**What happens to registrations if a course is removed?**
A course can only be deleted while it has no registrations; the server checks this and answers 409 otherwise. A course with registrations is hidden instead (soft delete): it disappears from the site but its registrations stay linked in the database through the foreign key `course_id`.

**Is this the official Unijoob site?**
No, it is an academic prototype based on their public Instagram. The brand lives in one file (`src/brand.js`), so it can be handed to the academy or adapted to another one.

**How would you deploy it?**
Build the React app, run the Express server on a small VPS or a service like Render, keep the database file on persistent storage, and serve it over HTTPS.

**What would you add next?**
Paying the registration fee with Multicaixa Express, certificate verification by code, and automatic WhatsApp or SMS messages when a status changes.
