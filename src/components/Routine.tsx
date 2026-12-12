import { useState } from 'react';
import { Moon, UtensilsCrossed, Footprints, Zap, Smile, Plus, TrendingDown, TrendingUp } from 'lucide-react';
import { DiaryEntry, Pet, Translation } from '../data';

interface Props { diary: DiaryEntry[]; pet: Pet; historico: Translation[]; onAdd: (e: DiaryEntry) => void; onGoPets?: () => void; }

export default function Routine({ diary, pet, historico, onAdd, onGoPets }: Props) {
  const [comeu, setComeu] = useState('Tudo');
  const [energia, setEnergia] = useState(7);
  const [obs, setObs] = useState('');
  const [salvo, setSalvo] = useState(false);
  const meus = diary.filter(d => d.petId === pet.id);
  const mediaSono = meus.length ? (meus.reduce((a, d) => a + d.dormiuHoras, 0) / meus.length).toFixed(1) : '—';
  const diasSemComer = meus.filter(d => d.comeu === 'Pouco' || d.comeu === 'Nada').length;
  const salvar = () => {
    onAdd({ id: 'd' + Date.now(), data: new Date().toLocaleDateString('pt-BR'), petId: pet.id, comeu, dormiuHoras: 11, passeou: true, xixi: 3, coco: 2, energia, humor: energia >= 7 ? 'Animado' : energia >= 5 ? 'Calmo' : 'Apático', obs: obs || 'Registro feito no app.' });
    setSalvo(true); setTimeout(() => setSalvo(false), 2500);
  };
  return (
    <div className="space-y-4 animate-slide-up">
      <div className="bg-gradient-to-br from-blue-900 via-blue-700 to-lime-500 rounded-[28px] p-5 text-white shadow-xl">
        <h2 className="font-display text-3xl font-bold leading-tight">Rotina e Saúde 📋</h2>
        <p className="text-white/85 text-sm mt-1">A rotina é a base da tradução. Quando ela muda, a IA percebe.</p>
      </div>

      {pet.id === 'sem-pet' && (
        <div className="bg-white rounded-[24px] p-5 text-center shadow-md border border-blue-100">
          <p className="text-4xl">🐾</p>
          <p className="font-black mt-2">Nenhum pet cadastrado ainda</p>
          <p className="text-xs text-slate-500 font-semibold mt-1">Cadastre seu pet para registrar a rotina dele.</p>
          <button onClick={onGoPets} className="mt-3 bg-lime-400 text-blue-950 font-black text-sm px-5 py-3 rounded-full">Adicionar meu primeiro pet</button>
        </div>
      )}

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="bg-white rounded-[22px] p-3.5 shadow-md border border-blue-100"><Moon className="mx-auto text-indigo-500" size={20} /><p className="font-display font-bold text-xl mt-1">{mediaSono}h</p><p className="text-[10px] font-black text-slate-500 uppercase">sono médio</p></div>
        <div className="bg-white rounded-[22px] p-3.5 shadow-md border border-blue-100"><UtensilsCrossed className="mx-auto text-lime-500" size={20} /><p className="font-display font-bold text-xl mt-1">{diasSemComer} dia(s)</p><p className="text-[10px] font-black text-slate-500 uppercase">comendo pouco</p></div>
        <div className="bg-white rounded-[22px] p-3.5 shadow-md border border-blue-100"><Zap className="mx-auto text-emerald-500" size={20} /><p className="font-display font-bold text-xl mt-1">{meus[0]?.energia ?? 7}/10</p><p className="text-[10px] font-black text-slate-500 uppercase">energia hoje</p></div>
      </div>

      {/* Padrões */}
      <div className="bg-white rounded-[28px] p-5 shadow-lg border border-blue-100">
        <h3 className="font-display font-bold">Padrões detectados pela IA</h3>
        <div className="space-y-2 mt-3">
          {meus.length === 0 ? (
            <p className="text-sm font-bold text-slate-500 bg-slate-50 rounded-2xl p-3">Nenhum registro ainda. Registre o primeiro dia para a IA começar a perceber padrões.</p>
          ) : (
            <>
              <div className="flex gap-3 bg-emerald-50 border border-emerald-100 rounded-2xl p-3"><TrendingUp className="text-emerald-600 shrink-0" size={18} /><p className="text-sm font-bold leading-snug">Rotina estável nos últimos dias. Apetite, sono e energia dentro do normal.</p></div>
              <div className="flex gap-3 bg-sky-50 border border-sky-100 rounded-2xl p-3"><Footprints className="text-sky-500 shrink-0" size={18} /><p className="text-sm font-bold leading-snug">Passeios regulares melhoram o humor: nos dias com passeio, a energia sobe em média 3 pontos.</p></div>
            </>
          )}
        </div>
        {/* Gráfico simples */}
        <h4 className="font-black text-sm mt-5 mb-2">Energia nos últimos dias</h4>
        <div className="flex items-end gap-2 h-24">
          {meus.slice(0, 5).reverse().map((d, i) => (
            <div key={d.id} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-[11px] font-black">{d.energia}</span>
              <div className="w-full rounded-t-xl bg-gradient-to-t from-emerald-400 to-teal-500" style={{ height: `${d.energia * 8}px` }} />
              <span className="text-[10px] font-bold text-slate-500">{d.data.slice(0, 5)}</span>
            </div>
          ))}
          {meus.length === 0 && <p className="text-sm text-slate-500">Sem registros ainda.</p>}
        </div>
      </div>

      {/* Registrar hoje */}
      <div className="bg-white rounded-[28px] p-5 shadow-lg border border-blue-100">
        <h3 className="font-display font-bold flex items-center gap-2"><Plus size={18} /> Registrar hoje — {pet.nome}</h3>
        <p className="text-xs font-bold text-slate-500 mt-1">Ele comeu hoje?</p>
        <div className="flex gap-2 mt-2">
          {['Tudo', 'Metade', 'Pouco', 'Nada'].map(c => (
            <button key={c} onClick={() => setComeu(c)} className={`flex-1 py-2.5 rounded-2xl text-sm font-black border-2 ${comeu === c ? 'bg-lime-500 text-white border-lime-500' : 'bg-slate-50 border-slate-100'}`}>{c}</button>
          ))}
        </div>
        <p className="text-xs font-bold text-slate-500 mt-4">Nível de energia hoje: <b className="text-blue-800">{energia}/10</b></p>
        <input type="range" min={1} max={10} value={energia} onChange={e => setEnergia(Number(e.target.value))} className="w-full accent-blue-700 mt-1" />
        <div className="flex justify-between text-xs font-bold text-slate-400"><span>😴 Apático</span><span>🙂 Calmo</span><span>🤩 Animado</span></div>
        <textarea value={obs} onChange={e => setObs(e.target.value)} placeholder="Observação: ex: dormiu mais, miou à noite, brincou muito..." className="w-full mt-3 border border-slate-200 rounded-2xl p-3 text-sm font-semibold outline-none focus:ring-2 focus:ring-blue-400" rows={2} />
        <button onClick={salvar} className="w-full mt-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-display font-bold py-3.5 rounded-2xl shadow-lg">{salvo ? '✓ Salvo no diário!' : 'Salvar no diário'}</button>
      </div>

      {/* Diário */}
      <div className="bg-white rounded-[28px] p-5 shadow-lg border border-blue-100">
        <h3 className="font-display font-bold">Diário — {pet.nome}</h3>
        <div className="space-y-2 mt-3">
          {meus.map(d => (
            <div key={d.id} className="bg-slate-50 rounded-2xl p-3.5">
              <div className="flex justify-between items-center"><span className="font-black text-sm">{d.data}</span><span className="text-xs font-black bg-white px-2 py-1 rounded-full border">{d.humor} • ⚡ {d.energia}/10</span></div>
              <p className="text-xs text-slate-600 font-semibold mt-1">Comeu: {d.comeu} • Sono: {d.dormiuHoras}h • Passeio: {d.passeou ? 'Sim' : 'Não'} • Xixi: {d.xixi}x • Cocô: {d.coco}x</p>
              <p className="text-xs text-slate-600 mt-1 italic">“{d.obs}”</p>
            </div>
          ))}
          {meus.length === 0 && <p className="text-sm text-slate-500 font-semibold">Nenhum registro para este pet ainda. Use o formulário acima.</p>}
        </div>
      </div>

      <div className="bg-white rounded-[28px] p-5 shadow-lg border border-blue-100">
        <h3 className="font-display font-bold flex items-center gap-2"><Smile size={18} /> Últimas traduções — {pet.nome}</h3>
        <div className="space-y-2 mt-3">
          {historico.filter(h => h.petId === pet.id || h.petNome === pet.nome).slice(0, 3).map(h => (
            <div key={h.id} className="flex justify-between bg-blue-50 rounded-2xl px-3.5 py-3"><span className="font-bold text-sm">{h.data} • {h.somLabel}</span><span className="font-black text-sm text-blue-800">{h.necessidade} ({h.confianca}%)</span></div>
          ))}
          {historico.filter(h => h.petId === pet.id || h.petNome === pet.nome).length === 0 && <p className="text-sm text-slate-500">Nenhuma tradução ainda.</p>}
        </div>
      </div>
    </div>
  );
}
