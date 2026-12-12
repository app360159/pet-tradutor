import { createClient, SupabaseClient } from '@supabase/supabase-js';

// ATENÇÃO: os nomes têm que ser EXATAMENTE estes no Cloudflare e no Bolt.
// VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY (com EY no final de KEY!)
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabaseConfigurado = Boolean(url && anonKey && url.startsWith('http'));
export const supabase: SupabaseClient | null = supabaseConfigurado
  ? createClient(url!, anonKey!)
  : null;

export type ModoApp = 'local' | 'online' | 'verificando';

/** Testa se o Supabase responde e se as tabelas existem. */
export async function verificarSupabase(): Promise<boolean> {
  if (!supabase) return false;
  try {
    const { error } = await supabase.from('invite_codes').select('id').limit(1);
    return !error;
  } catch {
    return false;
  }
}

/** ID único gerado no cliente — nunca colide entre aparelhos. */
export function novoId(prefixo: string): string {
  return `${prefixo}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
