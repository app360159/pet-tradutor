// Pet Tradutor v5.1 LIMPO — só administrador e usuário demo no seed local.
export interface Conta {
  id: string;
  nome: string;
  email: string;
  senha: string;
  telefone: string;
  tipo: 'admin' | 'usuario';
  petNome?: string;
  criadoEm: string;
}

export interface CodigoConvite {
  codigo: string;
  criadoEm: string;
  usadoPor?: string;
  usadoEm?: string;
}

export interface Sessao {
  email: string;
  nome: string;
  tipo: 'admin' | 'usuario';
}

// v5.1: chaves versionadas para dados antigos de exemplo não voltarem neste aparelho.
const K_CONTAS = 'pettradutor_v51_contas';
const K_CODIGOS = 'pettradutor_v51_codigos';
const K_SESSAO = 'pettradutor_v51_sessao';

export const CODIGO_DEMO = 'PET-1234';
export const DEMO_ADMIN = { email: 'admin@pettradutor.app', senha: 'Admin123' };
export const DEMO_USUARIO = { email: 'usuario@exemplo.app', senha: 'Usuario123' };

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function save(key: string, val: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    /* ignore */
  }
}

const hoje = () => new Date().toLocaleDateString('pt-BR');

// Cria as contas demo e o código demo na primeira vez que o app abre
export function seedAuth() {
  const contas = load<Conta[]>(K_CONTAS, []);
  if (contas.length === 0) {
    save(K_CONTAS, [
      {
        id: 'demo-admin', nome: 'Administrador Pet Tradutor', email: DEMO_ADMIN.email,
        senha: DEMO_ADMIN.senha, telefone: '(37) 99999-0001', tipo: 'admin', criadoEm: hoje(),
      },
      {
        id: 'demo-user', nome: 'Usuário Exemplo', email: DEMO_USUARIO.email,
        senha: DEMO_USUARIO.senha, telefone: '(37) 99999-0002', tipo: 'usuario',
        criadoEm: hoje(),
      },
    ]);
  }
  const codigos = load<CodigoConvite[]>(K_CODIGOS, []);
  if (codigos.length === 0) {
    save(K_CODIGOS, [{ codigo: CODIGO_DEMO, criadoEm: hoje() }]);
  }
}

export function listarContas(): Conta[] {
  return load<Conta[]>(K_CONTAS, []);
}
export function listarCodigos(): CodigoConvite[] {
  return load<CodigoConvite[]>(K_CODIGOS, []);
}
export function existeAdmin(): boolean {
  return listarContas().some((c) => c.tipo === 'admin');
}

export function entrar(email: string, senha: string): { ok: boolean; sessao?: Sessao; erro?: string } {
  const conta = listarContas().find(
    (c) => c.email.trim().toLowerCase() === email.trim().toLowerCase(),
  );
  if (!conta) return { ok: false, erro: 'E-mail não encontrado. Confira o e-mail ou cadastre-se.' };
  if (conta.senha !== senha) return { ok: false, erro: 'Senha incorreta. Tente de novo.' };
  const sessao: Sessao = { email: conta.email, nome: conta.nome, tipo: conta.tipo };
  save(K_SESSAO, sessao);
  return { ok: true, sessao };
}

export function sair() {
  localStorage.removeItem(K_SESSAO);
}
export function sessaoAtual(): Sessao | null {
  return load<Sessao | null>(K_SESSAO, null);
}

export function gerarCodigo(): CodigoConvite {
  const codigos = listarCodigos();
  let codigo = '';
  do {
    const letras = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let parte = '';
    for (let i = 0; i < 4; i++) parte += letras[Math.floor(Math.random() * letras.length)];
    codigo = 'PET-' + parte;
  } while (codigos.some((c) => c.codigo === codigo));
  const novo: CodigoConvite = { codigo, criadoEm: hoje() };
  save(K_CODIGOS, [novo, ...codigos]);
  return novo;
}

export function validarCodigo(codigo: string): { ok: boolean; erro?: string } {
  const alvo = listarCodigos().find(
    (c) => c.codigo.trim().toUpperCase() === codigo.trim().toUpperCase(),
  );
  if (!alvo) return { ok: false, erro: 'Código inválido. Confira o código com o administrador.' };
  if (alvo.usadoPor) return { ok: false, erro: 'Esse código já foi usado. Peça um código novo ao administrador.' };
  return { ok: true };
}

export function cadastrarUsuario(dados: {
  nome: string; email: string; senha: string; telefone: string; petNome: string; codigo: string;
}): { ok: boolean; erro?: string } {
  const email = dados.email.trim().toLowerCase();
  if (listarContas().some((c) => c.email.toLowerCase() === email)) {
    return { ok: false, erro: 'Esse e-mail já está cadastrado. Tente entrar.' };
  }
  const v = validarCodigo(dados.codigo);
  if (!v.ok) return { ok: false, erro: v.erro };
  const codigos = listarCodigos().map((c) =>
    c.codigo.toUpperCase() === dados.codigo.trim().toUpperCase()
      ? { ...c, usadoPor: dados.nome, usadoEm: hoje() }
      : c,
  );
  save(K_CODIGOS, codigos);
  const contas = listarContas();
  save(K_CONTAS, [
    ...contas,
    {
      id: 'u' + Date.now(), nome: dados.nome, email, senha: dados.senha,
      telefone: dados.telefone, tipo: 'usuario' as const, petNome: dados.petNome, criadoEm: hoje(),
    },
  ]);
  return { ok: true };
}

export function cadastrarAdmin(dados: {
  nome: string; email: string; senha: string; telefone: string;
}): { ok: boolean; erro?: string } {
  if (existeAdmin()) {
    return { ok: false, erro: 'Já existe um administrador cadastrado. O Pet Tradutor só pode ter 1 administrador.' };
  }
  const email = dados.email.trim().toLowerCase();
  if (listarContas().some((c) => c.email.toLowerCase() === email)) {
    return { ok: false, erro: 'Esse e-mail já está cadastrado. Tente entrar.' };
  }
  const contas = listarContas();
  save(K_CONTAS, [
    ...contas,
    {
      id: 'a' + Date.now(), nome: dados.nome, email, senha: dados.senha,
      telefone: dados.telefone, tipo: 'admin' as const, criadoEm: hoje(),
    },
  ]);
  return { ok: true };
}

// ================= v5 — Supabase de verdade, com fallback local =================
import { supabase, novoId } from './lib/supabase';

type ProfileRow = { id: string; nome: string; email: string; senha: string; telefone: string; tipo: 'admin'|'usuario'; nome_pet: string|null; criado_em: string };
type InviteRow = { id: string; codigo: string; usado_por: string|null; usado_em: string|null; criado_por: string|null; criado_em: string };

const rowParaConta = (r: ProfileRow): Conta => ({ id: r.id, nome: r.nome, email: r.email, senha: r.senha, telefone: r.telefone || '', tipo: r.tipo, petNome: r.nome_pet || undefined, criadoEm: r.criado_em ? new Date(r.criado_em).toLocaleDateString('pt-BR') : hoje() });
const rowParaCodigo = (r: InviteRow): CodigoConvite => ({ codigo: r.codigo, criadoEm: r.criado_em ? new Date(r.criado_em).toLocaleDateString('pt-BR') : hoje(), usadoPor: r.usado_por || undefined, usadoEm: r.usado_em ? new Date(r.usado_em).toLocaleDateString('pt-BR') : undefined });

export async function existeAdminAsync(): Promise<boolean> {
  if (supabase) {
    const { data, error } = await supabase.from('profiles').select('id').eq('tipo', 'admin').limit(1);
    if (!error && data) return data.length > 0;
  }
  return existeAdmin();
}

export async function entrarAsync(email: string, senha: string): Promise<{ ok: boolean; sessao?: Sessao; erro?: string; online?: boolean }> {
  if (supabase) {
    const { data, error } = await supabase.from('profiles').select('*').ilike('email', email.trim()).limit(1);
    if (!error && data && data.length > 0) {
      const conta = rowParaConta(data[0] as ProfileRow);
      if (conta.senha !== senha) return { ok: false, erro: 'Senha incorreta. Tente de novo.', online: true };
      const sessao: Sessao = { email: conta.email, nome: conta.nome, tipo: conta.tipo };
      save(K_SESSAO, sessao);
      return { ok: true, sessao, online: true };
    }
    if (!error && data && data.length === 0) {
      // Conta pode ser demo local ainda não seedada no Supabase: tenta local
      const local = entrar(email, senha);
      if (local.ok) return { ...local, online: false };
      return { ok: false, erro: 'E-mail não encontrado no Supabase. Confira o e-mail, cadastre-se ou rode o seed das contas demo do schema.sql.', online: true };
    }
  }
  return { ...entrar(email, senha), online: false };
}

export async function cadastrarAdminAsync(dados: { nome: string; email: string; senha: string; telefone: string }): Promise<{ ok: boolean; erro?: string }> {
  if (supabase) {
    if (await existeAdminAsync()) return { ok: false, erro: 'Já existe um administrador cadastrado. O Pet Tradutor só pode ter 1 administrador.' };
    const email = dados.email.trim().toLowerCase();
    const { data: existe } = await supabase.from('profiles').select('id').ilike('email', email).limit(1);
    if (existe && existe.length) return { ok: false, erro: 'Esse e-mail já está cadastrado. Tente entrar.' };
    const { error } = await supabase.from('profiles').insert({ id: novoId('admin'), nome: dados.nome, email, senha: dados.senha, telefone: dados.telefone, tipo: 'admin', nome_pet: null });
    if (!error) { cadastrarAdminLocalSilencioso(dados); return { ok: true }; }
    // Se o Supabase falhar (ex.: schema não rodado), cai para o local sem travar o teste
  }
  return cadastrarAdmin(dados);
}
function cadastrarAdminLocalSilencioso(dados: { nome: string; email: string; senha: string; telefone: string }) {
  if (!listarContas().some(c => c.email.toLowerCase() === dados.email.trim().toLowerCase())) {
    save(K_CONTAS, [...listarContas(), { id: novoId('a'), nome: dados.nome, email: dados.email.trim().toLowerCase(), senha: dados.senha, telefone: dados.telefone, tipo: 'admin' as const, criadoEm: hoje() }]);
  }
}

export async function cadastrarUsuarioAsync(dados: { nome: string; email: string; senha: string; telefone: string; petNome: string; codigo: string }): Promise<{ ok: boolean; erro?: string }> {
  if (supabase) {
    const email = dados.email.trim().toLowerCase();
    const { data: existe } = await supabase.from('profiles').select('id').ilike('email', email).limit(1);
    if (existe && existe.length) return { ok: false, erro: 'Esse e-mail já está cadastrado. Tente entrar.' };
    const { data: codigos, error: erroCodigo } = await supabase.from('invite_codes').select('*').ilike('codigo', dados.codigo.trim()).limit(1);
    if (!erroCodigo && codigos && codigos.length > 0) {
      const alvo = codigos[0] as InviteRow;
      if (alvo.usado_por) return { ok: false, erro: 'Esse código já foi usado. Peça um código novo ao administrador.' };
      const { error } = await supabase.from('profiles').insert({ id: novoId('usuario'), nome: dados.nome, email, senha: dados.senha, telefone: dados.telefone, tipo: 'usuario', nome_pet: dados.petNome });
      if (error) return { ok: false, erro: 'Não foi possível cadastrar no Supabase: ' + error.message };
      await supabase.from('invite_codes').update({ usado_por: dados.nome, usado_em: new Date().toISOString() }).eq('id', alvo.id);
      // Espelha local para a sessão funcionar igual
      if (!listarContas().some(c => c.email.toLowerCase() === email)) {
        save(K_CONTAS, [...listarContas(), { id: novoId('u'), nome: dados.nome, email, senha: dados.senha, telefone: dados.telefone, tipo: 'usuario' as const, petNome: dados.petNome, criadoEm: hoje() }]);
      }
      return { ok: true };
    }
    if (!erroCodigo && codigos && codigos.length === 0) {
      // Código pode ser o demo local ainda não seedado: tenta o fluxo local
      const local = cadastrarUsuario(dados);
      if (local.ok) return local;
      return { ok: false, erro: 'Código inválido. Confira o código com o administrador.' };
    }
  }
  return cadastrarUsuario(dados);
}

export async function gerarCodigoAsync(criadoPor = ''): Promise<CodigoConvite> {
  const novo = gerarCodigo(); // gera e guarda local (mesmo código vai para o Supabase)
  if (supabase) {
    await supabase.from('invite_codes').insert({ id: novoId('convite'), codigo: novo.codigo, usado_por: null, usado_em: null, criado_por: criadoPor || null });
  }
  return novo;
}

export async function listarCodigosAsync(): Promise<CodigoConvite[]> {
  if (supabase) {
    const { data, error } = await supabase.from('invite_codes').select('*').order('criado_em', { ascending: false });
    if (!error && data && data.length) return (data as InviteRow[]).map(rowParaCodigo);
  }
  return listarCodigos();
}

export async function listarContasAsync(): Promise<Conta[]> {
  if (supabase) {
    const { data, error } = await supabase.from('profiles').select('*').order('criado_em', { ascending: true });
    if (!error && data && data.length) return (data as ProfileRow[]).map(rowParaConta);
  }
  return listarContas();
}
