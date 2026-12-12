import { supabase, novoId } from './supabase';
import type { Translation, DiaryEntry, Pet } from '../data';

// Sincronização real com o Supabase (quando online). No modo local, não faz nada
// e o app continua salvando em localStorage, igual à v4.

export async function sincronizarPets(email: string, pets: Pet[]) {
  if (!supabase || !email) return;
  for (const p of pets) {
    await supabase.from('pets').upsert({
      id: `${email.toLowerCase()}-${p.id}`,
      dono_email: email.toLowerCase(),
      nome: p.nome,
      especie: p.especie === 'Gato' ? 'gato' : 'cachorro',
      raca: p.raca,
      idade: p.idade,
      peso: p.peso,
    }, { onConflict: 'id' });
  }
}

export async function enviarTraducao(email: string, t: Translation) {
  if (!supabase || !email) return;
  await supabase.from('translations').insert({
    id: t.id && t.id.length > 8 ? t.id : novoId('traducao'),
    dono_email: email.toLowerCase(),
    pet_nome: t.petNome,
    som: t.somLabel || t.som,
    postura: t.posturaLabel || t.postura,
    resultado: t.necessidade,
    confianca: t.confianca,
    explicacao: t.explicacao,
    acao: t.acao,
    urgencia: t.urgencia,
  });
}

export async function buscarTraducoes(email: string): Promise<Translation[] | null> {
  if (!supabase || !email) return null;
  const { data, error } = await supabase
    .from('translations').select('*')
    .eq('dono_email', email.toLowerCase())
    .order('criado_em', { ascending: false }).limit(100);
  if (error || !data) return null;
  return data.map((r: Record<string, unknown>) => {
    const quando = r.criado_em ? new Date(String(r.criado_em)) : new Date();
    return {
      id: String(r.id), petId: '', petNome: String(r.pet_nome || ''),
      data: quando.toLocaleDateString('pt-BR'),
      hora: quando.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      som: String(r.som || ''), somLabel: String(r.som || ''),
      postura: String(r.postura || ''), posturaLabel: String(r.postura || ''),
      necessidade: String(r.resultado || ''), confianca: Number(r.confianca || 0),
      explicacao: String(r.explicacao || ''), acao: String(r.acao || ''),
      urgencia: (['baixa', 'media', 'alta'].includes(String(r.urgencia)) ? String(r.urgencia) : 'baixa') as Translation['urgencia'],
    };
  });
}

export async function enviarRotina(email: string, petNome: string, e: DiaryEntry) {
  if (!supabase || !email) return;
  await supabase.from('routine').insert({
    id: e.id && e.id.length > 8 ? e.id : novoId('rotina'),
    dono_email: email.toLowerCase(),
    pet_nome: petNome,
    comeu: e.comeu,
    dormiu_horas: e.dormiuHoras,
    passeou: e.passeou,
    xixi: e.xixi,
    coco: e.coco,
    energia: e.energia,
    humor: e.humor,
    obs: e.obs,
  });
}

export async function buscarRotina(email: string): Promise<DiaryEntry[] | null> {
  if (!supabase || !email) return null;
  const { data, error } = await supabase
    .from('routine').select('*')
    .eq('dono_email', email.toLowerCase())
    .order('criado_em', { ascending: false }).limit(100);
  if (error || !data) return null;
  return data.map((r: Record<string, unknown>) => ({
    id: String(r.id),
    data: r.criado_em ? new Date(String(r.criado_em)).toLocaleDateString('pt-BR') : '',
    petId: String(r.pet_nome || '').toLowerCase(),
    comeu: String(r.comeu || ''), dormiuHoras: Number(r.dormiu_horas || 0),
    passeou: Boolean(r.passeou), xixi: Number(r.xixi || 0), coco: Number(r.coco || 0),
    energia: Number(r.energia || 0), humor: String(r.humor || ''), obs: String(r.obs || ''),
  }));
}

export async function buscarPets(email: string): Promise<Pet[] | null> {
  if (!supabase || !email) return null;
  const { data, error } = await supabase.from('pets').select('*')
    .eq('dono_email', email.toLowerCase()).order('criado_em', { ascending: true });
  if (error || !data) return null;
  return data.map((r: Record<string, unknown>) => {
    const especie = String(r.especie || '') === 'gato' ? 'Gato' as const : 'Cão' as const;
    // id local guardado no sufixo depois do e-mail, quando existir
    const bruto = String(r.id || '');
    const id = bruto.startsWith(email.toLowerCase() + '-') ? bruto.slice(email.length + 1) : bruto;
    return {
      id, nome: String(r.nome || 'Meu pet'), especie,
      raca: String(r.raca || 'Sem raça definida'), idade: String(r.idade || '—'),
      peso: String(r.peso || '—'), sexo: '—', emoji: especie === 'Gato' ? '🐱' : '🐶',
      grad: especie === 'Gato' ? 'from-blue-800 via-cyan-500 to-lime-400' : 'from-lime-400 via-orange-500 to-rose-500',
      cor: '#00cfff', personalidade: '', alimentacao: '', chip: '', vacinas: [], rotina: [],
    };
  });
}
