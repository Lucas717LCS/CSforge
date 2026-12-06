# Configurar o Supabase (login real) no site da CSForge

**Autor:** Lucas da Conceição

## 1. Criar o projeto
1. Entre em supabase.com e crie uma conta (pode ser com o GitHub).
2. Clique em **New project**, dê o nome `csforge`, crie uma senha do banco (guarde) e escolha a região **South America (São Paulo)**.
3. Aguarde 1 a 2 minutos até o projeto ficar pronto.

## 2. Criar as tabelas
1. No menu da esquerda, abra **SQL Editor** > **New query**.
2. Cole todo o conteúdo do arquivo `setup.sql` e clique em **Run**.
3. Deve aparecer "Success". Isso cria: perfis dos clientes, catálogo de projetos (já com CISIA e AgendaFácil), registro de interesses e as regras de segurança.

## 3. Ligar o site ao Supabase
1. Vá em **Project Settings** (engrenagem) > **API**.
2. Copie a **Project URL** e a chave **anon public**.
3. Cole no `config.js`:
   ```js
   supabaseUrl: 'https://xxxxx.supabase.co',
   supabaseKey: 'eyJhbGciOi...',
   ```
   A chave *anon* é pública por natureza e pode ficar no site. **Nunca** use a `service_role`.

## 4. Configurar o login
1. **Authentication > Providers > Email**: mantenha ativo.
   - Para o cliente entrar logo após criar a conta, desative **Confirm email**.
   - Se deixar ativo, ele recebe um e-mail para confirmar antes de entrar (mais seguro contra contas falsas).
2. **Authentication > URL Configuration**: em **Site URL** coloque o endereço do seu site no Vercel (ex.: `https://csforge.vercel.app`).

## 5. Colocar o link do CISIA (e de outros projetos)
Abra **Table Editor > projetos**, edite a linha do CISIA e preencha a coluna `url`. O botão "Acessar projeto" aparece sozinho para quem estiver logado, sem precisar subir o site de novo.

Para adicionar um projeto novo, clique em **Insert row** na mesma tabela. Campos: nome, categoria, status, icone (um emoji), descricao, tags (lista), url, ordem.

> Dica de segurança: deixe o `url` só no banco, não no `config.js`. Assim o link só aparece para quem fez login.

## 6. Acompanhar os clientes
- **Table Editor > profiles**: quem se cadastrou.
- **Table Editor > leads**: quem clicou em "Tenho interesse" e em qual projeto. É uma lista de contatos quentes para você chamar.
- **Authentication > Users**: a lista completa de contas.

## 7. Testar
Abra o site, crie uma conta de teste, confira se o projeto aparece e se a conta surge em `profiles`.
Se o aviso "Modo demonstração" ainda aparece no formulário, a URL ou a chave não foram lidas: confira o `config.js`.
