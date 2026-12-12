-- ============================================================
-- Pet Tradutor v5.1 — LIMPAR O BANCO QUE JÁ EXISTE
-- Como usar: Supabase > SQL Editor > New query > cole TUDO > Run
--
-- O que este arquivo faz, em português simples:
--   Apaga os dados de teste já cadastrados no seu Supabase:
--   traduções, rotina, pets e códigos de convite usados/gerados,
--   e também apaga contas extras.
--   No final, deixa APENAS o administrador e o usuário demo,
--   e o código PET-1234 livre para testar um cadastro novo.
--
-- AVISO: isto apaga os dados de teste de verdade. Não tem volta.
-- Não apaga as tabelas, só os dados dentro delas.
-- ============================================================

-- 1) Apaga traduções, rotina e pets de exemplo/teste
delete from public.translations;
delete from public.routine;
delete from public.pets;

-- 2) Apaga códigos de convite, deixando só o PET-1234 livre (criado de novo abaixo)
delete from public.invite_codes;

-- 3) Apaga contas extras, deixando só administrador e usuário demo
delete from public.profiles
where lower(email) not in ('admin@pettradutor.app', 'usuario@exemplo.app');

-- 4) Garante que o administrador e o usuário demo existem, do jeito certo
-- Corrige primeiro se já existirem (mesmo com outro id), depois cria se faltarem.
update public.profiles
set nome = 'Administrador Pet Tradutor', senha = 'Admin123',
    telefone = '(37) 99999-0001', tipo = 'admin', nome_pet = null
where lower(email) = 'admin@pettradutor.app';

update public.profiles
set nome = 'Usuário Exemplo', senha = 'Usuario123',
    telefone = '(37) 99999-0002', tipo = 'usuario', nome_pet = null
where lower(email) = 'usuario@exemplo.app';

insert into public.profiles (id, nome, email, senha, telefone, tipo, nome_pet)
select 'demo-admin', 'Administrador Pet Tradutor', 'admin@pettradutor.app', 'Admin123', '(37) 99999-0001', 'admin', null
where not exists (select 1 from public.profiles where lower(email) = 'admin@pettradutor.app');

insert into public.profiles (id, nome, email, senha, telefone, tipo, nome_pet)
select 'demo-user', 'Usuário Exemplo', 'usuario@exemplo.app', 'Usuario123', '(37) 99999-0002', 'usuario', null
where not exists (select 1 from public.profiles where lower(email) = 'usuario@exemplo.app');

-- 5) Código demo livre, único código que sobra, para testar cadastro novo
insert into public.invite_codes (id, codigo, usado_por, usado_em, criado_por)
values ('demo-codigo', 'PET-1234', null, null, 'admin@pettradutor.app');

-- 6) Permissões de novo, para não dar erro 401 depois da limpeza
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to anon, authenticated;

-- Conferência (opcional): deve mostrar só 2 contas e 1 código livre
-- select email, tipo from public.profiles order by tipo;
-- select codigo, usado_por from public.invite_codes;
-- select count(*) as pets from public.pets;
