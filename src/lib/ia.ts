// IA externa (Google Gemini, plano grátis) — probabilidades de verdade.
// Sem chave (VITE_GEMINI_API_KEY), sem internet ou se a IA falhar, devolve
// null e o app usa a análise de sempre, no aparelho. Nunca quebra o app.

export interface Probabilidade { necessidade: string; pct: number }
export interface ResultadoIA {
  probabilidades: Probabilidade[];
  explicacao: string;
  acao: string;
  urgencia: 'baixa' | 'media' | 'alta';
}

export const NECESSIDADES_IA = ['Fome', 'Dor', 'Ansiedade', 'Tédio', 'Quer passear', 'Quer carinho', 'Quer brincar'];

export const iaConfigurada = Boolean(
  (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim(),
);

function blobParaBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const leitor = new FileReader();
    leitor.onload = () => {
      const texto = String(leitor.result || '');
      resolve(texto.includes(',') ? texto.split(',')[1] : texto);
    };
    leitor.onerror = () => reject(new Error('Não consegui ler o áudio.'));
    leitor.readAsDataURL(blob);
  });
}

export async function analisarComIA(
  blob: Blob,
  ctx: {
    especie: string; petNome: string; posturaLabel: string;
    naoComeu: boolean; dormiuDemais: boolean; naoPasseou: boolean; diasDoente: number;
    duracaoSeg: number; volume: number; freqHz: number;
  },
): Promise<ResultadoIA | null> {
  const chave = (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim();
  if (!chave) return null;
  try {
    const base64 = await blobParaBase64(blob);
    const controle = new AbortController();
    const tempo = window.setTimeout(() => controle.abort(), 25000);
    let resposta: Response;
    try {
      resposta = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(chave)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controle.signal,
          body: JSON.stringify({
            generationConfig: { responseMimeType: 'application/json', temperature: 0.2 },
            contents: [{
              parts: [
                {
                  text: `Você é um especialista em comportamento de pets. Analise este áudio de um ${ctx.especie} chamado ${ctx.petNome}. Postura observada: ${ctx.posturaLabel}. Rotina: não comeu hoje=${ctx.naoComeu ? 'sim' : 'não'}, dormiu demais=${ctx.dormiuDemais ? 'sim' : 'não'}, não passeou=${ctx.naoPasseou ? 'sim' : 'não'}, dias com padrão alterado=${ctx.diasDoente}. Áudio medido no aparelho: ${ctx.duracaoSeg}s, volume ${ctx.volume}%, frequência aproximada ${ctx.freqHz} Hz. Responda SOMENTE este JSON, sem texto fora dele: {"probabilidades": [{"necessidade": "Fome", "pct": 30}, {"necessidade": "Dor", "pct": 25}, {"necessidade": "Ansiedade", "pct": 20}, {"necessidade": "Tédio", "pct": 10}, {"necessidade": "Quer passear", "pct": 8}, {"necessidade": "Quer carinho", "pct": 5}, {"necessidade": "Quer brincar", "pct": 2}], "explicacao": "frase curta em português explicando por que a maior probabilidade venceu", "acao": "frase curta em português dizendo o que o dono deve fazer agora", "urgencia": "baixa"}. Use SOMENTE estas necessidades: ${NECESSIDADES_IA.join(', ')}. Os pct somam 100. Urgencia "alta" só se houver sinal forte de dor ou doença. Não é um diagnóstico veterinário.`,
                },
                { inlineData: { mimeType: blob.type || 'audio/webm', data: base64 } },
              ],
            }],
          }),
        },
      );
    } finally {
      window.clearTimeout(tempo);
    }
    if (!resposta.ok) return null;
    const dados = await resposta.json() as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
    const texto = dados?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
    const limpo = texto.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(limpo) as Partial<ResultadoIA>;
    if (!Array.isArray(parsed.probabilidades) || !parsed.probabilidades.length) return null;
    const lista = parsed.probabilidades
      .filter((p) => p && NECESSIDADES_IA.includes(p.necessidade) && Number.isFinite(p.pct))
      .map((p) => ({ necessidade: p.necessidade, pct: Math.max(0, Math.min(100, Math.round(p.pct))) }))
      .sort((a, b) => b.pct - a.pct);
    if (!lista.length || lista[0].pct <= 0) return null;
    const soma = lista.reduce((s, p) => s + p.pct, 0);
    const normalizada = lista.map((p) => ({ ...p, pct: Math.round((p.pct / soma) * 100) }));
    const diff = 100 - normalizada.reduce((s, p) => s + p.pct, 0);
    if (diff !== 0) normalizada[0].pct += diff;
    const urgencia = parsed.urgencia === 'alta' || parsed.urgencia === 'media' ? parsed.urgencia : 'baixa';
    return {
      probabilidades: normalizada,
      explicacao: typeof parsed.explicacao === 'string' && parsed.explicacao.trim() ? parsed.explicacao.trim() : 'A IA ouviu o áudio e comparou o padrão com os sons mais comuns de cães e gatos.',
      acao: typeof parsed.acao === 'string' && parsed.acao.trim() ? parsed.acao.trim() : 'Observe o pet e, se o comportamento persistir, fale com o veterinário.',
      urgencia,
    };
  } catch {
    return null;
  }
}
