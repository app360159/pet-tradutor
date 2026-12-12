export type Screen = 'inicio' | 'tradutor' | 'pets' | 'postura' | 'rotina' | 'vet' | 'historico' | 'gestao';

export interface Pet {
  id: string; nome: string; especie: 'Cão' | 'Gato'; raca: string; idade: string;
  peso: string; sexo: string; emoji: string; grad: string; cor: string;
  personalidade: string; vacinas: { nome: string; data: string; status: string }[];
  rotina: { hora: string; atividade: string; icone: string }[];
  alimentacao: string; chip: string;
}

export interface Translation {
  id: string; petId: string; petNome: string; data: string; hora: string;
  som: string; somLabel: string; postura: string; posturaLabel: string;
  necessidade: string; confianca: number; explicacao: string; acao: string; urgencia: 'baixa' | 'media' | 'alta';
}

export interface DiaryEntry {
  id: string; data: string; petId: string; comeu: string; dormiuHoras: number;
  passeou: boolean; xixi: number; coco: number; energia: number; humor: string; obs: string;
}

export interface Vet {
  id: string; nome: string; especialidade: string; clinica: string; distancia: string;
  avaliacao: number; avaliacoes: number; preco: string; online: boolean; emoji: string; tempo: string;
}

export interface SoundOption {
  id: string; label: string; especie: 'Cão' | 'Gato' | 'Ambos'; tom: string; freq: string;
  duracao: string; emoji: string; desc: string; cor: string;
}

export interface PostureOption {
  id: string; label: string; emoji: string; sinal: string; significa: string; cor: string; dica: string;
}

// v5.1 LIMPO: nenhum pet pré-cadastrado. O usuário cadastra o pet dele em Meu Pet.
export const PETS: Pet[] = [];

// Pet padrão só para o Tradutor/Início funcionarem bem vazios (cachorro 3D).
// Não é um cadastro: não aparece em Meus pets e não vai para o banco.
export const PET_PADRAO: Pet = {
  id: 'sem-pet', nome: 'seu pet', especie: 'Cão', raca: 'Cadastre um pet em Meu Pet',
  idade: '—', peso: '—', sexo: '—', emoji: '🐶',
  grad: 'from-blue-900 via-blue-600 to-cyan-400', cor: '#00cfff',
  personalidade: '', alimentacao: '', chip: '', vacinas: [], rotina: [],
};

export const SOUNDS: SoundOption[] = [
  { id: 'latido-agudo', label: 'Latido agudo', especie: 'Cão', tom: 'Agudo', freq: '850 Hz', duracao: '0,4 s', emoji: '🔊', desc: 'Curto, alto e repetido. Alerta ou empolgação.', cor: 'bg-orange-500' },
  { id: 'latido-grave', label: 'Latido grave', especie: 'Cão', tom: 'Grave', freq: '220 Hz', duracao: '0,8 s', emoji: '📢', desc: 'Forte e espaçado. Proteção ou aviso sério.', cor: 'bg-red-500' },
  { id: 'latido-curto', label: 'Latido curto', especie: 'Cão', tom: 'Médio', freq: '480 Hz', duracao: '0,3 s', emoji: '🐕', desc: 'Um ou dois latidos secos. “Oi, estou aqui!”', cor: 'bg-lime-500' },
  { id: 'choramingo', label: 'Choramingo / ganido', especie: 'Cão', tom: 'Agudo', freq: '920 Hz', duracao: '1,2 s', emoji: '😢', desc: 'Som choroso e contínuo. Dor, medo ou carência.', cor: 'bg-rose-500' },
  { id: 'rosnado', label: 'Rosnado', especie: 'Cão', tom: 'Grave', freq: '140 Hz', duracao: '1,5 s', emoji: '😠', desc: 'Vibração baixa e contínua. Desconforto ou defesa.', cor: 'bg-slate-700' },
  { id: 'uivo', label: 'Uivo', especie: 'Cão', tom: 'Longo', freq: '600 Hz', duracao: '2,5 s', emoji: '🌕', desc: 'Som longo e melódico. Solidão ou resposta a som.', cor: 'bg-indigo-500' },
  { id: 'miado-insistente', label: 'Miado insistente', especie: 'Gato', tom: 'Médio', freq: '700 Hz', duracao: '0,9 s', emoji: '😾', desc: 'Repetido sem parar. Quer algo agora.', cor: 'bg-fuchsia-500' },
  { id: 'miado-agudo', label: 'Miado agudo', especie: 'Gato', tom: 'Muito agudo', freq: '1.100 Hz', duracao: '0,6 s', emoji: '🙀', desc: 'Fino e alto. Dor, susto ou pedido urgente.', cor: 'bg-pink-500' },
  { id: 'miado-baixo', label: 'Miado baixo', especie: 'Gato', tom: 'Baixo', freq: '380 Hz', duracao: '0,7 s', emoji: '🐈', desc: 'Curto e suave. Saudação ou pedido calmo.', cor: 'bg-violet-500' },
  { id: 'ronronado', label: 'Ronronado', especie: 'Gato', tom: 'Vibrante', freq: '25 Hz', duracao: 'Contínuo', emoji: '😻', desc: 'Vibração constante. Relaxamento ou autoconsolo.', cor: 'bg-emerald-500' },
];

export const POSTURES: PostureOption[] = [
  { id: 'relaxado', label: 'Relaxado', emoji: '😌', sinal: 'Corpo solto, orelhas neutras, respiração calma', significa: 'Ele está tranquilo e seguro. É o estado ideal.', cor: 'bg-emerald-500', dica: 'Aproveite para reforçar com carinho calmo.' },
  { id: 'tenso', label: 'Tenso / Alerta', emoji: '😬', sinal: 'Corpo rígido, orelhas para frente, olhar fixo', significa: 'Alerta, medo ou pronto para reagir. Algo chamou a atenção dele.', cor: 'bg-red-500', dica: 'Não force aproximação. Afaste o estímulo e fale baixo.' },
  { id: 'escondido', label: 'Escondido', emoji: '🫣', sinal: 'Encolhido, atrás de móveis, evita olhar', significa: 'Medo, dor ou ansiedade. Gatos e cães se escondem quando não estão bem.', cor: 'bg-lime-500', dica: 'Se durar mais de 1 dia, observe apetite e fale com o vet.' },
  { id: 'lambendo', label: 'Lambendo demais', emoji: '👅', sinal: 'Lambe patas, focinho ou barriga sem parar', significa: 'Ansiedade, tédio ou coceira/dor local. Sinal clássico de estresse.', cor: 'bg-orange-500', dica: 'Distraia com brinquedo e verifique se há vermelhidão.' },
  { id: 'barriga', label: 'Barriga pra cima', emoji: '🙃', sinal: 'Deitado de costas, barriga exposta', significa: 'Confiança total — ou pedido de brincadeira. Nem sempre é pedido de carinho na barriga!', cor: 'bg-sky-500', dica: 'Ofereça a mão primeiro e veja a reação.' },
  { id: 'rabo-abando', label: 'Rabo abanando', emoji: '🐕', sinal: 'Rabo em movimento amplo e solto', significa: 'Empolgação e alegria — mas se for rápido e rígido, pode ser tensão.', cor: 'bg-pink-500', dica: 'Observe o corpo junto: solto é alegria, rígido é alerta.' },
  { id: 'orelha-baixa', label: 'Orelha baixa', emoji: '🥺', sinal: 'Orelhas para trás, cabeça baixa, olhar de lado', significa: 'Submissão, medo ou pedido de desculpas. Pode ser também dor.', cor: 'bg-violet-500', dica: 'Fale com voz calma, abaixe-se e não encare direto.' },
  { id: 'encolhido', label: 'Encolhido / Dor', emoji: '🤕', sinal: 'Corpo curvado, tremendo, sem querer se mover', significa: 'Dor ou mal-estar. Um dos sinais mais importantes de alerta.', cor: 'bg-rose-600', dica: 'Não espere: registre e procure o veterinário.' },
];

export const VETS: Vet[] = [
  { id: 'v1', nome: 'Dra. Camila Rocha', especialidade: 'Clínica geral e comportamento', clinica: 'PetVida — Vila Mariana', distancia: '1,2 km', avaliacao: 4.9, avaliacoes: 412, preco: 'R$ 120', online: true, emoji: '👩‍⚕️', tempo: 'Hoje, 15:30' },
  { id: 'v2', nome: 'Dr. Rafael Mendes', especialidade: 'Felinos e dor crônica', clinica: 'Clínica Amigo Pet — Moema', distancia: '2,8 km', avaliacao: 4.8, avaliacoes: 287, preco: 'R$ 150', online: true, emoji: '👨‍⚕️', tempo: 'Hoje, 17:00' },
  { id: 'v3', nome: 'Dra. Juliana Paiva', especialidade: 'Emergência 24h', clinica: 'Hospital Vet São Paulo', distancia: '4,1 km', avaliacao: 4.9, avaliacoes: 631, preco: 'R$ 180', online: true, emoji: '🚑', tempo: 'Agora — plantão' },
  { id: 'v4', nome: 'Dr. Thiago Almeida', especialidade: 'Nutrição e rotina', clinica: 'VetLar — Saúde', distancia: '3,5 km', avaliacao: 4.7, avaliacoes: 198, preco: 'R$ 110', online: false, emoji: '🩺', tempo: 'Amanhã, 09:00' },
];

export const SEED_HISTORY: Translation[] = [];

export const SEED_DIARY: DiaryEntry[] = [];

export const NEED_META: Record<string, { emoji: string; cor: string; grad: string; titulo: string }> = {
  'Fome': { emoji: '🍽️', cor: '#84cc16', grad: 'from-lime-400 to-cyan-600', titulo: 'Ele está com fome!' },
  'Sede': { emoji: '💧', cor: '#0ea5e9', grad: 'from-sky-400 to-blue-600', titulo: 'Ele está com sede!' },
  'Dor': { emoji: '🤕', cor: '#e11d48', grad: 'from-rose-500 to-red-600', titulo: 'Pode ser dor — atenção!' },
  'Ansiedade': { emoji: '😰', cor: '#8b5cf6', grad: 'from-blue-600 to-blue-800', titulo: 'Ele está ansioso' },
  'Tédio': { emoji: '🥱', cor: '#64748b', grad: 'from-slate-400 to-slate-600', titulo: 'Ele está entediado' },
  'Quer brincar': { emoji: '🎾', cor: '#22c55e', grad: 'from-emerald-400 to-green-600', titulo: 'Ele quer brincar!' },
  'Quer passear': { emoji: '🦮', cor: '#14b8a6', grad: 'from-teal-400 to-emerald-600', titulo: 'Ele quer passear!' },
  'Quer carinho': { emoji: '❤️', cor: '#ec4899', grad: 'from-pink-500 to-rose-600', titulo: 'Ele quer carinho!' },
  'Quer sair': { emoji: '🚪', cor: '#f97316', grad: 'from-orange-400 to-amber-600', titulo: 'Ele quer sair!' },
};
