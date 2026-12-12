import { useState } from 'react';
import { POSTURES } from '../data';

export default function Posture({ onUsarNoTradutor }: { onUsarNoTradutor: (id: string) => void }) {
  const [sel, setSel] = useState(POSTURES[0]);
  return (
    <div className="space-y-4 animate-slide-up">
      <div className="bg-gradient-to-br from-blue-900 via-blue-700 to-cyan-500 rounded-[28px] p-5 text-white shadow-xl">
        <h2 className="font-display text-3xl font-bold leading-tight">O corpo dele<br />fala muito 👀</h2>
        <p className="text-white/85 text-sm mt-2">Toque em uma postura para descobrir o que ela significa — e use no Tradutor.</p>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {POSTURES.map(p => (
          <button key={p.id} onClick={() => setSel(p)} className={`rounded-[20px] border-2 p-2.5 text-center bg-white shadow-sm transition-all ${sel.id === p.id ? 'border-lime-400 scale-[1.04] shadow-md' : 'border-blue-100'}`}>
            <span className="text-3xl block">{p.emoji}</span><span className="text-[11px] font-black leading-tight block mt-1">{p.label}</span>
          </button>
        ))}
      </div>
      <div className="bg-white rounded-[28px] p-5 shadow-lg border border-cyan-400/50 animate-pop" key={sel.id}>
        <div className="flex items-center gap-3"><span className="text-6xl">{sel.emoji}</span><div><h3 className="font-display text-2xl font-bold">{sel.label}</h3><span className={`text-[11px] font-black text-white px-2.5 py-1 rounded-full ${sel.cor}`}>SINAL CORPORAL</span></div></div>
        <div className="space-y-3 mt-4">
          <div className="bg-slate-50 rounded-2xl p-3.5"><p className="text-[11px] font-black text-slate-500 uppercase">Como reconhecer</p><p className="text-sm font-bold mt-0.5">{sel.sinal}</p></div>
          <div className="bg-pink-50 rounded-2xl p-3.5"><p className="text-[11px] font-black text-pink-600 uppercase">O que significa</p><p className="text-sm font-bold mt-0.5 leading-relaxed">{sel.significa}</p></div>
          <div className="bg-emerald-50 rounded-2xl p-3.5"><p className="text-[11px] font-black text-emerald-600 uppercase">O que fazer</p><p className="text-sm font-bold mt-0.5 leading-relaxed">{sel.dica}</p></div>
        </div>
        <button onClick={() => onUsarNoTradutor(sel.id)} className="w-full mt-4 bg-gradient-to-r from-lime-500 to-cyan-500 text-white font-display font-bold py-3.5 rounded-2xl shadow-lg">Usar essa postura no Tradutor →</button>
      </div>
      <div className="bg-white rounded-[24px] p-4 shadow-md border border-blue-100">
        <p className="font-black text-sm">Regra de ouro 🐾</p>
        <p className="text-sm text-slate-600 leading-relaxed mt-1">Nunca leia um sinal sozinho. Rabo abanando + corpo solto é alegria. Rabo abanando + corpo rígido é tensão. É a combinação que a IA usa para traduzir.</p>
      </div>
    </div>
  );
}
