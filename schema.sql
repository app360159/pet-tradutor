-- ============================================================
-- Pet Tradutor v5.1 LIMPO — schema do Supabase
-- Como usar: Supabase > SQL Editor > New query > cole TUDO > Run
-- Pode rodar de novo sem apagar os dados (usa IF NOT EXISTS).
-- ============================================================

create table if not exists public.profiles (
  id text primary key,
  nome text not null,
  email text not null unique,
  senha text not null, -- demonstração: texto simples, NÃO use senha real
  telefone text,
  tipo text not null check (tipo in ('admin','usuario')),
  nome_pet text,
  criado_em timestamptz not null default now()
);

create table if not exists public.invite_codes (
  id text primary key,
  codigo text not null unique,
  usado_por text,
  usado_em timestamptz,
  criado_por text,
  criado_em timestamptz not null default now()
);

create table if not exists public.pets (
  id text primary key,
  dono_email text not null,
  nome text not null,
  especie text check (especie in ('cachorro','gato')),
  raca text,
  idade text,
  peso text,
  criado_em timestamptz not null default now()
);

create table if not exists public.translations (
  id text primary key,
  dono_email text not null,
  pet_nome text,
  som text,
  postura text,
  resultado text,
  confianca integer,
  explicacao text,
  acao text,
  urgencia text,
  criado_em timestamptz not null default now()
);

create table if not exists public.routine (
  id text primary key,
  dono_email text not null,
  pet_nome text,
  comeu text,
  dormiu_horas numeric,
  passeou boolean,
  xixi integer,
  coco integer,
  energia integer,
  humor text,
  obs text,
  criado_em timestamptz not null default now()
);

-- Permissões (OBRIGATÓRIO — sem isto o app dá erro 401 "permission denied")
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to anon, authenticated;

-- Row Level Security ligada, com políticas abertas para esta demonstração
-- (o app usa a chave anon e só usuários com código de convite se cadastram)
alter table public.profiles enable row level security;
alter table public.invite_codes enable row level security;
alter table public.pets enable row level security;
alter table public.translations enable row level security;
alter table public.routine enable row level security;

drop policy if exists "pettradutor demo profiles" on public.profiles;
create policy "pettradutor demo profiles" on public.profiles for all to anon, authenticated using (true) with check (true);
drop policy if exists "pettradutor demo invite_codes" on public.invite_codes;
create policy "pettradutor demo invite_codes" on public.invite_codes for all to anon, authenticated using (true) with check (true);
drop policy if exists "pettradutor demo pets" on public.pets;
create policy "pettradutor demo pets" on public.pets for all to anon, authenticated using (true) with check (true);
drop policy if exists "pettradutor demo translations" on public.translations;
create policy "pettradutor demo translations" on public.translations for all to anon, authenticated using (true) with check (true);
drop policy if exists "pettradutor demo routine" on public.routine;
create policy "pettradutor demo routine" on public.routine for all to anon, authenticated using (true) with check (true);

-- v5.1 LIMPO: seed SOMENTE com administrador e usuário demo.
-- Nenhum pet, tradução, rotina ou alerta de exemplo é criado.
-- O código PET-1234 fica livre como único código demo, para testar cadastro novo.
-- Contas demo e código demo (para testar igual no notebook e nos celulares)
insert into public.profiles (id, nome, email, senha, telefone, tipo, nome_pet)
values
  ('demo-admin', 'Administrador Pet Tradutor', 'admin@pettradutor.app', 'Admin123', '(37) 99999-0001', 'admin', null),
  ('demo-user', 'Usuário Exemplo', 'usuario@exemplo.app', 'Usuario123', '(37) 99999-0002', 'usuario', null)
on conflict (id) do nothing;

insert into public.invite_codes (id, codigo, criado_por)
values ('demo-codigo', 'PET-1234', 'admin@pettradutor.app')
on conflict (id) do nothing;

-- Conferência rápida (opcional): deve mostrar as 5 tabelas
-- select table_name from information_schema.tables where table_schema = 'public';
