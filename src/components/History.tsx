import { useState } from 'react';
import { Search, Trash2 } from 'lucide-react';
import { Translation, NEED_META } from '../data';

interface Props { historico: Translation[]; onLimpar: () => void; }

export default function History({ historico, onLimpar }: Props) {
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState('Todos');
  const lista = historico.filter(h =>
    (filtro === 'Todos' || h.necessidade === filtro) &&
    (h.petNome.toLowerCase().includes(busca.toLowerCase()) || h.necessidade.toLowerCase().includes(busca.toLowerCase()) || h.somLabel.toLowerCase().includes(busca.toLowerCase()))
  );
  const filtros = ['Todos', ...Array.from(new Set(historico.map(h => h.necessidade)))];
  return (
    <div className="space-y-4 animate-slide-up">
      <div className="bg-gradient-to-br from-blue-900 via-blue-700 to-cyan-500 rounded-[28px] p-5 text-white shadow-xl">
        <h2 className="font-display text-3xl font-bold leading-tight">Histórico 📜</h2>
        <p className="text-white/85 text-sm mt-1">{historico.length} traduções registradas. É aqui que a IA aprende o padrão do seu pet.</p>
      </div>
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input value={busca} onChange={e => setBusca(e.target.value)} placeholder="Buscar por pet, som ou necessidade..." className="w-full bg-white border border-blue-100 shadow-md rounded-full pl-11 pr-4 py-3 text-sm font-semibold outline-none focus:ring-2 focus:ring-blue-400" />
      </div>
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {filtros.map(f => (
          <button key={f} onClick={() => setFiltro(f)} className={`shrink-0 px-4 py-2 rounded-full text-xs font-black border-2 ${filtro === f ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-blue-100 text-slate-600'}`}>{f}</button>
        ))}
      </div>
      <div className="space-y-2.5">
        {lista.map(h => {
          const meta = NEED_META[h.necessidade] || NEED_META['Quer carinho'];
          return (
            <div key={h.id} className="bg-white rounded-[24px] p-4 shadow-md border border-blue-100">
              <div className="flex items-start gap-3">
                <span className="text-4xl">{meta.emoji}</span>
                <div className="flex-1">
                  <div className="flex justify-between gap-2"><p className="font-black text-sm">{h.petNome} • {h.necessidade}</p><span className="text-[11px] font-black bg-blue-100 text-blue-800 px-2 py-1 rounded-full shrink-0">{h.confianca}%</span></div>
                  <p className="text-xs text-slate-500 font-bold">{h.data} às {h.hora} • {h.somLabel} • {h.posturaLabel}</p>
                  <p className="text-xs text-slate-600 leading-relaxed mt-1.5">{h.explicacao}</p>
                  <p className="text-xs font-bold text-emerald-700 mt-1.5 bg-emerald-50 rounded-xl px-2.5 py-1.5">Fazer: {h.acao}</p>
                  {h.urgencia === 'alta' && <span className="inline-block mt-2 bg-red-100 text-red-700 text-[10px] font-black px-2 py-1 rounded-full">⚠ URGÊNCIA ALTA — VER VETERINÁRIO</span>}
                </div>
              </div>
            </div>
          );
        })}
        {lista.length === 0 && <div className="bg-white rounded-2xl p-6 text-center shadow-md border border-blue-100"><p className="text-4xl">🐾</p><p className="font-black mt-2">{historico.length === 0 ? 'Nenhuma tradução ainda' : 'Nada encontrado'}</p><p className="text-xs text-slate-500 font-semibold mt-1">{historico.length === 0 ? 'Faça a primeira tradução no Tradutor e ela aparece aqui.' : 'Tente outra busca ou filtro.'}</p></div>}
      </div>
      {historico.length > 0 && <button onClick={onLimpar} className="w-full border-2 border-red-200 text-red-600 font-black text-sm py-3 rounded-2xl flex items-center justify-center gap-2"><Trash2 size={16} /> Limpar histórico</button>}
    </div>
  );
}
