import { useState } from 'react';
import { Siren, Video, CalendarCheck, Phone, Star, MapPin, FileText, CheckCircle2, Clock } from 'lucide-react';
import { VETS, Translation, DiaryEntry, Pet } from '../data';

interface Props { alertaAtivo: boolean; pet: Pet; historico: Translation[]; diary: DiaryEntry[]; onLimparAlerta: () => void; }

export default function Vet({ alertaAtivo, pet, historico, diary, onLimparAlerta }: Props) {
  const [agendado, setAgendado] = useState<string | null>(null);
  const [tele, setTele] = useState(false);
  return (
    <div className="space-y-4 animate-slide-up">
      <div className="bg-gradient-to-br from-blue-900 via-blue-700 to-cyan-500 rounded-[28px] p-5 text-white shadow-xl">
        <h2 className="font-display text-3xl font-bold leading-tight">Veterinário 🩺</h2>
        <p className="text-white/85 text-sm mt-1">Quando a IA detecta um padrão de doença, ela te conecta direto com quem pode ajudar.</p>
      </div>

      {alertaAtivo ? (
        <div className="bg-gradient-to-br from-red-500 to-rose-600 rounded-[28px] p-5 text-white shadow-2xl animate-pop">
          <div className="flex items-center gap-3"><span className="bg-white/20 p-2.5 rounded-2xl animate-pulse"><Siren size={24} /></span><div><p className="font-display font-bold text-xl leading-none">Alerta de saúde ativo</p><p className="text-xs font-bold text-white/85 mt-1">Detectado pela IA{pet.id !== 'sem-pet' ? ` • ${pet.nome}` : ''}</p></div></div>
          <div className="bg-white/15 backdrop-blur rounded-2xl p-3.5 mt-4 text-sm leading-relaxed font-semibold">A combinação de som, postura e rotina mudou ao mesmo tempo — por isso o alerta foi disparado. Observe o pet e, se piorar, procure atendimento.</div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            <button onClick={() => setTele(true)} className="bg-lime-400 text-blue-950 font-black py-3 rounded-2xl flex items-center justify-center gap-1.5 text-sm"><Video size={16} /> Teleconsulta agora</button>
            <a href="tel:08001234567" className="bg-slate-900 text-white font-black py-3 rounded-2xl flex items-center justify-center gap-1.5 text-sm"><Phone size={16} /> Emergência 24h</a>
          </div>
          {tele && <p className="mt-3 bg-white text-emerald-700 font-black text-sm text-center py-2.5 rounded-2xl">✓ Teleconsulta solicitada! A Dra. Camila entra em vídeo em até 10 minutos (simulação).</p>}
          <button onClick={onLimparAlerta} className="mt-3 w-full text-white/85 text-xs font-bold underline">Marcar alerta como resolvido</button>
        </div>
      ) : (
        <div className="bg-emerald-50 border border-emerald-200 rounded-[28px] p-5 flex gap-3">
          <CheckCircle2 className="text-emerald-600 shrink-0" size={24} />
          <div><p className="font-black text-emerald-800">Nenhum alerta ativo no momento</p><p className="text-sm text-emerald-900/70 font-semibold leading-relaxed mt-0.5">A IA está monitorando som, postura e rotina. Se um padrão de doença aparecer, o alerta surge aqui e na tela inicial.</p></div>
        </div>
      )}

      <div>
        <h3 className="font-display font-bold text-lg px-1 mb-2">Veterinários parceiros</h3>
        <div className="space-y-2.5">
          {VETS.map(v => (
            <div key={v.id} className="bg-white rounded-[24px] p-4 shadow-md border border-blue-100">
              <div className="flex gap-3">
                <span className="text-4xl bg-blue-50 rounded-2xl p-2 h-fit">{v.emoji}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap"><p className="font-black">{v.nome}</p>{v.online && <span className="bg-emerald-100 text-emerald-700 text-[10px] font-black px-2 py-0.5 rounded-full">● ONLINE</span>}</div>
                  <p className="text-xs text-slate-500 font-bold">{v.especialidade}</p>
                  <p className="text-xs text-slate-500 font-semibold flex items-center gap-1 mt-0.5"><MapPin size={11} /> {v.clinica} • {v.distancia}</p>
                  <p className="text-xs font-bold mt-1"><Star size={11} className="inline text-lime-400 fill-lime-400" /> {v.avaliacao} ({v.avaliacoes} avaliações) • <span className="text-blue-800">{v.preco}/consulta</span></p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-3">
                <button onClick={() => setTele(true)} className="bg-blue-700 text-white font-black text-sm py-2.5 rounded-2xl flex items-center justify-center gap-1"><Video size={15} /> Teleconsulta</button>
                <button onClick={() => setAgendado(v.id)} className="bg-slate-900 text-white font-black text-sm py-2.5 rounded-2xl flex items-center justify-center gap-1"><CalendarCheck size={15} /> Agendar</button>
              </div>
              {agendado === v.id && <p className="mt-2 bg-emerald-50 text-emerald-700 font-black text-xs text-center py-2.5 rounded-2xl flex items-center justify-center gap-1"><Clock size={13} /> ✓ Agendado com {v.nome} — {v.tempo} (simulação)</p>}
            </div>
          ))}
        </div>
        {tele && <p className="mt-2 bg-blue-50 border border-blue-200 text-blue-800 font-black text-sm text-center py-3 rounded-2xl">📹 Sala de teleconsulta aberta (simulação). O vet já recebeu o histórico do pet.</p>}
      </div>

      <div className="bg-white rounded-[28px] p-5 shadow-lg border border-blue-100">
        <h3 className="font-display font-bold flex items-center gap-2"><FileText size={18} /> Histórico para mostrar ao vet</h3>
        <p className="text-xs text-slate-500 font-semibold mt-1">Leve este resumo pronto para a consulta. Ele junta traduções + diário.</p>
        <div className="bg-slate-50 rounded-2xl p-4 mt-3 text-sm leading-relaxed font-semibold text-slate-700">
          {pet.id === 'sem-pet' && historico.length === 0 && diary.length === 0 ? (
            <p>Nenhum dado ainda. Cadastre seu pet e faça a primeira tradução para montar este resumo.</p>
          ) : (
            <>
              <p><b>Pet:</b> {pet.id === 'sem-pet' ? 'ainda não cadastrado' : `${pet.nome} — ${pet.raca}, ${pet.idade}, ${pet.peso}`}</p>
              <p className="mt-1"><b>Últimas traduções:</b></p>
              {historico.length ? (
                <ul className="list-disc ml-5 mt-1 space-y-0.5">
                  {historico.slice(0, 3).map(h => <li key={h.id}>{h.data} {h.hora} — {h.somLabel} → {h.necessidade} ({h.confianca}%)</li>)}
                </ul>
              ) : <p className="mt-1">Nenhuma tradução registrada ainda.</p>}
              <p className="mt-2"><b>Rotina recente:</b> {diary.length ? diary.slice(0, 2).map(d => `${d.data}: comeu ${d.comeu.toLowerCase()}, dormiu ${d.dormiuHoras}h, energia ${d.energia}/10`).join(' • ') : 'nenhum registro ainda.'}</p>
              {pet.vacinas.length > 0 && <p className="mt-2"><b>Vacinas:</b> {pet.vacinas.map(v => v.nome).join(', ')}.</p>}
            </>
          )}
        </div>
        <button onClick={() => alert('Resumo copiado (simulação)! Cole no WhatsApp do veterinário.')} className="w-full mt-3 bg-gradient-to-r from-blue-600 to-blue-800 text-white font-black py-3 rounded-2xl">Copiar resumo para o vet</button>
      </div>

      <a href="tel:08001234567" className="block bg-red-600 text-white rounded-[24px] p-4 text-center shadow-xl"><span className="font-display font-bold flex items-center justify-center gap-2"><Siren size={20} /> Emergência veterinária 24h</span><span className="text-xs font-bold text-white/85">0800 123 4567 • Atendimento imediato (simulação)</span></a>
    </div>
  );
}
