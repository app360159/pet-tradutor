# Pet Tradutor v6 — IA com probabilidades (Gemini, grátis)

## O que mudou na v6

Antes, o app media o latido no aparelho e usava uma tabelinha fixa: cada som
tinha uma confiança fixa (ex.: 88% para fome). Agora, quando há gravação real
e a chave abaixo está configurada, o app manda o áudio para a IA do Google
(Gemini) e ela devolve as probabilidades de verdade, somando 100% — por
exemplo: Dor 60%, Ansiedade 25%, Fome 15%. A tela mostra as 3 maiores, com
barrinha, e diz se foi a "IA do Google" ou a "análise no aparelho".

Sem chave, sem internet ou se a IA falhar, o app volta sozinho para a análise
de sempre, no aparelho. Nada quebra e nenhuma tela mudou.

## Como ligar a IA — chave grátis, passo a passo

1. No navegador, entre em **Google AI Studio**: https://aistudio.google.com
2. Entre com a sua conta do Google.
3. Clique em **Get API Key** (ou "Criar chave de API").
4. Clique em **Create API key** e copie a chave (as chaves novas começam
   com `AQ.` e têm uns 53 caracteres — é o formato novo do Google, está
   certo assim; as antigas começavam com `AIza`).
5. No arquivo `.env` do projeto, cole na linha:
   `VITE_GEMINI_API_KEY=AIza...`
   (Se ainda não tem `.env`, copie o `.env.example` para `.env` primeiro.)
6. No Bolt e no Cloudflare, coloque a mesma variável `VITE_GEMINI_API_KEY`
   com o mesmo valor, igual já faz com as do Supabase.
7. Gere o APK de novo, ou publique de novo no Cloudflare.

## Limite grátis

O plano grátis do Gemini tem um limite por minuto e por dia. Se passar do
limite, a análise daquela vez volta para o modo do aparelho — o app avisa
na tela que foi "análise no aparelho". Não cobra nada sozinho.

## Privacidade

Com a chave ligada, cada gravação que você mandar traduzir é enviada ao
Google para análise. Sem a chave, o áudio não sai do aparelho.

## Arquivos mexidos na v6

- `src/lib/ia.ts` (novo): chama a Gemini e devolve as probabilidades.
- `src/engine.ts`: a análise agora traz `probabilidades` e `fonte`.
- `src/App.tsx`: tenta a IA com o áudio gravado; senão, usa a regra.
- `src/components/Translator.tsx`: manda o áudio gravado e mostra o top 3.
- `.env.example` e este arquivo.
