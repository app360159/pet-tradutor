import { useState } from 'react';
import { Syringe, Clock, UtensilsCrossed, Fingerprint, Heart, Plus, CheckCircle2 } from 'lucide-react';
import { Pet } from '../data';

interface Props {
  pets: Pet[]; selectedPet: Pet; onSelect: (id: string) => void;
  onTraduzir: () => void; onAddPet: (pet: Pet) => void;
}

export default function Pets({ pets, selectedPet, onSelect, onTraduzir, onAddPet }: Props) {
  const [mostrarForm, setMostrarForm] = useState(pets.length === 0);
  const [nome, setNome] = useState('');
  const [especie, setEspecie] = useState<'Cão' | 'Gato'>('Cão');
  const [raca, setRaca] = useState('');
  const [idade, setIdade] = useState('');
  const [peso, setPeso] = useState('');
  const [erro, setErro] = useState('');
  const temPet = pets.length > 0 && selectedPet.id !== 'sem-pet';

  const salvar = () => {
    if (!nome.trim()) { setErro('Informe o nome do seu pet.'); return; }
    const novo: Pet = {
      id: 'pet-' + Date.now().toString(36),
      nome: nome.trim(), especie,
      raca: raca.trim() || 'Sem raça definida',
      idade: idade.trim() || '—', peso: peso.trim() || '—', sexo: '—',
      emoji: especie === 'Gato' ? '🐱' : '🐶',
      grad: especie === 'Gato' ? 'from-blue-800 via-cyan-500 to-lime-400' : 'from-lime-400 via-orange-500 to-rose-500',
      cor: '#00cfff', personalidade: '', alimentacao: '', chip: '', vacinas: [], rotina: [],
    };
    onAddPet(novo);
    setNome(''); setRaca(''); setIdade(''); setPeso(''); setErro('');
    setMostrarForm(false);
  };

  const inputCls = 'w-full bg-white border border-blue-100 shadow-sm rounded-2xl px-4 py-3.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-blue-400';
  const labelCls = 'block text-xs font-black text-slate-600 mb-1.5 ml-1';

  return (
    <div className="space-y-4 animate-slide-up">
      <h2 className="font-display text-2xl font-bold px-1">Meu Pet</h2>

      {temPet && (
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {pets.map(p => (
            <button key={p.id} onClick={() => onSelect(p.id)} className={`shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-full font-black text-sm border-2 ${selectedPet.id === p.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-blue-100 text-slate-700'}`}>{p.emoji} {p.nome}</button>
          ))}
          <button onClick={() => setMostrarForm(v => !v)} className="shrink-0 flex items-center gap-1 px-4 py-2.5 rounded-full font-black text-sm bg-blue-100 text-blue-800 border-2 border-blue-200"><Plus size={16} /> Adicionar pet</button>
        </div>
      )}

      {!temPet && (
        <div className="hero-blue paw-bg rounded-[32px] p-6 text-white shadow-2xl text-center relative overflow-hidden">
          <p className="text-6xl relative z-10">🐾</p>
          <h3 className="font-display text-2xl font-bold mt-3 relative z-10">Nenhum pet cadastrado ainda</h3>
          <p className="text-sm text-cyan-100 font-semibold mt-1 relative z-10">Cadastre o seu primeiro pet para começar a traduzir.</p>
        </div>
      )}

      {mostrarForm && (
        <div className="bg-white rounded-[28px] p-5 shadow-lg border border-blue-100 space-y-4">
          <h3 className="font-display font-bold text-lg flex items-center gap-2"><Plus size={18} /> {temPet ? 'Adicionar pet' : 'Adicionar meu primeiro pet'}</h3>
          <div><label className={labelCls}>Nome do pet</label><input className={inputCls} value={nome} onChange={e => setNome(e.target.value)} placeholder="Nome do seu pet" /></div>
          <div>
            <label className={labelCls}>Espécie</label>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => setEspecie('Cão')} className={`py-3 rounded-2xl font-black text-sm border-2 ${especie === 'Cão' ? 'bg-lime-400 text-blue-950 border-lime-400' : 'bg-slate-50 border-slate-100'}`}>🐶 Cachorro</button>
              <button onClick={() => setEspecie('Gato')} className={`py-3 rounded-2xl font-black text-sm border-2 ${especie === 'Gato' ? 'bg-lime-400 text-blue-950 border-lime-400' : 'bg-slate-50 border-slate-100'}`}>🐱 Gato</button>
            </div>
          </div>
          <div><label className={labelCls}>Raça</label><input className={inputCls} value={raca} onChange={e => setRaca(e.target.value)} placeholder="Raça do seu pet" /></div>
          <div className="grid grid-cols-2 gap-2">
            <div><label className={labelCls}>Idade</label><input className={inputCls} value={idade} onChange={e => setIdade(e.target.value)} placeholder="Ex.: 2 anos" /></div>
            <div><label className={labelCls}>Peso</label><input className={inputCls} value={peso} onChange={e => setPeso(e.target.value)} placeholder="Ex.: 8 kg" /></div>
          </div>
          {erro && <p className="bg-red-50 border border-red-200 text-red-700 text-sm font-bold rounded-2xl p-3">{erro}</p>}
          <button onClick={salvar} className="w-full bg-lime-400 text-blue-950 font-display font-bold py-3.5 rounded-2xl shadow-lg">Salvar meu pet</button>
        </div>
      )}

      {temPet && (
        <>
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
            {selectedPet.personalidade && <p className="relative text-sm text-white/90 leading-relaxed mt-4 bg-black/15 rounded-2xl p-3">{selectedPet.personalidade}</p>}
            <button onClick={onTraduzir} className="relative mt-4 bg-lime-400 text-blue-950 font-display font-bold px-5 py-3 rounded-full shadow-lg text-sm">Traduzir o {selectedPet.nome} agora →</button>
          </div>

          <div className="bg-white rounded-[28px] p-5 shadow-lg border border-blue-100">
            <h3 className="font-display font-bold flex items-center gap-2"><span className="bg-emerald-100 p-2 rounded-xl"><Syringe size={18} className="text-emerald-600" /></span> Vacinas</h3>
            {selectedPet.vacinas.length ? (
              <div className="space-y-2 mt-3">
                {selectedPet.vacinas.map(v => (
                  <div key={v.nome} className="flex items-center justify-between bg-slate-50 rounded-2xl px-3.5 py-3">
                    <span className="flex items-center gap-2 font-bold text-sm"><CheckCircle2 size={16} className="text-emerald-500" /> {v.nome}</span>
                    <span className="text-right"><span className="block text-xs font-bold text-slate-600">{v.data}</span><span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${v.status === 'Em dia' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{v.status}</span></span>
                  </div>
                ))}
              </div>
            ) : <p className="text-sm text-slate-500 font-semibold mt-3">Nenhuma vacina cadastrada ainda.</p>}
          </div>

          <div className="bg-white rounded-[28px] p-5 shadow-lg border border-blue-100">
            <h3 className="font-display font-bold flex items-center gap-2"><span className="bg-blue-100 p-2 rounded-xl"><Clock size={18} className="text-blue-700" /></span> Rotina dele</h3>
            {selectedPet.rotina.length ? (
              <div className="mt-3 space-y-2">
                {selectedPet.rotina.map((r, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="bg-blue-700 text-white text-xs font-black px-2.5 py-1.5 rounded-full shrink-0">{r.hora}</span>
                    <span className="text-2xl">{r.icone}</span>
                    <span className="font-bold text-sm">{r.atividade}</span>
                  </div>
                ))}
              </div>
            ) : <p className="text-sm text-slate-500 font-semibold mt-3">Nenhuma rotina cadastrada ainda. Registre o dia na aba Saúde.</p>}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-white rounded-[24px] p-4 shadow-md border border-blue-100"><UtensilsCrossed className="text-lime-400" size={20} /><p className="font-black text-sm mt-2">Alimentação</p><p className="text-xs text-slate-600 leading-relaxed mt-1">{selectedPet.alimentacao || 'Ainda não cadastrada.'}</p></div>
            <div className="bg-white rounded-[24px] p-4 shadow-md border border-blue-100"><Fingerprint className="text-blue-600" size={20} /><p className="font-black text-sm mt-2">Microchip</p><p className="text-xs text-slate-600 leading-relaxed mt-1">{selectedPet.chip || 'Ainda não cadastrado.'}</p></div>
          </div>
          <div className="bg-gradient-to-r from-blue-700 to-cyan-500 rounded-[24px] p-4 text-white flex items-center gap-3 shadow-lg"><Heart size={24} /><p className="text-sm font-bold leading-snug">Dica da IA: {selectedPet.nome} aprende com cada tradução. Quanto mais você traduz, mais precisa fica a leitura dele.</p></div>
        </>
      )}
    </div>
  );
}
