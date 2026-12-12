import { useState } from 'react';
import { FlaskConical, ChevronUp, ChevronDown, RotateCcw, Zap, Siren, Clock, Volume2, Eye, UtensilsCrossed, Moon, Footprints } from 'lucide-react';

interface Props {
  onSimSom: (som: string) => void;
  onSimPostura: (postura: string) => void;
  onSimRotina: (tipo: 'naoComeu' | 'dormiuDemais' | 'naoPasseou') => void;
  onAlerta: () => void;
  onAcelerar: () => void;
  onReset: () => void;
  flags: { naoComeu: boolean; dormiuDemais: boolean; naoPasseou: boolean; diasDoente: number };
  alertaAtivo: boolean;
}

export default function SimBar({ onSimSom, onSimPostura, onSimRotina, onAlerta, onAcelerar, onReset, flags, alertaAtivo }: Props) {
  const [aberto, setAberto] = useState(false);
  return (
    <div className="fixed bottom-[76px] left-0 right-0 z-40 px-3">
      <div className="max-w-3xl mx-auto">
        <div className="rounded-3xl bg-slate-900/95 backdrop-blur text-white shadow-2xl border border-lime-400/50 overflow-hidden">
          <button onClick={() => setAberto(!aberto)} className="w-full flex items-center justify-between px-4 py-3">
            <span className="flex items-center gap-2 font-display font-semibold text-sm">
              <span className="bg-gradient-to-r from-lime-400 to-pink-500 rounded-full p-1.5"><FlaskConical size={16} /></span>
              MODO SIMULAÇÃO — teste como se fosse de verdade
              {alertaAtivo && <span className="bg-red-500 text-[10px] px-2 py-0.5 rounded-full animate-pulse">ALERTA VET ATIVO</span>}
            </span>
            {aberto ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
          </button>
          {aberto && (
            <div className="px-4 pb-4 space-y-3 animate-slide-up">
              <div>
                <p className="text-[11px] font-bold text-lime-300 uppercase tracking-wide flex items-center gap-1 mb-1.5"><Volume2 size={12} /> Simular som — vai direto para o Tradutor e analisa</p>
                <div className="flex flex-wrap gap-1.5">
                  {[['latido-agudo', '🔊 Latido agudo'], ['latido-grave', '📢 Latido grave'], ['miado-insistente', '😾 Miado insistente'], ['miado-agudo', '🙀 Miado agudo'], ['choramingo', '😢 Choramingo'], ['ronronado', '😻 Ronronado']].map(([id, label]) => (
                    <button key={id} onClick={() => onSimSom(id)} className="bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold px-3 py-2 rounded-full">{label}</button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[11px] font-bold text-lime-300 uppercase tracking-wide flex items-center gap-1 mb-1.5"><Eye size={12} /> Simular postura</p>
                <div className="flex flex-wrap gap-1.5">
                  {[['tenso', '😬 Tenso'], ['relaxado', '😌 Relaxado'], ['escondido', '🫣 Escondido'], ['lambendo', '👅 Lambendo demais'], ['encolhido', '🤕 Encolhido / dor']].map(([id, label]) => (
                    <button key={id} onClick={() => onSimPostura(id)} className="bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold px-3 py-2 rounded-full">{label}</button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[11px] font-bold text-lime-300 uppercase tracking-wide flex items-center gap-1 mb-1.5"><Clock size={12} /> Simular rotina</p>
                <div className="flex flex-wrap gap-1.5">
                  <button onClick={() => onSimRotina('naoComeu')} className={`text-xs font-bold px-3 py-2 rounded-full border ${flags.naoComeu ? 'bg-lime-500 text-slate-900 border-lime-400' : 'bg-white/10 border-white/15'}`}><UtensilsCrossed size={12} className="inline mr-1" />Não comeu hoje {flags.naoComeu ? '✓' : ''}</button>
                  <button onClick={() => onSimRotina('dormiuDemais')} className={`text-xs font-bold px-3 py-2 rounded-full border ${flags.dormiuDemais ? 'bg-lime-500 text-slate-900 border-lime-400' : 'bg-white/10 border-white/15'}`}><Moon size={12} className="inline mr-1" />Dormiu demais {flags.dormiuDemais ? '✓' : ''}</button>
                  <button onClick={() => onSimRotina('naoPasseou')} className={`text-xs font-bold px-3 py-2 rounded-full border ${flags.naoPasseou ? 'bg-lime-500 text-slate-900 border-lime-400' : 'bg-white/10 border-white/15'}`}><Footprints size={12} className="inline mr-1" />Não passeou {flags.naoPasseou ? '✓' : ''}</button>
                </div>
                <p className="text-[11px] text-slate-300 mt-1">Dias com padrão de doença: <b className="text-lime-300">{flags.diasDoente}</b> — combine “não comeu + dormiu demais” por 2–3 dias para disparar o alerta.</p>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1">
                <button onClick={onAcelerar} className="bg-gradient-to-r from-blue-600 to-blue-800 text-xs font-black px-2 py-2.5 rounded-2xl flex items-center justify-center gap-1"><Zap size={14} /> Acelerar tempo +1 dia</button>
                <button onClick={onAlerta} className="bg-gradient-to-r from-red-500 to-rose-600 text-xs font-black px-2 py-2.5 rounded-2xl flex items-center justify-center gap-1"><Siren size={14} /> Disparar alerta vet</button>
                <button onClick={onReset} className="bg-white/10 border border-white/20 text-xs font-black px-2 py-2.5 rounded-2xl flex items-center justify-center gap-1"><RotateCcw size={14} /> Resetar tudo</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
