// Pet Tradutor v3 — Gestão do Administrador: gerar códigos de convite e ver quem usou cada um.
import { useEffect, useState } from 'react';
import { KeyRound, Copy, CheckCircle2, Plus, ShieldCheck, Users, Ticket } from 'lucide-react';
import { listarCodigos, listarContas, gerarCodigoAsync, listarCodigosAsync, listarContasAsync, CodigoConvite, Conta } from '../auth';

export default function Gestao() {
  const [codigos, setCodigos] = useState<CodigoConvite[]>(() => listarCodigos());
  const [copiado, setCopiado] = useState('');
  const [novoCodigo, setNovoCodigo] = useState('');
  const [contas, setContas] = useState<Conta[]>(() => listarContas());
  useEffect(() => { listarCodigosAsync().then(setCodigos).catch(() => undefined); listarContasAsync().then(setContas).catch(() => undefined); }, []);

  const gerar = async () => {
    const c = await gerarCodigoAsync();
    setCodigos(await listarCodigosAsync());
    setNovoCodigo(c.codigo);
    window.setTimeout(() => setNovoCodigo(''), 8000);
  };

  const copiar = (codigo: string) => {
    navigator.clipboard?.writeText(codigo).catch(() => undefined);
    setCopiado(codigo);
    window.setTimeout(() => setCopiado(''), 2000);
  };

  const livres = codigos.filter((c) => !c.usadoPor).length;

  return (
    <div className="space-y-4 animate-slide-up">
      <div className="hero-blue paw-bg rounded-[28px] p-5 text-white shadow-xl">
        <h2 className="font-display text-3xl font-bold flex items-center gap-2"><ShieldCheck size={28} /> Gestão</h2>
        <p className="text-white/85 text-sm mt-1">Área do administrador. Gere códigos de convite e veja quem já usou cada um.</p>
        <div className="flex gap-2 mt-4">
          <div className="bg-white/15 backdrop-blur rounded-2xl px-3 py-2 flex-1 text-center"><p className="font-display font-bold text-lg leading-none">{codigos.length}</p><p className="text-[10px] font-bold opacity-80">códigos gerados</p></div>
          <div className="bg-white/15 backdrop-blur rounded-2xl px-3 py-2 flex-1 text-center"><p className="font-display font-bold text-lg leading-none">{livres}</p><p className="text-[10px] font-bold opacity-80">ainda livres</p></div>
          <div className="bg-white/15 backdrop-blur rounded-2xl px-3 py-2 flex-1 text-center"><p className="font-display font-bold text-lg leading-none">{contas.length}</p><p className="text-[10px] font-bold opacity-80">contas no app</p></div>
        </div>
      </div>

      <div className="bg-white rounded-[28px] p-5 shadow-lg border border-blue-100">
        <h3 className="font-display font-bold text-lg flex items-center gap-2"><Ticket className="text-blue-700" /> Gerar novo código</h3>
        <p className="text-sm text-slate-500 font-semibold mt-1">Cada usuário precisa de um código para se cadastrar. Passe o código para ele por WhatsApp ou pessoalmente.</p>
        <button onClick={gerar} className="mt-3 w-full bg-lime-400 text-blue-900 font-display font-bold text-lg py-4 rounded-[22px] shadow-lg flex items-center justify-center gap-2 hover:scale-[1.01] transition-transform"><Plus size={20} /> Gerar novo código</button>
        {novoCodigo && (
          <div className="mt-3 bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center animate-pop">
            <p className="text-xs font-black text-emerald-700 uppercase">Novo código gerado</p>
            <p className="font-display font-bold text-3xl text-emerald-800 tracking-widest mt-1">{novoCodigo}</p>
            <button onClick={() => copiar(novoCodigo)} className="mt-2 bg-emerald-600 text-white text-sm font-black px-4 py-2 rounded-full inline-flex items-center gap-1.5"><Copy size={14} /> {copiado === novoCodigo ? 'Copiado!' : 'Copiar código'}</button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-[28px] p-5 shadow-lg border border-blue-100">
        <h3 className="font-display font-bold text-lg flex items-center gap-2"><KeyRound className="text-blue-700" /> Códigos de convite</h3>
        {codigos.length === 0 && <p className="text-sm text-slate-500 font-semibold mt-2">Nenhum código ainda. Gere o primeiro acima.</p>}
        <div className="space-y-2 mt-3">
          {codigos.map((c) => (
            <div key={c.codigo} className={`rounded-2xl border-2 p-3.5 flex items-center gap-3 ${c.usadoPor ? 'border-slate-100 bg-slate-50' : 'border-emerald-200 bg-emerald-50'}`}>
              <div className="flex-1 min-w-0">
                <p className="font-display font-bold text-lg tracking-widest">{c.codigo}</p>
                <p className="text-xs text-slate-500 font-bold">Criado em {c.criadoEm}{c.usadoPor ? ` • Usado por ${c.usadoPor} em ${c.usadoEm}` : ' • Ainda livre'}</p>
              </div>
              <span className={`text-[10px] font-black px-2.5 py-1 rounded-full shrink-0 ${c.usadoPor ? 'bg-slate-200 text-slate-600' : 'bg-emerald-500 text-white'}`}>{c.usadoPor ? 'USADO' : 'LIVRE'}</span>
              <button onClick={() => copiar(c.codigo)} className="bg-white border border-blue-200 text-blue-800 p-2.5 rounded-2xl shrink-0" aria-label={`Copiar ${c.codigo}`}>
                {copiado === c.codigo ? <CheckCircle2 size={18} className="text-emerald-600" /> : <Copy size={18} />}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-[28px] p-5 shadow-lg border border-blue-100">
        <h3 className="font-display font-bold text-lg flex items-center gap-2"><Users className="text-blue-700" /> Contas cadastradas</h3>
        <div className="space-y-2 mt-3">
          {contas.map((c) => (
            <div key={c.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-3.5 flex items-center gap-3">
              <span className={`p-2.5 rounded-2xl text-white ${c.tipo === 'admin' ? 'bg-blue-700' : 'bg-emerald-500'}`}>{c.tipo === 'admin' ? <ShieldCheck size={18} /> : <Users size={18} />}</span>
              <div className="flex-1 min-w-0">
                <p className="font-black text-sm truncate">{c.nome}</p>
                <p className="text-xs text-slate-500 font-semibold truncate">{c.email}{c.petNome ? ` • Pet: ${c.petNome}` : ''}</p>
              </div>
              <span className={`text-[10px] font-black px-2.5 py-1 rounded-full shrink-0 ${c.tipo === 'admin' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'}`}>{c.tipo === 'admin' ? 'ADMIN' : 'USUÁRIO'}</span>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-slate-400 font-semibold mt-3 text-center">O Pet Tradutor só pode ter 1 administrador. Usuários novos entram com o código de convite.</p>
      </div>
    </div>
  );
}
