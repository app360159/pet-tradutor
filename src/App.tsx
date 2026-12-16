import { useEffect, useMemo, useRef, useState } from 'react';
import { Home as HomeIcon, Mic, PawPrint, HeartPulse, Stethoscope, Sparkles, LogOut, ShieldCheck } from 'lucide-react';
import { PET_PADRAO, SOUNDS, POSTURES, Screen, Translation, DiaryEntry, Pet } from './data';
import { analisar, SimFlags, Analise } from './engine';
import { seedAuth, sessaoAtual, sair, Sessao } from './auth';
import { AuthWelcome, AuthLogin, AuthChooseRole, AuthRegister } from './components/Auth';
import Gestao from './components/Gestao';
import Home from './components/Home';
import Translator from './components/Translator';
import Pets from './components/Pets';
import Posture from './components/Posture';
import Routine from './components/Routine';
import Vet from './components/Vet';
import History from './components/History';
import SimBar from './components/SimBar';
import { PetLogo, Wordmark } from './components/Brand';
import { supabaseConfigurado, verificarSupabase } from './lib/supabase';
import { sincronizarPets, buscarPets, enviarTraducao, buscarTraducoes, enviarRotina, buscarRotina } from './lib/sync';
import { analisarComIA, iaConfigurada } from './lib/ia';

function load<T>(key: string, fallback: T): T {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; }
}
function save(key: string, val: unknown) { try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* ignore */ } }

export default function App() {
  // v5.1 LIMPO — login/cadastro em telas separadas; seed só com administrador e usuário
  const [sessao, setSessao] = useState<Sessao | null>(() => { seedAuth(); return sessaoAtual(); });
  const [authPasso, setAuthPasso] = useState<'boas' | 'login' | 'papel' | 'form'>('boas');
  const [papel, setPapel] = useState<'admin' | 'usuario'>('usuario');
  const [screen, setScreen] = useState<Screen>('inicio');
  const [pets, setPets] = useState<Pet[]>(() => load('pettradutor_v51_pets', []));
  const [petId, setPetId] = useState('');
  const [busca, setBusca] = useState('');
  const [historico, setHistorico] = useState<Translation[]>(() => load('pettradutor_v51_historico', []));
  const [diary, setDiary] = useState<DiaryEntry[]>(() => load('pettradutor_v51_diario', []));
  const [flags, setFlags] = useState<SimFlags>(() => load('pettradutor_v51_flags', { naoComeu: false, dormiuDemais: false, naoPasseou: false, diasDoente: 0 }));
  const [alerta, setAlerta] = useState<boolean>(() => load('pettradutor_v51_alerta', false));
  const [somSel, setSomSel] = useState('latido-agudo');
  const [posturaSel, setPosturaSel] = useState('relaxado');
  const [analyzing, setAnalyzing] = useState(false);
  const [gravando, setGravando] = useState(false);
  const [resultado, setResultado] = useState<Analise | null>(null);
  const [toast, setToast] = useState('');
  const [online, setOnline] = useState(false);
  const timer = useRef<number | null>(null);

  const pet = useMemo(() => pets.find(p => p.id === petId) || pets[0] || PET_PADRAO, [pets, petId]);

  useEffect(() => save('pettradutor_v51_historico', historico), [historico]);
  useEffect(() => save('pettradutor_v51_diario', diary), [diary]);
  useEffect(() => save('pettradutor_v51_flags', flags), [flags]);
  useEffect(() => save('pettradutor_v51_alerta', alerta), [alerta]);
  useEffect(() => save('pettradutor_v51_pets', pets), [pets]);
  useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);
  useEffect(() => { verificarSupabase().then(setOnline).catch(() => setOnline(false)); }, []);
  useEffect(() => {
    if (!sessao || !online) return;
    buscarPets(sessao.email).then((remotos) => {
      if (remotos && remotos.length) setPets((prev) => {
        const ids = new Set(prev.map((p) => p.id));
        return [...prev, ...remotos.filter((p) => !ids.has(p.id))];
      });
    }).catch(() => undefined);
    buscarTraducoes(sessao.email).then((remotas) => {
      if (remotas && remotas.length) setHistorico((prev) => {
        const ids = new Set(prev.map((h) => h.id));
        return [...remotas.filter((r) => !ids.has(r.id)), ...prev];
      });
    }).catch(() => undefined);
    buscarRotina(sessao.email).then((remota) => {
      if (remota && remota.length) setDiary((prev) => {
        const ids = new Set(prev.map((d) => d.id));
        return [...remota.filter((r) => !ids.has(r.id)), ...prev];
      });
    }).catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessao?.email, online]);

  const showToast = (msg: string) => { setToast(msg); window.setTimeout(() => setToast(''), 3200); };

  const rodarAnalise = (som: string, postura: string, f: SimFlags, metricas?: { duracaoSeg: number; volume: number; freqHz: number }, audioBlob?: Blob) => {
    setAnalyzing(true); setResultado(null);
    // IA externa primeiro, só quando há gravação real e chave configurada.
    // Sem chave, sem internet ou se a IA falhar, cai na análise do aparelho.
    const tentarIA = async (): Promise<Analise | null> => {
      if (!audioBlob || !iaConfigurada) return null;
      const base = analisar(som, postura, f, pet.nome, pet.especie);
      const ia = await analisarComIA(audioBlob, {
        especie: pet.especie, petNome: pet.nome,
        posturaLabel: POSTURES.find(p => p.id === postura)?.label || postura,
        naoComeu: f.naoComeu, dormiuDemais: f.dormiuDemais, naoPasseou: f.naoPasseou, diasDoente: f.diasDoente,
        duracaoSeg: metricas?.duracaoSeg || 0, volume: metricas?.volume || 0, freqHz: metricas?.freqHz || 0,
      });
      if (!ia || !ia.probabilidades.length) return null;
      const top = ia.probabilidades[0];
      return {
        ...base,
        necessidade: top.necessidade, confianca: top.pct,
        explicacao: `${ia.explicacao}${metricas && metricas.freqHz > 0 ? ` Gravação real medida no aparelho: ${metricas.duracaoSeg}s, volume ${metricas.volume}%, frequência aproximada de ${metricas.freqHz} Hz.` : ''}`,
        acao: ia.acao,
        urgencia: base.urgencia === 'alta' ? 'alta' : ia.urgencia,
        probabilidades: ia.probabilidades, fonte: 'ia',
      };
    };
    timer.current = window.setTimeout(async () => {
      const comIA = await tentarIA();
      const base = analisar(som, postura, f, pet.nome, pet.especie);
      const r0 = comIA || base;
      const r = metricas && metricas.freqHz > 0 && !comIA
        ? { ...r0, freq: `${metricas.freqHz} Hz`, duracao: `${metricas.duracaoSeg}s`, explicacao: `${r0.explicacao} Gravação real medida no aparelho: ${metricas.duracaoSeg}s, volume ${metricas.volume}%, frequência aproximada de ${metricas.freqHz} Hz.` }
        : metricas && metricas.freqHz > 0
          ? { ...r0, freq: `${metricas.freqHz} Hz`, duracao: `${metricas.duracaoSeg}s` }
          : r0;
      setResultado(r); setAnalyzing(false); setGravando(false);
      const somLabel = SOUNDS.find(s => s.id === som)?.label || som;
      const posturaLabel = POSTURES.find(p => p.id === postura)?.label || postura;
      const agora = new Date();
      const novo: Translation = {
        id: 'h' + Date.now(), petId: pet.id, petNome: pet.nome,
        data: agora.toLocaleDateString('pt-BR'), hora: agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        som, somLabel, postura, posturaLabel, necessidade: r.necessidade, confianca: r.confianca,
        explicacao: r.explicacao, acao: r.acao, urgencia: r.urgencia,
      };
      setHistorico(prev => [novo, ...prev]);
      if (sessao) enviarTraducao(sessao.email, novo).catch(() => undefined);
      if (r.urgencia === 'alta') { setAlerta(true); showToast('⚠ Alerta de saúde detectado! Veja a aba Veterinário.'); }
      else showToast(`Tradução pronta: ${pet.nome} provavelmente quer ${r.necessidade.toLowerCase()} (${r.confianca}%)`);
    }, 2200);
  };

  const onGravar = () => {
    if (analyzing) return;
    setGravando(true); setResultado(null);
    showToast('Analisando o som escolhido...');
    timer.current = window.setTimeout(() => { setGravando(false); rodarAnalise(somSel, posturaSel, flags); }, 1800);
  };

  const simSom = (som: string) => {
    setSomSel(som); setScreen('tradutor');
    const f = { ...flags };
    showToast(`Simulação: som “${SOUNDS.find(s => s.id === som)?.label}” enviado ao Tradutor...`);
    window.setTimeout(() => rodarAnalise(som, posturaSel, f), 400);
  };
  const simPostura = (postura: string) => {
    setPosturaSel(postura); setScreen('tradutor');
    showToast(`Simulação: postura “${POSTURES.find(p => p.id === postura)?.label}” aplicada. Toque em Traduzir ou simule um som.`);
  };
  const simRotina = (tipo: 'naoComeu' | 'dormiuDemais' | 'naoPasseou') => {
    const nf = { ...flags, [tipo]: !flags[tipo] } as SimFlags;
    if (tipo === 'naoComeu' && nf.naoComeu) nf.diasDoente = Math.max(1, nf.diasDoente);
    if (tipo === 'dormiuDemais' && nf.dormiuDemais) nf.diasDoente = Math.max(1, nf.diasDoente);
    setFlags(nf);
    showToast(nf[tipo] ? 'Rotina simulada ativada. Agora traduza um som para ver o cruzamento.' : 'Rotina simulada desativada.');
  };
  const acelerar = () => {
    const nf = { ...flags, diasDoente: flags.diasDoente + 1 };
    setFlags(nf);
    if (nf.diasDoente >= 2 && (nf.naoComeu || nf.dormiuDemais)) {
      setAlerta(true);
      showToast(`⏩ +1 dia: já são ${nf.diasDoente} dias com padrão de doença. ALERTA DE VET DISPARADO!`);
    } else {
      showToast(`⏩ Tempo acelerado: agora são ${nf.diasDoente} dia(s) com padrão alterado.`);
    }
  };
  const dispararAlerta = () => {
    setFlags({ naoComeu: true, dormiuDemais: true, naoPasseou: true, diasDoente: 3 });
    setAlerta(true); setScreen('vet');
    showToast(`🚨 Alerta de veterinário disparado para ${pet.nome}! Veja a aba Veterinário.`);
  };
  const resetar = () => {
    setFlags({ naoComeu: false, dormiuDemais: false, naoPasseou: false, diasDoente: 0 });
    setAlerta(false); setHistorico([]); setDiary([]); setResultado(null);
    showToast('Simulação limpa. Nenhum dado de exemplo foi recriado.');
  };

  const adicionarPet = (novo: Pet) => {
    setPets(prev => [...prev, novo]); setPetId(novo.id);
    if (sessao) sincronizarPets(sessao.email, [novo]).catch(() => undefined);
    showToast(`${novo.nome} cadastrado! Agora você já pode traduzir.`);
  };

  const nav: { id: Screen; label: string; icon: typeof HomeIcon }[] = [
    { id: 'inicio', label: 'Início', icon: HomeIcon },
    { id: 'tradutor', label: 'Tradutor', icon: Mic },
    { id: 'pets', label: 'Meu Pet', icon: PawPrint },
    { id: 'rotina', label: 'Saúde', icon: HeartPulse },
    { id: 'vet', label: 'Vet', icon: Stethoscope },
  ];

  const entrarNoApp = (s: Sessao) => { setSessao(s); setScreen('inicio'); setAuthPasso('boas'); };
  const sairDoApp = () => { sair(); setSessao(null); setAuthPasso('boas'); };

  // Sem sessão: só as telas de Entrar / Cadastrar, uma por vez, sem barra de rolagem
  if (!sessao) {
    if (authPasso === 'login') return <AuthLogin onVoltar={() => setAuthPasso('boas')} onLogin={entrarNoApp} />;
    if (authPasso === 'papel') return <AuthChooseRole onVoltar={() => setAuthPasso('boas')} onEscolher={(p) => { setPapel(p); setAuthPasso('form'); }} />;
    if (authPasso === 'form') return <AuthRegister papel={papel} onVoltar={() => setAuthPasso('papel')} onCadastrado={entrarNoApp} />;
    return <AuthWelcome onEntrar={() => setAuthPasso('login')} onCadastrar={() => setAuthPasso('papel')} />;
  }

  return (
    <div className="min-h-screen paw-bg text-white pb-64">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#00053d]/92 backdrop-blur border-b border-cyan-400/40 shadow-[0_0_26px_rgba(0,150,255,.30)]">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={() => setScreen('inicio')} className="flex items-center gap-2 text-left">
            <PetLogo className="w-12 h-11 shrink-0" />
            <span className="leading-none"><Wordmark compact /><span className="block text-[9px] font-black text-cyan-200 tracking-widest mt-1">DESCUBRA O QUE SEU PET QUER DIZER!</span></span>
          </button>
          <div className="flex items-center gap-2">
            <span className={`text-[9px] sm:text-[10px] font-black px-2.5 py-1.5 rounded-full ${online ? 'bg-lime-400 text-blue-950' : 'bg-blue-950/70 border border-cyan-400/40 text-cyan-100'}`}>{online ? '● Online — Supabase conectado' : supabaseConfigurado ? '● Modo local' : '● Modo local'}</span>
            {alerta && <button onClick={() => setScreen('vet')} className="bg-red-500 text-white text-[11px] font-black px-3 py-2 rounded-full animate-pulse">🚨 ALERTA VET</button>}
            {sessao.tipo === 'admin' && <button onClick={() => setScreen('gestao')} className="bg-blue-700 text-white text-[11px] font-black px-3 py-2 rounded-full flex items-center gap-1"><ShieldCheck size={13} /> Gestão</button>}
            <span className="hidden sm:flex items-center gap-1 bg-blue-50 text-blue-800 text-[11px] font-black px-3 py-2 rounded-full">Olá, {sessao.nome.split(' ')[0]} {sessao.tipo === 'admin' ? '• ADMIN' : ''}</span>
            <button onClick={sairDoApp} className="bg-blue-950/70 border border-cyan-400/40 text-cyan-100 p-2.5 rounded-2xl" aria-label="Sair"><LogOut size={18} /></button>
            <button onClick={() => setScreen('tradutor')} className="bg-gradient-to-br from-lime-400 to-cyan-500 text-blue-950 p-2.5 rounded-2xl shadow-[0_0_18px_rgba(132,255,0,.45)]"><Mic size={18} /></button>
          </div>
        </div>
        <div className="max-w-3xl mx-auto px-4 pb-2.5 flex gap-1.5 overflow-x-auto no-scrollbar">
          {([...nav, { id: 'postura' as Screen, label: 'Postura', icon: Sparkles }, { id: 'historico' as Screen, label: 'Histórico', icon: HeartPulse }]).map(n => (
            <button key={n.id} onClick={() => setScreen(n.id)} className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-black ${screen === n.id ? 'bg-lime-400 text-blue-950 shadow-[0_0_16px_rgba(132,255,0,.45)]' : 'bg-blue-950/70 border border-cyan-400/40 text-cyan-100'}`}>{n.label}</button>
          ))}
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-3 pt-4">
        {screen === 'inicio' && <Home pets={pets} selectedPet={pet} onSelectPet={setPetId} historico={historico} alertaAtivo={alerta} busca={busca} setBusca={setBusca} onGo={setScreen} onTraduzir={() => setScreen('tradutor')} />}
        {screen === 'tradutor' && <Translator pet={pet} somSel={somSel} setSomSel={setSomSel} posturaSel={posturaSel} setPosturaSel={setPosturaSel} analyzing={analyzing} resultado={resultado} gravando={gravando} onGravar={onGravar} onAnalisar={() => rodarAnalise(somSel, posturaSel, flags)} onIrVet={() => setScreen('vet')} onAnalisarReal={(somId, m, blob) => { setSomSel(somId); rodarAnalise(somId, posturaSel, flags, m, blob); }} />}
        {screen === 'pets' && <Pets pets={pets} selectedPet={pet} onSelect={setPetId} onTraduzir={() => setScreen('tradutor')} onAddPet={adicionarPet} />}
        {screen === 'postura' && <Posture onUsarNoTradutor={(id) => { setPosturaSel(id); setScreen('tradutor'); }} />}
        {screen === 'rotina' && <Routine diary={diary} pet={pet} historico={historico} onGoPets={() => setScreen('pets')} onAdd={(e) => { setDiary(prev => [e, ...prev]); if (sessao) enviarRotina(sessao.email, pet.nome, e).catch(() => undefined); }} />}
        {screen === 'vet' && <Vet alertaAtivo={alerta} pet={pet} historico={historico} diary={diary} onLimparAlerta={() => { setAlerta(false); showToast('Alerta marcado como resolvido. A IA continua monitorando.'); }} />}
        {screen === 'historico' && <History historico={historico} onLimpar={() => { setHistorico([]); showToast('Histórico limpo.'); }} />}
        {screen === 'gestao' && sessao.tipo === 'admin' && <Gestao />}
        <div className="mt-6 neon-panel paw-bg text-white rounded-[24px] p-4 text-center">
          <p className="font-display font-bold"><Wordmark compact /> <span className="text-cyan-200 text-sm">• versão 6.0 — IA com probabilidades</span></p>
          <p className="text-xs text-white/70 font-semibold mt-1 leading-relaxed">{online ? 'Online — Supabase conectado: contas, códigos, pets, histórico e rotina sincronizam entre notebook e celulares.' : 'Modo local: sem Supabase configurado, contas, códigos e dados ficam salvos neste aparelho (localStorage).'} {iaConfigurada ? 'IA do Google configurada: a gravação vai para a IA e volta com as probabilidades de cada necessidade.' : 'Sem chave da IA: a análise é feita no aparelho, com as probabilidades da regra. Coloque VITE_GEMINI_API_KEY no .env para ligar a IA (veja o README-IA.md).'} A análise trabalha com probabilidade, não é diagnóstico. Se o pet piorar, procure um veterinário de verdade.</p>
        </div>
      </main>

      {toast && <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-blue-950 border border-lime-400/70 text-white text-sm font-bold px-5 py-3 rounded-full shadow-2xl animate-pop max-w-[92%] text-center">{toast}</div>}

      <SimBar onSimSom={simSom} onSimPostura={simPostura} onSimRotina={simRotina} onAlerta={dispararAlerta} onAcelerar={acelerar} onReset={resetar} flags={flags} alertaAtivo={alerta} />

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#00053d]/95 backdrop-blur border-t border-cyan-400/40 shadow-[0_-8px_34px_rgba(0,150,255,.34)]">
        <div className="max-w-3xl mx-auto grid grid-cols-5 px-2 py-2">
          {nav.map(n => (
            <button key={n.id} onClick={() => setScreen(n.id)} className={`flex flex-col items-center gap-0.5 py-1 rounded-2xl ${screen === n.id ? 'text-lime-300' : 'text-cyan-200/60'}`}>
              <span className={`p-2 rounded-2xl ${screen === n.id ? 'bg-cyan-400/20 shadow-[0_0_16px_rgba(0,207,255,.35)]' : ''} ${n.id === 'tradutor' && screen === n.id ? 'bg-gradient-to-br from-lime-400 to-cyan-500 text-blue-950' : ''}`}><n.icon size={21} /></span>
              <span className="text-[10px] font-black">{n.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
