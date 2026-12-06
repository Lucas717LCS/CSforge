# Site da CSForge

Portal da empresa com hero 3D, cadastro/login de clientes, catálogo de projetos (CISIA, AgendaFácil...), sobre o fundador e contato.

**Autor:** Lucas da Conceição

## 1. O que trocar (tudo em `config.js`)

| Campo | O que é |
|---|---|
| `email` | seu e-mail de contato |
| `whatsapp` | DDI+DDD+número, só dígitos. Ex.: `5514999999999` |
| `sobre` | texto de apresentação |
| `projetos` | lista de projetos; para o CISIA, preencha `url` com o link dele no ar |
| `supabaseUrl` / `supabaseKey` | login de verdade (veja o passo 2) |

Imagens: `logo-mark.png` (logo), `foto.jpg` (sua foto), `logo-full.png` (logo completo com o nome).

## 2. Login e cadastro de verdade (Supabase)

O passo a passo completo, com o SQL pronto, está em `LEIA-ME-SUPABASE.md`. Resumo:

Sem configurar nada, o site roda em **modo demonstração**: as contas ficam só no navegador de quem testa (ótimo para visualizar, mas não serve para clientes reais).

1. Crie um projeto grátis em supabase.com.
2. Em **Project Settings > API**, copie a *Project URL* e a *anon public key* para `supabaseUrl` e `supabaseKey` no `config.js`.
3. Em **Authentication > Providers > Email**, deixe o e-mail ativo. Se quiser que o cliente entre logo após o cadastro, desative "Confirm email".
4. Em **Authentication > URL Configuration**, coloque o endereço do seu site no Vercel.

## 3. Publicar no Vercel

1. Suba esta pasta para um repositório no GitHub.
2. No Vercel: **Add New > Project**, escolha o repositório e clique em **Deploy** (não precisa de build, é site estático).
3. Para testar antes, abra a pasta no VS Code com Live Server.

## 4. Adicionar um novo projeto

Copie um bloco dentro de `projetos` no `config.js`, mude nome, descrição, tags e `url`, e envie ao GitHub. O Vercel atualiza sozinho.
