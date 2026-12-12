import { Search, Mic, Heart, CalendarDays, Stethoscope, History, Siren, Sparkles, TrendingUp, ChevronRight } from 'lucide-react';
import { Pet, Translation, Screen } from '../data';
import Pet3D from './Pet3D';
import { BrandHero, FeatureCards, NeonWave } from './Brand';
import cachorroModelo from '../assets/pet-modelo-cachorro.webp';

interface Props {
  pets: Pet[]; selectedPet: Pet; onSelectPet: (id: string) => void;
  historico: Translation[]; alertaAtivo: boolean; busca: string; setBusca: (v: string) => void;
  onGo: (s: Screen) => void; onTraduzir: () => void;
}

export default function Home({ pets, selectedPet, onSelectPet, historico, alertaAtivo, busca, setBusca, onGo, onTraduzir }: Props) {
  const doDia = historico[0];
  const filtrados = pets.filter(p => p.nome.toLowerCase().includes(busca.toLowerCase()) || p.raca.toLowerCase().includes(busca.toLowerCase()));
  return (
    <div className="space-y-4 animate-slide-up">
      {/* HERO — modelo da tela inicial do Mauro */}
      <div className="hero-blue paw-bg rounded-[32px] p-5 sm:p-6 text-white shadow-2xl relative overflow-hidden">
        <div className="grid grid-cols-[1fr_40%] gap-3 items-stretch relative z-10">
          <div className="min-w-0">
            <BrandHero />
            <div className="mt-4"><FeatureCards compact /></div>
          </div>
          <img src={cachorroModelo} alt="Cachorro de óculos verdes segurando um celular com a logo PetTradutor" className="w-full h-full min-h-[330px] rounded-[26px] border-2 border-lime-400/80 shadow-[0_0_30px_rgba(132,255,0,.40)] object-cover object-top" />
        </div>
        <button onClick={onTraduzir} className="relative z-10 mt-4 w-full sm:w-auto bg-lime-400 text-blue-900 font-display font-bold px-6 py-3.5 rounded-full shadow-xl flex items-center justify-center gap-2 hover:scale-105 transition-transform"><Mic size={18} /> Traduzir meu pet agora</button>
        <div className="relative z-10 mt-4 flex items-center gap-4 rounded-[24px] border border-cyan-400/50 bg-blue-950/55 p-3">
          <Pet3D especie={selectedPet.especie} className="w-24 shrink-0 rounded-[20px] border-2 border-lime-400 shadow-[0_0_22px_rgba(132,255,0,.35)] overflow-hidden bg-white/10 aspect-[2/3]" />
          <div>
            <p className="font-display font-bold text-lg leading-tight">{selectedPet.id === 'sem-pet' ? 'Cachorro em 3D' : `${selectedPet.nome} em 3D`}</p>
            <p className="text-xs font-semibold text-cyan-100/85 leading-relaxed mt-1">{selectedPet.id === 'sem-pet' ? 'Cadastre seu pet em Meu Pet. Se for gato, o gato 3D aparece aqui e no Tradutor.' : `O ${selectedPet.especie === 'Gato' ? 'gato' : 'cachorro'} de óculos aparece aqui e no Tradutor.`}</p>
            <span className="inline-flex items-center gap-1 mt-2 bg-white/15 backdrop-blur px-3 py-1 rounded-full text-[11px] font-black tracking-wide"><Sparkles size={12} /> IA QUE ENTENDE SEU PET</span>
          </div>
        </div>
        <div className="relative z-10 flex gap-2 mt-4">
          <div className="bg-white/15 backdrop-blur rounded-2xl px-3 py-2 flex-1 text-center"><p className="font-display font-bold text-lg leading-none">{historico.length}</p><p className="text-[10px] font-bold opacity-80">traduções</p></div>
          <div className="bg-white/15 backdrop-blur rounded-2xl px-3 py-2 flex-1 text-center"><p className="font-display font-bold text-lg leading-none">{pets.length} {pets.length === 1 ? 'pet' : 'pets'}</p><p className="text-[10px] font-bold opacity-80">na família</p></div>
          <div className="bg-white/15 backdrop-blur rounded-2xl px-3 py-2 flex-1 text-center"><p className="font-display font-bold text-lg leading-none">{historico.length ? `${Math.round(historico.reduce((a, h) => a + h.confianca, 0) / historico.length)}%` : '—'}</p><p className="text-[10px] font-bold opacity-80">acerto médio</p></div>
        </div>
        <NeonWave className="absolute -bottom-3 left-0 w-full h-16 opacity-80 pointer-events-none" />
      </div>

      {/* BUSCA */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input value={busca} onChange={e => setBusca(e.target.value)} placeholder="Buscar pet, raça ou tradução..." className="w-full bg-white border border-blue-100 shadow-md rounded-full pl-11 pr-4 py-3.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-blue-400" />
      </div>

      {/* ALERTA */}
      {alertaAtivo && (
        <button onClick={() => onGo('vet')} className="w-full bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-[24px] p-4 shadow-xl flex items-center gap-3 text-left animate-pop">
          <span className="bg-white/20 p-2.5 rounded-2xl"><Siren size={22} /></span>
          <span className="flex-1"><span className="font-display font-bold block">Alerta de saúde ativo!</span><span className="text-xs font-semibold text-white/85">Um padrão de atenção foi detectado. Toque para ver o veterinário.</span></span>
          <ChevronRight size={20} />
        </button>
      )}

      {/* TRADUÇÃO DO DIA */}
      {doDia && (
        <div className="bg-white rounded-[28px] p-5 shadow-lg border border-blue-100">
          <div className="flex items-center justify-between"><h2 className="font-display font-bold text-lg flex items-center gap-2">✨ Tradução do dia</h2><span className="text-[11px] font-black bg-blue-100 text-blue-800 px-2.5 py-1 rounded-full">{doDia.data} • {doDia.hora}</span></div>
          <div className="flex items-center gap-3 mt-3">
            <span className="text-5xl">'🐾'</span>
            <div><p className="font-black">{doDia.petNome} disse:</p><p className="font-display text-2xl font-bold text-blue-800 leading-tight">“Provavelmente {doDia.necessidade.toLowerCase()}”</p><p className="text-xs text-slate-500 font-bold">{doDia.somLabel} • {doDia.posturaLabel} • {doDia.confianca}% de confiança</p></div>
          </div>
          <button onClick={() => onGo('historico')} className="mt-3 w-full bg-blue-50 text-blue-800 font-black text-sm py-2.5 rounded-2xl">Ver todas as traduções</button>
        </div>
      )}

      {/* MEUS PETS */}
      <div>
        <div className="flex items-center justify-between px-1 mb-2"><h2 className="font-display font-bold text-lg">Meus pets</h2><button onClick={() => onGo('pets')} className="text-xs font-black text-blue-700">Ver todos →</button></div>
        <div className="grid grid-cols-3 gap-2.5">
          {filtrados.map(p => (
            <button key={p.id} onClick={() => onSelectPet(p.id)} className={`bg-gradient-to-br ${p.grad} rounded-[24px] p-3.5 text-white text-left shadow-lg relative overflow-hidden transition-transform hover:scale-[1.03] ${selectedPet.id === p.id ? 'ring-4 ring-lime-400/70' : ''}`}>
              <span className="text-4xl block animate-floaty">{p.emoji}</span>
              <p className="font-display font-bold mt-2 leading-none">{p.nome}</p>
              <p className="text-[11px] font-bold opacity-85 mt-0.5">{p.raca}</p>
              <p className="text-[10px] font-bold bg-white/20 rounded-full px-2 py-0.5 inline-block mt-2">{selectedPet.id === p.id ? '● Selecionado' : p.especie}</p>
            </button>
          ))}
        </div>
        {pets.length === 0 && (
          <div className="bg-white rounded-[24px] p-5 text-center shadow-md border border-blue-100">
            <p className="text-4xl">🐾</p>
            <p className="font-black mt-2">Nenhum pet cadastrado ainda</p>
            <p className="text-xs text-slate-500 font-semibold mt-1">Cadastre o seu primeiro pet para começar.</p>
            <button onClick={() => onGo('pets')} className="mt-3 bg-lime-400 text-blue-950 font-black text-sm px-5 py-3 rounded-full">Adicionar meu primeiro pet</button>
          </div>
        )}
        {pets.length > 0 && filtrados.length === 0 && <p className="text-sm text-slate-500 bg-white rounded-2xl p-4 text-center font-semibold">Nenhum pet encontrado para “{busca}”.</p>}
      </div>

      {/* ATALHOS */}
      <div>
        <h2 className="font-display font-bold text-lg px-1 mb-2">Atalhos rápidos</h2>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { icon: Mic, label: 'Tradutor', desc: 'Gravar e traduzir', cor: 'bg-blue-700', go: 'tradutor' as Screen },
            { icon: Heart, label: 'Postura', desc: 'O que o corpo diz', cor: 'bg-cyan-500', go: 'postura' as Screen },
            { icon: CalendarDays, label: 'Rotina e Saúde', desc: 'Diário e gráficos', cor: 'bg-emerald-500', go: 'rotina' as Screen },
            { icon: Stethoscope, label: 'Veterinário', desc: 'Teleconsulta e alerta', cor: 'bg-blue-600', go: 'vet' as Screen },
            { icon: History, label: 'Histórico', desc: 'Todas as traduções', cor: 'bg-lime-500', go: 'historico' as Screen },
            { icon: TrendingUp, label: 'Meu Pet', desc: 'Perfil e vacinas', cor: 'bg-lime-500', go: 'pets' as Screen },
          ].map(a => (
            <button key={a.label} onClick={() => onGo(a.go)} className="bg-white rounded-[24px] p-4 shadow-md border border-blue-100 text-left flex items-start gap-3 hover:scale-[1.02] transition-transform">
              <span className={`${a.cor} text-white p-2.5 rounded-2xl shrink-0`}><a.icon size={20} /></span>
              <span><span className="font-black text-sm block">{a.label}</span><span className="text-[11px] text-slate-500 font-semibold">{a.desc}</span></span>
            </button>
          ))}
        </div>
      </div>

      {/* ROTINA HOJE */}
      <div className="bg-white rounded-[28px] p-5 shadow-lg border border-blue-100">
        <h2 className="font-display font-bold text-lg">Rotina de hoje{selectedPet.id !== 'sem-pet' ? ` — ${selectedPet.nome}` : ''}</h2>
        {selectedPet.id === 'sem-pet' ? (
          <>
            <p className="text-sm text-slate-500 font-semibold mt-2">Depois de cadastrar seu pet, você registra aqui como foi o dia dele.</p>
            <button onClick={() => onGo('pets')} className="mt-3 w-full bg-lime-400 text-blue-950 font-black text-sm py-3 rounded-2xl">Adicionar meu primeiro pet</button>
          </>
        ) : (
          <>
            <p className="text-sm text-slate-500 font-semibold mt-2">Registre alimentação, sono, passeio e energia para a IA perceber mudanças na rotina.</p>
            <button onClick={() => onGo('rotina')} className="mt-3 w-full bg-blue-800 text-white font-black text-sm py-3 rounded-2xl">Registrar rotina de hoje</button>
          </>
        )}
      </div>
    </div>
  );
}
