import { useRef, useState } from 'react';
import { Mic, Sparkles, Brain, CheckCircle2, AlertTriangle, ArrowRight, AudioWaveform, Heart, Play, Square, Camera } from 'lucide-react';
import { Pet, SOUNDS, POSTURES, NEED_META } from '../data';
import type { Analise } from '../engine';
import { iaConfigurada } from '../lib/ia';
import Pet3D from './Pet3D';

interface Props {
  pet: Pet; somSel: string; setSomSel: (v: string) => void;
  posturaSel: string; setPosturaSel: (v: string) => void;
  analyzing: boolean; resultado: Analise | null; gravando: boolean;
  onGravar: () => void; onAnalisar: () => void; onIrVet: () => void;
  onAnalisarReal?: (somId: string, metricas: { duracaoSeg: number; volume: number; freqHz: number }, audioBlob?: Blob) => void;
}

export default function Translator({ pet, somSel, setSomSel, posturaSel, setPosturaSel, analyzing, resultado, gravando, onGravar, onAnalisar, onIrVet, onAnalisarReal }: Props) {
  const meta = resultado ? NEED_META[resultado.necessidade] || NEED_META['Quer carinho'] : null;
  const sons = SOUNDS.filter(s => s.especie === pet.especie || s.especie === 'Ambos');
  const sonsOutros = SOUNDS.filter(s => s.especie !== pet.especie);
  // ---- Gravação REAL free, no próprio aparelho (MediaRecorder + Web Audio) ----
  const [gravandoReal, setGravandoReal] = useState(false);
  const [tempoGrav, setTempoGrav] = useState(0);
  const [audioUrl, setAudioUrl] = useState('');
  const [metricas, setMetricas] = useState<{ duracaoSeg: number; volume: number; freqHz: number } | null>(null);
  const [erroGrav, setErroGrav] = useState('');
  const [fotoPostura, setFotoPostura] = useState('');
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerGravRef = useRef<number | null>(null);

  const analisarAudio = async (blob: Blob) => {
    try {
      const buf = await blob.arrayBuffer();
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new Ctx();
      const audio = await ctx.decodeAudioData(buf.slice(0));
      const canal = audio.getChannelData(0);
      let soma = 0; let cruzamentos = 0;
      for (let i = 0; i < canal.length; i++) { soma += canal[i] * canal[i]; if (i > 0 && (canal[i - 1] < 0) !== (canal[i] < 0)) cruzamentos++; }
      const volume = Math.min(100, Math.round(Math.sqrt(soma / Math.max(1, canal.length)) * 400));
      const freqHz = Math.round((cruzamentos / 2) / Math.max(0.1, audio.duration));
      const m = { duracaoSeg: Math.round(audio.duration * 10) / 10, volume, freqHz };
      setMetricas(m);
      await ctx.close().catch(() => undefined);
      return m;
    } catch { return null; }
  };

  const somPelasMetricas = (m: { duracaoSeg: number; volume: number; freqHz: number }) => {
    if (pet.especie === 'Gato') return m.freqHz > 900 ? 'miado-agudo' : m.freqHz > 500 ? 'miado-insistente' : 'miado-baixo';
    if (m.freqHz > 800 && m.duracaoSeg > 0.8) return 'choramingo';
    if (m.freqHz > 650) return 'latido-agudo';
    if (m.freqHz < 300 && m.duracaoSeg > 1) return 'rosnado';
    if (m.freqHz < 350) return 'latido-grave';
    return 'latido-curto';
  };

  const iniciarGravacaoReal = async () => {
    setErroGrav(''); setMetricas(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunksRef.current = [];
      rec.ondataavailable = (e) => { if (e.data.size) chunksRef.current.push(e.data); };
      rec.onstop = async () => {
        stream.getTracks().forEach((tr) => tr.stop());
        if (timerGravRef.current) window.clearInterval(timerGravRef.current);
        setGravandoReal(false);
        const blob = new Blob(chunksRef.current, { type: rec.mimeType || 'audio/webm' });
        setAudioUrl(URL.createObjectURL(blob));
        const m = await analisarAudio(blob);
        if (m && onAnalisarReal) onAnalisarReal(somPelasMetricas(m), m, blob);
        else if (onAnalisarReal) onAnalisarReal(somSel, { duracaoSeg: tempoGrav, volume: 0, freqHz: 0 }, blob);
      };
      recorderRef.current = rec;
      rec.start();
      setGravandoReal(true); setTempoGrav(0);
      timerGravRef.current = window.setInterval(() => setTempoGrav((s) => s + 1), 1000);
    } catch {
      setErroGrav('Não consegui usar o microfone. Autorize o microfone no navegador, ou use um som simulado abaixo.');
    }
  };
  const pararGravacaoReal = () => recorderRef.current?.stop();

  const aoEscolherFoto = (arquivo: File | undefined) => {
    if (!arquivo) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const escala = Math.min(1, 320 / Math.max(img.width, img.height));
      canvas.width = Math.round(img.width * escala); canvas.height = Math.round(img.height * escala);
      canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height);
      const mini = canvas.toDataURL('image/jpeg', 0.7);
      setFotoPostura(mini);
      try { localStorage.setItem('pettradutor_foto_postura', mini); } catch { /* miniatura é só visual */ }
      URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(arquivo);
  };

  return (
    <div className="space-y-4 animate-slide-up">
      <div className="hero-blue paw-bg rounded-[28px] p-5 text-white shadow-xl relative overflow-hidden">
        <div className="flex gap-4 items-start">
          <div className="flex-1 min-w-0">
            <p className="text-xs font-black uppercase tracking-widest text-white/80">Tradutor ao vivo</p>
            <h2 className="font-display text-3xl font-bold leading-tight mt-1">O que o {pet.nome}<br />está dizendo?</h2>
            <p className="text-white/85 text-sm mt-2">Grave o som, escolha a postura e a IA cruza tudo com a rotina dele.</p>
          </div>
          <Pet3D especie={pet.especie} className="w-20 sm:w-24 shrink-0 rounded-[20px] border-4 border-lime-400 shadow-xl -rotate-2 overflow-hidden bg-white/10 aspect-[2/3]" />
        </div>
        <div className="flex items-center gap-2 mt-4">
          <span className="bg-white/20 backdrop-blur px-3 py-1.5 rounded-full text-xs font-bold">{pet.emoji} {pet.nome} • {pet.raca}</span>
          <span className="bg-white text-blue-800 px-3 py-1.5 rounded-full text-xs font-black">IA ativa</span>
        </div>
      </div>

      {/* Gravar */}
      <div className="bg-white rounded-[28px] p-5 shadow-lg border border-blue-100 text-center">
        <button onClick={gravandoReal ? pararGravacaoReal : iniciarGravacaoReal} className={`mx-auto w-28 h-28 rounded-full flex flex-col items-center justify-center text-white shadow-2xl transition-all ${(gravando || gravandoReal) ? 'bg-red-500 animate-bark scale-110' : 'bg-gradient-to-br from-blue-700 to-lime-400 hover:scale-105'} ${analyzing ? 'animate-pulse-ring' : ''}`}>
          {gravandoReal ? <Square size={32} /> : <Mic size={36} />}
          <span className="text-[11px] font-black mt-1">{gravandoReal ? `PARAR ${tempoGrav}s` : gravando ? 'GRAVANDO...' : analyzing ? 'ANALISANDO...' : 'GRAVAR'}</span>
        </button>
        <p className="text-sm text-slate-600 mt-3 font-semibold">{gravandoReal ? `Gravando de verdade... ${tempoGrav}s — toque para parar e analisar` : analyzing ? 'Analisando no seu aparelho: duração, volume, frequência, postura e rotina...' : 'Toque para gravar o latido ou miado de verdade (free, no seu aparelho)'}</p>
        {(gravando || gravandoReal || analyzing) && (
          <div className="flex items-end justify-center gap-1.5 h-12 mt-4">
            {[0.9, 0.5, 1.1, 0.7, 1.3, 0.6, 1.0, 0.8, 1.2, 0.55, 0.95, 0.75, 1.15, 0.65].map((d, i) => (
              <span key={i} className="wave-bar w-2 rounded-full bg-gradient-to-t from-blue-500 via-blue-400 to-lime-400" style={{ height: '100%', animationDuration: `${d}s`, animationDelay: `${i * 0.06}s` }} />
            ))}
          </div>
        )}
        {analyzing && (
          <div className="mt-4 space-y-2 text-left">
            {['Analisando tom e frequência...', ...(iaConfigurada ? ['Consultando a IA do Google com o áudio...'] : []), 'Lendo postura e linguagem corporal...', 'Cruzando com a rotina e o histórico...'].map((t, i) => (
              <div key={t} className="flex items-center gap-2 text-sm font-bold text-blue-800 animate-slide-up" style={{ animationDelay: `${i * 0.4}s` }}><AudioWaveform size={16} /> {t}</div>
            ))}
          </div>
        )}
      </div>


        {erroGrav && <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-2xl p-3 mt-3 font-bold">{erroGrav}</p>}
        {audioUrl && (
          <div className="mt-4 bg-blue-50 border border-blue-100 rounded-2xl p-3">
            <p className="text-xs font-black text-blue-800 uppercase mb-2">Sua gravação — ouça de novo</p>
            <audio controls src={audioUrl} className="w-full" />
            {metricas && <p className="text-xs font-bold text-slate-600 mt-2">Medido no aparelho: {metricas.duracaoSeg}s • volume {metricas.volume}% • frequência aprox. {metricas.freqHz} Hz. {iaConfigurada ? 'Com a chave configurada, o áudio foi enviado à IA do Google para dar as probabilidades.' : 'Análise no aparelho, sem enviar o áudio para IA paga.'}</p>}
          </div>
        )}
        <div className="mt-4 text-left bg-blue-50 border border-blue-100 rounded-2xl p-3">
          <label className="flex items-center gap-2 font-black text-sm text-blue-900 cursor-pointer">
            <Camera size={18} /> Foto do animal para registrar a postura
            <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => aoEscolherFoto(e.target.files?.[0])} />
          </label>
          <p className="text-[11px] text-slate-500 font-semibold mt-1">Tire uma foto ou escolha da galeria. Guardamos só uma miniatura leve neste aparelho e você confirma a postura abaixo — sem enviar para servidor pago.</p>
          {fotoPostura && <img src={fotoPostura} alt="Foto do animal para postura" className="mt-2 rounded-2xl max-h-44 w-full object-cover" />}
        </div>
      {/* Escolher som */}
      <div className="bg-white rounded-[28px] p-5 shadow-lg border border-blue-100">
        <h3 className="font-display font-bold text-lg flex items-center gap-2"><span className="bg-blue-100 p-2 rounded-xl">🔊</span> 1. Qual som você ouviu?</h3>
        <p className="text-xs text-slate-500 font-semibold mt-1">Toque em um som ou use o Modo Simulação lá embaixo.</p>
        <div className="grid grid-cols-2 gap-2 mt-3">
          {sons.map(s => (
            <button key={s.id} onClick={() => setSomSel(s.id)} className={`text-left rounded-2xl border-2 p-3 transition-all ${somSel === s.id ? 'border-blue-700 bg-blue-50 shadow-md scale-[1.02]' : 'border-slate-100 bg-slate-50 hover:border-blue-300'}`}>
              <div className="flex items-center justify-between"><span className="text-2xl">{s.emoji}</span>{somSel === s.id && <CheckCircle2 className="text-blue-700" size={18} />}</div>
              <p className="font-black text-sm mt-1">{s.label}</p>
              <p className="text-[11px] text-slate-500 font-bold">{s.tom} • {s.freq} • {s.duracao}</p>
              <p className="text-[11px] text-slate-600 mt-1 leading-snug">{s.desc}</p>
            </button>
          ))}
        </div>
        <details className="mt-3">
          <summary className="text-xs font-bold text-blue-700 cursor-pointer">Ver sons da outra espécie</summary>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {sonsOutros.map(s => (
              <button key={s.id} onClick={() => setSomSel(s.id)} className={`text-left rounded-2xl border-2 p-3 ${somSel === s.id ? 'border-blue-700 bg-blue-50' : 'border-slate-100 bg-slate-50'}`}>
                <span className="text-xl">{s.emoji}</span><p className="font-black text-xs mt-1">{s.label}</p><p className="text-[11px] text-slate-500 font-bold">{s.tom} • {s.freq}</p>
              </button>
            ))}
          </div>
        </details>
      </div>

      {/* Postura */}
      <div className="bg-white rounded-[28px] p-5 shadow-lg border border-blue-100">
        <h3 className="font-display font-bold text-lg flex items-center gap-2"><span className="bg-orange-100 p-2 rounded-xl">👀</span> 2. Como está a postura dele?</h3>
        <div className="grid grid-cols-4 gap-2 mt-3">
          {POSTURES.map(p => (
            <button key={p.id} onClick={() => setPosturaSel(p.id)} className={`rounded-2xl border-2 p-2.5 text-center transition-all ${posturaSel === p.id ? 'border-lime-400 bg-blue-900/70 shadow-md scale-[1.03]' : 'border-slate-100 bg-slate-50'}`}>
              <span className="text-3xl block">{p.emoji}</span>
              <span className="text-[11px] font-black leading-tight block mt-1">{p.label}</span>
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-600 mt-3 bg-orange-50 border border-orange-100 rounded-2xl p-3 leading-relaxed"><b>{POSTURES.find(p => p.id === posturaSel)?.label}:</b> {POSTURES.find(p => p.id === posturaSel)?.significa}</p>
      </div>

      <button onClick={onAnalisar} disabled={analyzing} className="w-full bg-lime-400 text-blue-900 font-display font-bold text-lg py-4 rounded-[24px] shadow-xl flex items-center justify-center gap-2 hover:scale-[1.01] transition-transform disabled:opacity-60">
        <Sparkles size={22} /> {analyzing ? 'Analisando...' : 'TRADUZIR AGORA'} <ArrowRight size={20} />
      </button>

      {/* Resultado */}
      {resultado && meta && !analyzing && (
        <div className="animate-pop space-y-4">
          <div className={`bg-gradient-to-br ${meta.grad} rounded-[28px] p-6 text-white shadow-2xl text-center relative overflow-hidden`}>
            <div className="absolute inset-0 opacity-10 text-[140px] flex items-center justify-center">{meta.emoji}</div>
            <div className="relative">
              <p className="text-xs font-black uppercase tracking-widest text-white/80">Tradução da IA • {pet.nome}</p>
              <div className="text-7xl my-3 animate-floaty">{meta.emoji}</div>
              <h3 className="font-display text-4xl font-bold leading-none">{meta.titulo}</h3>
              <p className="font-black text-lg mt-1 opacity-95">Provavelmente: {resultado.necessidade}</p>
              <div className="bg-white/20 backdrop-blur rounded-2xl p-3 mt-4">
                <div className="flex justify-between text-xs font-black"><span>Confiança da IA</span><span>{resultado.confianca}%</span></div>
                <div className="h-3 bg-black/25 rounded-full mt-2 overflow-hidden"><div className="h-full bg-white rounded-full transition-all duration-700" style={{ width: `${resultado.confianca}%` }} /></div>
                <p className="text-[11px] font-bold mt-1.5 opacity-90">{resultado.confianca >= 90 ? 'Confiança muito alta — padrão bem claro.' : resultado.confianca >= 80 ? 'Confiança alta — padrão consistente.' : 'Confiança moderada — observe mais um pouco.'}</p>
              </div>
              {resultado.probabilidades && resultado.probabilidades.length > 0 && (
                <div className="bg-white/20 backdrop-blur rounded-2xl p-3 mt-3 text-left">
                  <p className="text-xs font-black uppercase tracking-wider">Probabilidades {resultado.fonte === 'ia' ? '— IA do Google' : '— análise no aparelho'}</p>
                  <div className="space-y-2 mt-2">
                    {resultado.probabilidades.slice(0, 3).map((p, i) => (
                      <div key={p.necessidade}>
                        <div className="flex justify-between text-xs font-black"><span>{i + 1}º {p.necessidade}</span><span>{p.pct}%</span></div>
                        <div className="h-2.5 bg-black/25 rounded-full mt-1 overflow-hidden"><div className="h-full bg-white rounded-full" style={{ width: `${p.pct}%` }} /></div>
                      </div>
                    ))}
                  </div>
                  {resultado.fonte !== 'ia' && <p className="text-[11px] font-bold mt-2 opacity-90">Sem chave da IA: probabilidades calculadas no aparelho. Configure a chave grátis para a IA ouvir o áudio (veja o README-IA.md).</p>}
                </div>
              )}
              {resultado.urgencia === 'alta' && (
                <button onClick={onIrVet} className="mt-4 w-full bg-lime-400 text-blue-950 font-black py-3 rounded-2xl flex items-center justify-center gap-2 animate-pulse-ring"><AlertTriangle size={18} /> ALERTA: FALAR COM O VETERINÁRIO</button>
              )}
            </div>
          </div>

          <div className="bg-white rounded-[28px] p-5 shadow-lg border border-blue-100 space-y-4">
            <div className="flex gap-3"><Brain className="text-blue-700 shrink-0 mt-0.5" size={20} /><div><p className="font-black text-sm">Por que a IA acha isso?</p><p className="text-sm text-slate-600 leading-relaxed mt-1">{resultado.explicacao}</p></div></div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-blue-50 rounded-2xl p-3"><p className="text-[10px] font-black text-blue-700 uppercase">Tom</p><p className="font-black text-sm">{resultado.tom}</p></div>
              <div className="bg-pink-50 rounded-2xl p-3"><p className="text-[10px] font-black text-pink-600 uppercase">Frequência</p><p className="font-black text-sm">{resultado.freq}</p></div>
              <div className="bg-orange-50 rounded-2xl p-3"><p className="text-[10px] font-black text-orange-600 uppercase">Duração</p><p className="font-black text-sm">{resultado.duracao}</p></div>
            </div>
            <div className="flex gap-3 bg-emerald-50 border border-emerald-100 rounded-2xl p-4"><Heart className="text-emerald-600 shrink-0" size={20} /><div><p className="font-black text-sm text-emerald-800">O que fazer agora</p><p className="text-sm text-emerald-900/80 leading-relaxed mt-0.5">{resultado.acao}</p></div></div>
            <p className="text-[11px] text-slate-400 leading-relaxed text-center">A IA trabalha com probabilidade, não é um diagnóstico. Se o comportamento persistir ou piorar, procure um veterinário.</p>
            <button onClick={iniciarGravacaoReal} className="w-full border-2 border-blue-200 text-blue-800 font-black py-3 rounded-2xl flex items-center justify-center gap-2"><Play size={16} /> Traduzir outro som</button>
          </div>
        </div>
      )}
    </div>
  );
}
