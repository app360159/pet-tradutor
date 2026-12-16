import { SOUNDS, POSTURES } from './data';

export interface SimFlags { naoComeu: boolean; dormiuDemais: boolean; naoPasseou: boolean; diasDoente: number; }
export interface Probabilidade { necessidade: string; pct: number }
export interface Analise {
  necessidade: string; confianca: number; explicacao: string; acao: string;
  urgencia: 'baixa' | 'media' | 'alta'; tom: string; freq: string; duracao: string;
  probabilidades: Probabilidade[]; fonte: 'ia' | 'aparelho';
}

// Distribuição da regra (aparelho): a maior é a confiança da regra e o resto
// se divide entre as duas outras necessidades mais plausíveis para o contexto.
const OUTRAS: Record<string, string[]> = {
  'Dor': ['Ansiedade', 'Tédio'],
  'Fome': ['Quer carinho', 'Quer passear'],
  'Ansiedade': ['Dor', 'Tédio'],
  'Tédio': ['Quer brincar', 'Quer passear'],
  'Quer passear': ['Quer brincar', 'Quer carinho'],
  'Quer carinho': ['Quer brincar', 'Fome'],
  'Quer brincar': ['Quer passear', 'Quer carinho'],
};

export function distribuicaoDaRegra(necessidade: string, confianca: number): Probabilidade[] {
  const resto = Math.max(0, 100 - confianca);
  const [segunda, terceira] = OUTRAS[necessidade] || ['Ansiedade', 'Tédio'];
  const p2 = Math.round(resto * 0.6);
  const p3 = resto - p2;
  return [
    { necessidade, pct: confianca },
    ...(p2 > 0 ? [{ necessidade: segunda, pct: p2 }] : []),
    ...(p3 > 0 ? [{ necessidade: terceira, pct: p3 }] : []),
  ];
}

const BASE: Record<string, { necessidade: string; confianca: number; explicacao: string; acao: string }> = {
  'latido-agudo': { necessidade: 'Fome', confianca: 88, explicacao: 'Latido agudo, curto e repetido. É o som mais comum de pedido: comida, atenção ou porta aberta.', acao: 'Verifique se está na hora da refeição ou da água. Se já comeu, ofereça atenção.' },
  'latido-grave': { necessidade: 'Quer passear', confianca: 78, explicacao: 'Latido grave e espaçado, geralmente perto da porta ou da coleira. Tom de alerta e de pedido de saída.', acao: 'Leve para um passeio curto e observe se ele se acalma depois.' },
  'latido-curto': { necessidade: 'Quer carinho', confianca: 84, explicacao: 'Um ou dois latidos secos, tom médio. É como um “oi” — ele quer interação com você.', acao: 'Faça carinho, converse com ele e brinque um pouco.' },
  'choramingo': { necessidade: 'Ansiedade', confianca: 86, explicacao: 'Choramingo contínuo e agudo. Cães usam esse som quando sentem medo, dor leve ou carência.', acao: 'Aproxime-se com calma, crie um canto seguro e observe se há dor.' },
  'rosnado': { necessidade: 'Ansiedade', confianca: 82, explicacao: 'Rosnado grave e contínuo. Ele está desconfortável, com medo ou protegendo algo.', acao: 'Não force contato. Afaste o estímulo e dê espaço para ele se acalmar.' },
  'uivo': { necessidade: 'Tédio', confianca: 74, explicacao: 'Uivo longo e melódico. Muitas vezes é solidão, tédio ou resposta a outro som.', acao: 'Ofereça um brinquedo interativo e companhia. Se for frequente, aumente o passeio.' },
  'miado-insistente': { necessidade: 'Fome', confianca: 89, explicacao: 'Miado repetido sem parar. Gatos insistem assim quando querem comida, água ou atenção imediata.', acao: 'Confira pote de ração e água. Se estiver tudo certo, brinque por 10 minutos.' },
  'miado-agudo': { necessidade: 'Dor', confianca: 83, explicacao: 'Miado fino, alto e diferente do padrão do gato. É um dos sons que mais pedem atenção à saúde.', acao: 'Observe apetite e movimento por 24h. Se repetir, fale com o veterinário.' },
  'miado-baixo': { necessidade: 'Quer carinho', confianca: 85, explicacao: 'Miado curto e suave, tom baixo. Saudação tranquila ou pedido calmo de carinho.', acao: 'Responda com carinho e voz calma. Ele só quer estar perto de você.' },
  'ronronado': { necessidade: 'Quer carinho', confianca: 91, explicacao: 'Ronronado contínuo com corpo relaxado. Sinal clássico de bem-estar e relaxamento.', acao: 'Continue o carinho. Ele está feliz e seguro com você.' },
};

export function analisar(somId: string, posturaId: string, flags: SimFlags, petNome: string, petEspecie: string): Analise {
  const som = SOUNDS.find(s => s.id === somId) || SOUNDS[0];
  const postura = POSTURES.find(p => p.id === posturaId) || POSTURES[0];
  const base = BASE[somId] || BASE['latido-agudo'];
  let necessidade = base.necessidade;
  let confianca = base.confianca;
  let explicacao = base.explicacao;
  let acao = base.acao;
  let urgencia: 'baixa' | 'media' | 'alta' = 'baixa';

  // Postura muda a leitura — é o cruzamento que faz a IA parecer inteligente
  if (posturaId === 'encolhido' || posturaId === 'escondido') {
    necessidade = 'Dor';
    confianca = Math.min(96, confianca + 8);
    explicacao = `O som (${som.label.toLowerCase()}) somado à postura “${postura.label.toLowerCase()}” muda tudo: ${petNome} está se protegendo e evitando contato. Isso não é um pedido comum, é um sinal de mal-estar.`;
    acao = 'Não espere: registre o que você viu, observe apetite e xixi, e fale com o veterinário hoje.';
    urgencia = 'alta';
  } else if (posturaId === 'tenso' && (somId.includes('latido') || somId === 'rosnado')) {
    necessidade = 'Ansiedade';
    confianca = Math.min(95, confianca + 6);
    explicacao = `Corpo rígido e olhar fixo junto com ${som.label.toLowerCase()}. ${petNome} está em alerta — pode ser medo, barulho ou algo que ele não gostou.`;
    acao = 'Afaste o estímulo, fale baixo e leve-o para um lugar calmo. Se for frequente, vale uma avaliação de comportamento.';
    urgencia = 'media';
  } else if (posturaId === 'lambendo') {
    if (necessidade === 'Fome' || necessidade === 'Quer carinho') necessidade = 'Ansiedade';
    confianca = Math.min(94, confianca + 5);
    explicacao = `Lambe-se sem parar e emitiu ${som.label.toLowerCase()}. Lamber demais é um sinal clássico de estresse, tédio ou coceira — a IA pesa a postura junto com o som.`;
    acao = 'Distraia com brinquedo, verifique se há vermelhidão na pele e observe se o comportamento continua.';
    urgencia = 'media';
  } else if (posturaId === 'barriga' || posturaId === 'rabo-abando') {
    if (necessidade !== 'Dor') { necessidade = posturaId === 'barriga' ? 'Quer carinho' : 'Quer brincar'; confianca = Math.min(96, confianca + 6); }
    explicacao = `Corpo solto, ${postura.label.toLowerCase()} e ${som.label.toLowerCase()}. Tudo aponta para um pedido feliz: ele quer interagir com você.`;
    acao = 'Aproveite: brinque, faça carinho e reforce esse momento bom.';
  } else if (posturaId === 'orelha-baixa') {
    necessidade = 'Ansiedade'; confianca = Math.min(94, confianca + 5);
    explicacao = `Orelhas baixas e cabeça baixa junto com ${som.label.toLowerCase()}. ${petNome} está inseguro ou com medo de algo.`;
    acao = 'Abaixe-se, fale com voz calma e não encare direto. Deixe ele vir até você.';
    urgencia = 'media';
  }

  // Rotina cruza com o resto e pode virar alerta de saúde
  if (flags.diasDoente >= 2 && (flags.naoComeu || flags.dormiuDemais)) {
    necessidade = 'Dor';
    confianca = Math.min(97, confianca + 10);
    explicacao = `Padrão de doença detectado: ${som.label.toLowerCase()} diferente + ${flags.naoComeu ? 'sem apetite ' : ''}${flags.dormiuDemais ? 'e dormindo demais ' : ''}há ${flags.diasDoente} dias. A rotina mudou junto com o som — e é essa combinação que acende o alerta.`;
    acao = 'Procure o veterinário hoje. Leve o histórico de traduções e o diário de rotina para mostrar a ele.';
    urgencia = 'alta';
  } else if (flags.naoComeu && necessidade === 'Fome') {
    confianca = Math.min(96, confianca + 4);
    explicacao += ` E tem mais um detalhe: ${petNome} não comeu hoje, o que reforça o pedido.`;
  } else if (flags.naoPasseou && necessidade === 'Quer passear') {
    confianca = Math.min(95, confianca + 5);
    explicacao += ` Ele também não passeou hoje, então a energia acumulada pesa na leitura.`;
  } else if (flags.dormiuDemais && necessidade === 'Tédio') {
    necessidade = 'Ansiedade'; confianca = 80;
    explicacao = `Ele dormiu demais hoje e ainda emitiu esse som. Quando o sono aumenta junto com o som, a IA desconfia de cansaço, dor ou ansiedade — não só de tédio.`;
    urgencia = 'media';
  }

  // Ajuste por espécie
  if (petEspecie === 'Gato' && somId.startsWith('latido')) { confianca = Math.max(55, confianca - 20); explicacao += ' Atenção: esse som é típico de cão — confirme se o som gravado foi mesmo do seu gato.'; }
  if (petEspecie === 'Cão' && somId.startsWith('miado')) { confianca = Math.max(55, confianca - 20); explicacao += ' Atenção: esse som é típico de gato — confirme se o som gravado foi mesmo do seu cão.'; }

  return { necessidade, confianca, explicacao, acao, urgencia, tom: som.tom, freq: som.freq, duracao: som.duracao, probabilidades: distribuicaoDaRegra(necessidade, confianca), fonte: 'aparelho' };
}
