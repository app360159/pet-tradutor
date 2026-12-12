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

export const PETS: Pet[] = [
  {
    id: 'thor', nome: 'Thor', especie: 'Cão', raca: 'Golden Retriever', idade: '3 anos', peso: '32 kg',
    sexo: 'Macho', emoji: '🐶', grad: 'from-lime-400 via-orange-500 to-rose-500', cor: '#f59e0b',
    personalidade: 'Carinhoso, agitado e apaixonado por bolinha. Late quando fica sozinho por muito tempo.',
    alimentacao: 'Ração premium 2x ao dia (7h e 18h) + petisco de treino',
    chip: 'BR-98234-771',
    vacinas: [
      { nome: 'Antirrábica', data: '12/03/2026', status: 'Em dia' },
      { nome: 'V10', data: '12/03/2026', status: 'Em dia' },
      { nome: 'Tosse dos canis', data: '20/01/2026', status: 'Em dia' },
      { nome: 'Gripe canina', data: '05/11/2026', status: 'Vence em 30 dias' },
    ],
    rotina: [
      { hora: '07:00', atividade: 'Café da manhã + xixi', icone: '🍽️' },
      { hora: '08:00', atividade: 'Passeio no parque (40 min)', icone: '🦮' },
      { hora: '12:30', atividade: 'Soneca no sol', icone: '☀️' },
      { hora: '18:00', atividade: 'Jantar + brincadeira', icone: '🎾' },
      { hora: '21:30', atividade: 'Último xixi e dormir', icone: '🌙' },
    ],
  },
  {
    id: 'luna', nome: 'Luna', especie: 'Gato', raca: 'SRD (vira-lata)', idade: '2 anos', peso: '4,2 kg',
    sexo: 'Fêmea', emoji: '🐱', grad: 'from-blue-800 via-cyan-500 to-lime-400', cor: '#22d3ee',
    personalidade: 'Independente, curiosa e muito vocal à noite. Mia insistente quando quer atenção ou comida.',
    alimentacao: 'Ração para gatos castrados 3x ao dia + sachê à noite',
    chip: 'BR-98234-552',
    vacinas: [
      { nome: 'Antirrábica', data: '08/02/2026', status: 'Em dia' },
      { nome: 'V4 felina', data: '08/02/2026', status: 'Em dia' },
      { nome: 'FeLV', data: '15/09/2026', status: 'Em dia' },
    ],
    rotina: [
      { hora: '06:30', atividade: 'Café da manhã + miado de bom dia', icone: '🍽️' },
      { hora: '10:00', atividade: 'Caça imaginária pela casa', icone: '🧶' },
      { hora: '14:00', atividade: 'Soneca na janela', icone: '🪟' },
      { hora: '19:00', atividade: 'Sachê + carinho no sofá', icone: '🐟' },
      { hora: '23:00', atividade: 'Corrida maluca da meia-noite', icone: '🌙' },
    ],
  },
  {
    id: 'max', nome: 'Max', especie: 'Cão', raca: 'Bulldog Francês', idade: '5 anos', peso: '13 kg',
    sexo: 'Macho', emoji: '🐾', grad: 'from-blue-900 via-blue-600 to-cyan-400', cor: '#00cfff',
    personalidade: 'Calmo, teimoso e grudado no dono. Ronca alto e fica ansioso com barulho de fogos e chuva.',
    alimentacao: 'Ração hipoalergênica 2x ao dia, sem petisco com corante',
    chip: 'BR-98234-908',
    vacinas: [
      { nome: 'Antirrábica', data: '22/04/2026', status: 'Em dia' },
      { nome: 'V10', data: '22/04/2026', status: 'Em dia' },
      { nome: 'Leishmaniose', data: '10/08/2026', status: 'Em dia' },
    ],
    rotina: [
      { hora: '07:30', atividade: 'Café da manhã devagar', icone: '🍽️' },
      { hora: '09:00', atividade: 'Passeio curto (15 min)', icone: '🦮' },
      { hora: '13:00', atividade: 'Soneca longa + ronco', icone: '😴' },
      { hora: '18:30', atividade: 'Jantar + colo no sofá', icone: '🛋️' },
      { hora: '22:00', atividade: 'Dormir na caminha', icone: '🌙' },
    ],
  },
];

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

export const SEED_HISTORY: Translation[] = [
  { id: 'h1', petId: 'thor', petNome: 'Thor', data: '04/12/2026', hora: '07:12', som: 'latido-agudo', somLabel: 'Latido agudo', postura: 'rabo-abando', posturaLabel: 'Rabo abanando', necessidade: 'Fome', confianca: 92, explicacao: 'Latido agudo e repetido às 7h12, logo antes da refeição, com rabo solto e corpo animado. Padrão clássico de pedido de comida.', acao: 'Sirva a refeição no horário e elogie a calma depois.', urgencia: 'baixa' },
  { id: 'h2', petId: 'luna', petNome: 'Luna', data: '03/12/2026', hora: '23:40', som: 'miado-insistente', somLabel: 'Miado insistente', postura: 'tenso', posturaLabel: 'Tenso / Alerta', necessidade: 'Quer brincar', confianca: 88, explicacao: 'Miado repetido à noite com corpo tenso e energia alta. Luna estava entediada e pedindo estímulo antes de dormir.', acao: 'Brinque 10 minutos com varinha ou bolinha e depois ofereça sachê.', urgencia: 'baixa' },
  { id: 'h3', petId: 'luna', petNome: 'Luna', data: '03/12/2026', hora: '08:05', som: 'miado-agudo', somLabel: 'Miado agudo', postura: 'escondido', posturaLabel: 'Escondido', necessidade: 'Dor', confianca: 81, explicacao: 'Miado fino e alto, diferente do padrão dela, com postura escondida e apetite menor no dia. Sinal de atenção, não de pedido comum.', acao: 'Observe por 24h. Se repetir, agende o veterinário.', urgencia: 'media' },
  { id: 'h4', petId: 'max', petNome: 'Max', data: '02/12/2026', hora: '18:20', som: 'choramingo', somLabel: 'Choramingo / ganido', postura: 'orelha-baixa', posturaLabel: 'Orelha baixa', necessidade: 'Ansiedade', confianca: 86, explicacao: 'Choramingo contínuo durante a chuva, com orelhas baixas e corpo encolhido. Padrão típico de ansiedade por barulho.', acao: 'Crie um canto seguro, coloque som calmo e fique por perto.', urgencia: 'media' },
  { id: 'h5', petId: 'thor', petNome: 'Thor', data: '02/12/2026', hora: '16:45', som: 'latido-curto', somLabel: 'Latido curto', postura: 'barriga', posturaLabel: 'Barriga pra cima', necessidade: 'Quer carinho', confianca: 94, explicacao: 'Dois latidos secos seguidos de barriga para cima e corpo totalmente relaxado. Pedido claro de atenção e carinho.', acao: 'Faça carinho por alguns minutos e brinque com a bolinha.', urgencia: 'baixa' },
  { id: 'h6', petId: 'max', petNome: 'Max', data: '01/12/2026', hora: '09:30', som: 'latido-grave', somLabel: 'Latido grave', postura: 'tenso', posturaLabel: 'Tenso / Alerta', necessidade: 'Quer passear', confianca: 79, explicacao: 'Latido grave perto da porta, com corpo tenso e olhar para a coleira. Ele associou o som à hora do passeio.', acao: 'Leve para um passeio curto de 15 minutos.', urgencia: 'baixa' },
];

export const SEED_DIARY: DiaryEntry[] = [
  { id: 'd1', data: '04/12/2026', petId: 'thor', comeu: 'Tudo', dormiuHoras: 11, passeou: true, xixi: 4, coco: 2, energia: 9, humor: 'Animado', obs: 'Brincou muito no parque, comeu tudo.' },
  { id: 'd2', data: '03/12/2026', petId: 'thor', comeu: 'Tudo', dormiuHoras: 10, passeou: true, xixi: 4, coco: 2, energia: 8, humor: 'Animado', obs: 'Dia normal, sem sinais de estresse.' },
  { id: 'd3', data: '02/12/2026', petId: 'thor', comeu: 'Metade', dormiuHoras: 12, passeou: false, xixi: 3, coco: 1, energia: 5, humor: 'Cabisbaixo', obs: 'Choveu, não passeou e comeu menos.' },
  { id: 'd4', data: '04/12/2026', petId: 'luna', comeu: 'Pouco', dormiuHoras: 15, passeou: false, xixi: 2, coco: 1, energia: 4, humor: 'Apática', obs: 'Mia agudo e dorme mais que o normal — observar.' },
  { id: 'd5', data: '03/12/2026', petId: 'luna', comeu: 'Pouco', dormiuHoras: 14, passeou: false, xixi: 2, coco: 1, energia: 5, humor: 'Apática', obs: 'Segundo dia comendo pouco. Alerta ligado.' },
  { id: 'd6', data: '04/12/2026', petId: 'max', comeu: 'Tudo', dormiuHoras: 13, passeou: true, xixi: 3, coco: 2, energia: 7, humor: 'Calmo', obs: 'Roncou a tarde toda, dia tranquilo.' },
];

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
