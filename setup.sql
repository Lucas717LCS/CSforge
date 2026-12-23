-- =====================================================================
-- CSForge - Banco de dados do site (Supabase)
-- Autor: Lucas da Conceição
-- Cole este arquivo inteiro no SQL Editor do Supabase e clique em RUN.
-- Pode rodar mais de uma vez sem problema.
-- =====================================================================

-- ---------- PERFIS DOS CLIENTES ----------
create table if not exists public.profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  nome       text,
  email      text,
  criado_em  timestamptz not null default now()
);

-- cria o perfil automaticamente quando o cliente se cadastra
create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, nome, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'nome', split_part(new.email,'@',1)), new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- PROJETOS (catálogo exibido só para quem está logado) ----------
create table if not exists public.projetos (
  id         uuid primary key default gen_random_uuid(),
  nome       text not null unique,
  categoria  text,
  status     text,
  icone      text default '🧩',
  descricao  text,
  tags       text[] not null default '{}',
  url        text,
  ordem      int  not null default 0,
  ativo      boolean not null default true,
  criado_em  timestamptz not null default now()
);

-- ---------- INTERESSES (quem clicou em "Tenho interesse") ----------
create table if not exists public.leads (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  projeto    text not null,
  criado_em  timestamptz not null default now()
);

-- ---------- SEGURANÇA (RLS) ----------
alter table public.profiles enable row level security;
alter table public.projetos enable row level security;
alter table public.leads    enable row level security;

drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own on public.profiles for select to authenticated using (id = auth.uid());
drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- só quem está logado enxerga os projetos (e os links deles)
drop policy if exists projetos_select_logado on public.projetos;
create policy projetos_select_logado on public.projetos for select to authenticated using (ativo);

-- o cliente só registra interesse em nome dele e vê apenas os próprios
drop policy if exists leads_insert_own on public.leads;
create policy leads_insert_own on public.leads for insert to authenticated with check (user_id = auth.uid());
drop policy if exists leads_select_own on public.leads;
create policy leads_select_own on public.leads for select to authenticated using (user_id = auth.uid());

-- ---------- PROJETOS INICIAIS ----------
insert into public.projetos (nome, categoria, status, icone, descricao, tags, url, ordem) values
 ('CISIA', 'Plataforma educacional', 'Em desenvolvimento', '🎓',
  'Plataforma colaborativa de perguntas e respostas para estudantes, com assistente de IA, gamificação, ranking, chat entre perfis e moderação.',
  array['Supabase','Realtime','IA','Gamificação'], null, 1),
 ('AgendaFácil', 'Agendamento online', 'Disponível para venda', '📅',
  'Sistema de agendamento white-label para barbearias, clínicas e estúdios, com página pública do cliente e confirmação por WhatsApp.',
  array['Supabase','White-label','WhatsApp'], null, 2),
 ('Portfólio Lucas da Conceição', 'Portfólio interativo', 'Concluído', '🚀',
  'Portfólio pessoal com partículas 3D que mudam de forma e reagem ao mouse, esfera de tecnologias, terminal interativo, paleta de comandos (Ctrl+K) e PWA instalável.',
  array['Three.js','WebGL','PWA','JavaScript'], null, 3),
 ('ForgeMenu', 'Cardápio digital', 'Disponível para venda', '🍔',
  'Cardápio digital com QR Code, Pix e painel de pedidos em tempo real com alerta sonoro, relatórios e QR por mesa. Funciona em modo demonstração ou com Supabase.',
  array['Supabase','Realtime','Pix','PWA'], 'https://forgemenu.vercel.app/', 4),
 ('ForgeDay', 'Rotina e produtividade', 'Disponível para venda', '✅',
  'App de rotina com agenda, tarefas, hábitos com sequência e foco Pomodoro. Instalável no celular (PWA) e funciona offline.',
  array['PWA','Offline','JavaScript'], 'https://forgeday-ruby.vercel.app/', 5),
 ('ForgeCRM', 'Funil de vendas e clientes', 'Disponível para venda', '🧲',
  'Mini CRM com funil de vendas em kanban, cadastro de clientes, histórico de interações, follow-ups e painel de resultados.',
  array['PWA','Kanban','Offline','JavaScript'], null, 6),
 ('ForgeRush', 'Jogo web 3D', 'Disponível para venda', '🎮',
  'Jogo arcade 3D neon em Three.js: corredor infinito com obstáculos, power-ups, ranking e controles por teclado ou toque. Instalável (PWA) e funciona offline.',
  array['Three.js','WebGL','PWA','JavaScript'], null, 7)
on conflict (nome) do nothing;

-- Se o ForgeMenu já estava cadastrado, garante o link dele:
update public.projetos set url = 'https://forgemenu.vercel.app/' where nome = 'ForgeMenu' and (url is null or url = '');

-- Para ver seus dados depois:
--   Table Editor > profiles  (clientes cadastrados)
--   Table Editor > leads     (interesses por projeto)
--   Table Editor > projetos  (edite aqui; ao colocar a coluna "url" o botão "Acessar projeto" aparece)
