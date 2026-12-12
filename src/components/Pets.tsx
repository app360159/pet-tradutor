import { Syringe, Clock, UtensilsCrossed, Fingerprint, Heart, Plus, CheckCircle2 } from 'lucide-react';
import { Pet } from '../data';

interface Props { pets: Pet[]; selectedPet: Pet; onSelect: (id: string) => void; onTraduzir: () => void; }

export default function Pets({ pets, selectedPet, onSelect, onTraduzir }: Props) {
  return (
    <div className="space-y-4 animate-slide-up">
      <h2 className="font-display text-2xl font-bold px-1">Meu Pet</h2>
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {pets.map(p => (
          <button key={p.id} onClick={() => onSelect(p.id)} className={`shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-full font-black text-sm border-2 ${selectedPet.id === p.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-blue-100 text-slate-700'}`}>{p.emoji} {p.nome}</button>
        ))}
        <button className="shrink-0 flex items-center gap-1 px-4 py-2.5 rounded-full font-black text-sm bg-blue-100 text-blue-800 border-2 border-blue-200"><Plus size={16} /> Adicionar pet</button>
      </div>

      <div className={`bg-gradient-to-br ${selectedPet.grad} rounded-[32px] p-6 text-white shadow-2xl relative overflow-hidden`}>
        <div className="absolute -right-3 -bottom-4 text-[120px] opacity-20">{selectedPet.emoji}</div>
        <div className="relative flex items-start gap-4">
          <span className="text-7xl bg-white/20 backdrop-blur rounded-[28px] p-3 animate-floaty">{selectedPet.emoji}</span>
          <div>
            <h3 className="font-display text-3xl font-bold leading-none">{selectedPet.nome}</h3>
            <p className="font-bold text-white/90 mt-1">{selectedPet.raca} • {selectedPet.especie}</p>
            <div className="flex flex-wrap gap-1.5 mt-3">
              <span className="bg-white/20 px-2.5 py-1 rounded-full text-[11px] font-black">{selectedPet.idade}</span>
              <span className="bg-white/20 px-2.5 py-1 rounded-full text-[11px] font-black">{selectedPet.peso}</span>
              <span className="bg-white/20 px-2.5 py-1 rounded-full text-[11px] font-black">{selectedPet.sexo}</span>
            </div>
          </div>
        </div>
        <p className="relative text-sm text-white/90 leading-relaxed mt-4 bg-black/15 rounded-2xl p-3">{selectedPet.personalidade}</p>
        <button onClick={onTraduzir} className="relative mt-4 bg-lime-400 text-blue-950 font-display font-bold px-5 py-3 rounded-full shadow-lg text-sm">Traduzir o {selectedPet.nome} agora →</button>
      </div>

      <div className="bg-white rounded-[28px] p-5 shadow-lg border border-blue-100">
        <h3 className="font-display font-bold flex items-center gap-2"><span className="bg-emerald-100 p-2 rounded-xl"><Syringe size={18} className="text-emerald-600" /></span> Vacinas</h3>
        <div className="space-y-2 mt-3">
          {selectedPet.vacinas.map(v => (
            <div key={v.nome} className="flex items-center justify-between bg-slate-50 rounded-2xl px-3.5 py-3">
              <span className="flex items-center gap-2 font-bold text-sm"><CheckCircle2 size={16} className="text-emerald-500" /> {v.nome}</span>
              <span className="text-right"><span className="block text-xs font-bold text-slate-600">{v.data}</span><span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${v.status === 'Em dia' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{v.status}</span></span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-[28px] p-5 shadow-lg border border-blue-100">
        <h3 className="font-display font-bold flex items-center gap-2"><span className="bg-blue-100 p-2 rounded-xl"><Clock size={18} className="text-blue-700" /></span> Rotina dele</h3>
        <div className="mt-3 space-y-2">
          {selectedPet.rotina.map((r, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="bg-blue-700 text-white text-xs font-black px-2.5 py-1.5 rounded-full shrink-0">{r.hora}</span>
              <span className="text-2xl">{r.icone}</span>
              <span className="font-bold text-sm">{r.atividade}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="bg-white rounded-[24px] p-4 shadow-md border border-blue-100"><UtensilsCrossed className="text-lime-400" size={20} /><p className="font-black text-sm mt-2">Alimentação</p><p className="text-xs text-slate-600 leading-relaxed mt-1">{selectedPet.alimentacao}</p></div>
        <div className="bg-white rounded-[24px] p-4 shadow-md border border-blue-100"><Fingerprint className="text-blue-600" size={20} /><p className="font-black text-sm mt-2">Microchip</p><p className="text-xs text-slate-600 leading-relaxed mt-1">{selectedPet.chip}<br />Cadastrado e ativo</p></div>
      </div>
      <div className="bg-gradient-to-r from-blue-700 to-cyan-500 rounded-[24px] p-4 text-white flex items-center gap-3 shadow-lg"><Heart size={24} /><p className="text-sm font-bold leading-snug">Dica da IA: {selectedPet.nome} aprende com cada tradução. Quanto mais você traduz, mais precisa fica a leitura dele.</p></div>
    </div>
  );
}
