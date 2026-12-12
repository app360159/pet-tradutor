// Pet Tradutor v3 — telas de Entrar / Cadastrar, uma por vez, sem juntar tudo numa tela.
// Tela 1: só Entrar e Cadastrar. Tela 2: só Administrador ou Usuário. Tela 3: só o formulário.
import { useState } from 'react';
import { ArrowLeft, KeyRound, LogIn, ShieldCheck, UserPlus, User, Copy, CheckCircle2 } from 'lucide-react';
import { entrarAsync, cadastrarAdminAsync, cadastrarUsuarioAsync, existeAdmin, existeAdminAsync, CODIGO_DEMO, DEMO_ADMIN, DEMO_USUARIO, Sessao } from '../auth';
import { useEffect } from 'react';
import { supabaseConfigurado } from '../lib/supabase';
import cachorro from '../assets/pet-modelo-cachorro.webp';
import { BrandHero, FeatureCards, NeonWave } from './Brand';

function Shell({ children, inicial = false }: { children: React.ReactNode; inicial?: boolean }) {
  return (
    <div className="min-h-screen text-white paw-bg">
      <div className="hero-blue paw-bg px-5 pt-6 pb-7 text-white relative overflow-hidden">
        <div className="max-w-md mx-auto grid grid-cols-[1fr_38%] gap-2 items-center relative z-10">
          <div>
            <BrandHero compact={!inicial} />
            {inicial && <div className="mt-4"><FeatureCards compact /></div>}
          </div>
          <img src={cachorro} alt="Cachorro de óculos verdes segurando um celular com a logo PetTradutor" className={`${inicial ? 'h-[330px]' : 'h-44'} w-full rounded-[26px] border-2 border-lime-400/80 shadow-[0_0_28px_rgba(132,255,0,.38)] object-cover object-top`} />
        </div>
        <NeonWave className="absolute -bottom-2 left-0 w-full h-14 opacity-90 pointer-events-none" />
      </div>
      <div className="max-w-md mx-auto px-4 -mt-3 pb-10 relative z-10"><p className={`text-center text-[11px] font-black mb-2 ${supabaseConfigurado ? "text-lime-300" : "text-cyan-200"}`}>{supabaseConfigurado ? "● Online — Supabase configurado" : "● Modo local — sem Supabase, dados neste aparelho"}</p>{children}</div>
    </div>
  );
}

function Voltar({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="flex items-center gap-1.5 text-blue-800 font-black text-sm mb-3 bg-white px-3 py-2 rounded-full shadow"><ArrowLeft size={16} /> Voltar</button>
  );
}

const inputCls = "w-full bg-white border border-blue-100 shadow-sm rounded-2xl px-4 py-3.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-blue-400";
const labelCls = "block text-xs font-black text-slate-600 mb-1.5 ml-1";

// ---------- TELA 1 — só Entrar e Cadastrar ----------
export function AuthWelcome({ onEntrar, onCadastrar }: { onEntrar: () => void; onCadastrar: () => void }) {
  return (
    <Shell inicial>
      <div className="bg-white rounded-[28px] p-6 shadow-xl border border-blue-100 space-y-3 animate-slide-up">
        <button onClick={onEntrar} className="w-full bg-blue-700 text-white font-display font-bold text-lg py-4 rounded-[22px] shadow-lg flex items-center justify-center gap-2 hover:scale-[1.01] transition-transform"><LogIn size={22} /> Entrar</button>
        <button onClick={onCadastrar} className="w-full bg-lime-400 text-blue-900 font-display font-bold text-lg py-4 rounded-[22px] shadow-lg flex items-center justify-center gap-2 hover:scale-[1.01] transition-transform"><UserPlus size={22} /> Cadastrar</button>
        <p className="text-xs text-slate-500 font-semibold text-center leading-relaxed pt-1">Entre com sua conta ou crie uma nova.<br />O cadastro de usuário precisa de um código de convite do administrador.</p>
      </div>
    </Shell>
  );
}

// ---------- ENTRAR — tela só de login ----------
export function AuthLogin({ onVoltar, onLogin }: { onVoltar: () => void; onLogin: (s: Sessao) => void }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [copiado, setCopiado] = useState('');

  const [entrando, setEntrando] = useState(false);
  const submit = async () => {
    if (!email.trim() || !senha) { setErro('Preencha o e-mail e a senha.'); return; }
    setEntrando(true);
    const r = await entrarAsync(email, senha);
    setEntrando(false);
    if (!r.ok) { setErro(r.erro || 'Não foi possível entrar.'); return; }
    onLogin(r.sessao!);
  };

  const preencher = (e: string, s: string) => { setEmail(e); setSenha(s); setErro(''); };
  const copiar = (texto: string, qual: string) => {
    navigator.clipboard?.writeText(texto).catch(() => undefined);
    setCopiado(qual);
    window.setTimeout(() => setCopiado(''), 2000);
  };

  return (
    <Shell>
      <Voltar onClick={onVoltar} />
      <div className="bg-white rounded-[28px] p-6 shadow-xl border border-blue-100 space-y-4 animate-slide-up">
        <h2 className="font-display font-bold text-2xl text-center">Entrar</h2>
        <div><label className={labelCls}>E-mail</label><input className={inputCls} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="seu@email.com" autoComplete="email" /></div>
        <div><label className={labelCls}>Senha</label><input className={inputCls} type="password" value={senha} onChange={(e) => setSenha(e.target.value)} placeholder="Sua senha" autoComplete="current-password" /></div>
        {erro && <p className="bg-red-50 border border-red-200 text-red-700 text-sm font-bold rounded-2xl p-3">{erro}</p>}
        <button onClick={submit} className="w-full bg-blue-700 text-white font-display font-bold text-lg py-4 rounded-[22px] shadow-lg flex items-center justify-center gap-2"><LogIn size={20} />{entrando ? ' Entrando...' : ' Entrar no app'}</button>
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4">
          <p className="text-xs font-black text-blue-800 uppercase mb-2">Contas demo — toque para preencher</p>
          <button onClick={() => preencher(DEMO_ADMIN.email, DEMO_ADMIN.senha)} className="w-full text-left bg-white rounded-xl px-3 py-2.5 mb-2 shadow-sm">
            <span className="flex items-center gap-2 text-sm font-black"><ShieldCheck size={16} className="text-blue-700" /> Administrador</span>
            <span className="text-xs text-slate-500 font-semibold">admin@pettradutor.app • Admin123 {copiado === 'admin' && '✓'}</span>
          </button>
          <button onClick={() => preencher(DEMO_USUARIO.email, DEMO_USUARIO.senha)} className="w-full text-left bg-white rounded-xl px-3 py-2.5 shadow-sm">
            <span className="flex items-center gap-2 text-sm font-black"><User size={16} className="text-blue-700" /> Usuário</span>
            <span className="text-xs text-slate-500 font-semibold">usuario@exemplo.app • Usuario123</span>
          </button>
          <button onClick={() => copiar(CODIGO_DEMO, 'codigo')} className="mt-2 w-full flex items-center justify-center gap-1.5 text-xs font-black text-blue-800 bg-white rounded-xl px-3 py-2 shadow-sm">
            <Copy size={13} /> Código demo: {CODIGO_DEMO} {copiado === 'codigo' ? '— copiado!' : '— tocar para copiar'}
          </button>
        </div>
      </div>
    </Shell>
  );
}

// ---------- TELA 2 — só escolher Administrador ou Usuário ----------
export function AuthChooseRole({ onVoltar, onEscolher }: { onVoltar: () => void; onEscolher: (p: 'admin' | 'usuario') => void }) {
  const [adminExiste, setAdminExiste] = useState(existeAdmin());
  useEffect(() => { existeAdminAsync().then(setAdminExiste).catch(() => undefined); }, []);
  return (
    <Shell>
      <Voltar onClick={onVoltar} />
      <div className="bg-white rounded-[28px] p-6 shadow-xl border border-blue-100 space-y-3 animate-slide-up">
        <h2 className="font-display font-bold text-2xl text-center">Como você quer se cadastrar?</h2>
        <p className="text-sm text-slate-500 font-semibold text-center">Escolha um tipo de conta para continuar.</p>
        <button onClick={() => onEscolher('admin')} className="w-full bg-blue-700 text-white rounded-[22px] p-5 shadow-lg text-left flex items-center gap-4 hover:scale-[1.01] transition-transform">
          <span className="bg-white/20 p-3 rounded-2xl"><ShieldCheck size={26} /></span>
          <span><span className="font-display font-bold text-lg block">Administrador</span><span className="text-xs font-semibold text-white/85">Dono do app. Vê tudo e gera os códigos de convite. Só pode existir 1.</span></span>
        </button>
        <button onClick={() => onEscolher('usuario')} className="w-full bg-lime-400 text-blue-900 rounded-[22px] p-5 shadow-lg text-left flex items-center gap-4 hover:scale-[1.01] transition-transform">
          <span className="bg-white/40 p-3 rounded-2xl"><User size={26} /></span>
          <span><span className="font-display font-bold text-lg block">Usuário</span><span className="text-xs font-semibold">Dono de pet. Precisa do código de convite do administrador.</span></span>
        </button>
        {adminExiste && <p className="bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold rounded-2xl p-3 text-center">Já existe um administrador cadastrado. O cadastro de administrador está fechado.</p>}
      </div>
    </Shell>
  );
}

// ---------- TELA 3 — só o formulário daquele tipo ----------
export function AuthRegister({ papel, onVoltar, onCadastrado }: { papel: 'admin' | 'usuario'; onVoltar: () => void; onCadastrado: (s: Sessao) => void }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [telefone, setTelefone] = useState('');
  const [petNome, setPetNome] = useState('');
  const [codigo, setCodigo] = useState('');
  const [erro, setErro] = useState('');
  const [ok, setOk] = useState('');

  const [adminExiste, setAdminExiste] = useState(existeAdmin());
  useEffect(() => { existeAdminAsync().then(setAdminExiste).catch(() => undefined); }, []);
  const submit = async () => {
    if (!nome.trim() || !email.trim() || !senha || !telefone.trim()) { setErro('Preencha todos os campos.'); return; }
    if (senha.length < 6) { setErro('A senha precisa ter pelo menos 6 caracteres.'); return; }
    if (papel === 'admin') {
      const r = await cadastrarAdminAsync({ nome, email, senha, telefone });
      if (!r.ok) { setErro(r.erro || 'Não foi possível cadastrar.'); return; }
      setOk('Administrador cadastrado com sucesso! Entrando...');
    } else {
      if (!petNome.trim()) { setErro('Informe o nome do seu pet.'); return; }
      if (!codigo.trim()) { setErro('O código de convite é obrigatório. Peça o código ao administrador.'); return; }
      const r = await cadastrarUsuarioAsync({ nome, email, senha, telefone, petNome, codigo });
      if (!r.ok) { setErro(r.erro || 'Não foi possível cadastrar.'); return; }
      setOk('Cadastro feito com sucesso! Entrando...');
    }
    window.setTimeout(async () => {
      const l = await entrarAsync(email, senha);
      if (l.ok) onCadastrado(l.sessao!);
    }, 900);
  };

  return (
    <Shell>
      <Voltar onClick={onVoltar} />
      <div className="bg-white rounded-[28px] p-6 shadow-xl border border-blue-100 space-y-4 animate-slide-up">
        <h2 className="font-display font-bold text-2xl text-center flex items-center justify-center gap-2">
          {papel === 'admin' ? <><ShieldCheck className="text-blue-700" /> Cadastrar Administrador</> : <><User className="text-blue-700" /> Cadastrar Usuário</>}
        </h2>
        {papel === 'admin' && adminExiste && (
          <p className="bg-red-50 border border-red-200 text-red-700 text-sm font-bold rounded-2xl p-3 text-center">Já existe um administrador cadastrado. O Pet Tradutor só pode ter 1 administrador, e o cadastro de administrador está bloqueado.</p>
        )}
        <div><label className={labelCls}>Nome completo</label><input className={inputCls} value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome" /></div>
        <div><label className={labelCls}>E-mail</label><input className={inputCls} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="seu@email.com" /></div>
        <div><label className={labelCls}>Senha (mínimo 6 caracteres)</label><input className={inputCls} type="password" value={senha} onChange={(e) => setSenha(e.target.value)} placeholder="Crie uma senha" /></div>
        <div><label className={labelCls}>Telefone / WhatsApp</label><input className={inputCls} type="tel" value={telefone} onChange={(e) => setTelefone(e.target.value)} placeholder="(37) 99999-9999" /></div>
        {papel === 'usuario' && (
          <>
            <div><label className={labelCls}>Nome do pet</label><input className={inputCls} value={petNome} onChange={(e) => setPetNome(e.target.value)} placeholder="Ex.: Thor, Luna..." /></div>
            <div>
              <label className={labelCls}>Código de convite (obrigatório)</label>
              <div className="relative">
                <KeyRound size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input className={`${inputCls} pl-11 uppercase`} value={codigo} onChange={(e) => setCodigo(e.target.value.toUpperCase())} placeholder="PET-XXXX" />
              </div>
              <p className="text-[11px] text-slate-500 font-semibold mt-1.5 ml-1">Sem um código válido do administrador, o cadastro não é feito. Código demo para testar: {CODIGO_DEMO}</p>
            </div>
          </>
        )}
        {papel === 'admin' && <p className="text-[11px] text-slate-500 font-semibold bg-blue-50 rounded-2xl p-3 leading-relaxed">Como administrador, você vê tudo no app e gera os códigos de convite para os usuários na área de Gestão.</p>}
        {erro && <p className="bg-red-50 border border-red-200 text-red-700 text-sm font-bold rounded-2xl p-3">{erro}</p>}
        {ok && <p className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-bold rounded-2xl p-3 flex items-center gap-2"><CheckCircle2 size={18} /> {ok}</p>}
        <button onClick={submit} disabled={!!ok || (papel === 'admin' && adminExiste)} className="w-full bg-lime-400 text-blue-900 font-display font-bold text-lg py-4 rounded-[22px] shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"><UserPlus size={20} /> Criar minha conta</button>
      </div>
    </Shell>
  );
}
