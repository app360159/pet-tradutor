# Pet Tradutor v5 — realista: GitHub + Supabase + Cloudflare

App completo em React + Vite + Tailwind, com o visual azul escuro neon verde da v4.
Agora ele é realista: contas, códigos de convite, pets, histórico de traduções
e rotina podem sincronizar pelo Supabase entre o notebook e os 2 celulares.
Sem o Supabase configurado, ele continua funcionando em **Modo local**
(dados salvos só neste aparelho), igual à v4 — é assim que você testa no Bolt.

No Tradutor dá para **gravar o latido/miado de verdade** pelo microfone do
celular (free, sem servidor pago): o app mede duração, volume e frequência
aproximada no próprio aparelho, deixa ouvir a gravação de novo e cruza com a
postura e a rotina. Também dá para tirar foto do animal para registrar a
postura (fica só uma miniatura leve no aparelho). Os sons simulados e o Modo
Simulação continuam para testar sem o pet por perto.

> Limite honesto: a análise do latido é **aproximada** e feita no aparelho.
> Ela não é uma tradução perfeita nem um diagnóstico. Se o pet piorar,
> procure um veterinário de verdade.

## Passo a passo para o Mauro (GitHub → Supabase → Cloudflare)

### 1) GitHub
1. Entre no GitHub e crie um repositório novo chamado **pet-tradutor**.
2. Suba **todos os arquivos de dentro da pasta `project/`** deste zip
   (não suba a pasta `node_modules` nem a pasta `dist` — elas nem estão no zip).

### 2) Supabase
3. Entre no Supabase e crie um projeto novo chamado **pet-tradutor**
   (pode ser o plano free).
4. No menu do projeto, abra **SQL Editor**, clique em **New query**,
   cole **todo** o conteúdo do arquivo **`schema.sql`** deste projeto e clique em **Run**.
   Isso cria as tabelas `profiles`, `invite_codes`, `pets`, `translations`
   e `routine`, já com as permissões (GRANTs) e as contas demo.
5. Vá em **Settings → API** (ou **Project Settings → API**) e copie:
   - a **Project URL**
   - a chave **anon public**

### 3) Cloudflare
6. Entre no Cloudflare, abra **Workers & Pages**, clique em **Create** e
   conecte o repositório **pet-tradutor** do GitHub.
   O nome do Worker já está certo no `wrangler.toml`: **pettradutor**.
7. Nas configurações do projeto no Cloudflare (**Settings → Variables**),
   coloque estas duas variáveis com o nome **exatamente assim**:
   - `VITE_SUPABASE_URL` = a Project URL que você copiou
   - `VITE_SUPABASE_ANON_KEY` = a chave anon public que você copiou

   ⚠️ **Cuidado para não errar o nome:** é `VITE_SUPABASE_ANON_KEY` com
   **EY no final**. Se escrever `VITE_SUPABASE_ANON_K` (faltando o EY),
   o app fica em Modo local e não sincroniza — já aconteceu isso antes!
8. Clique em **Deploy / Publicar** e espere o Cloudflare terminar.
9. Abra o link publicado no notebook e nos 2 celulares. No topo do app tem
   que aparecer o selo verde **“Online — Supabase conectado”**.
   Se aparecer “Modo local”, confira o nome das variáveis do passo 7 e
   publique de novo.

### 4) Testar de verdade
10. Entre com a conta demo do administrador (abaixo), abra **Gestão** e
    clique em **Gerar novo código**. Copie o código.
11. No outro celular, toque em **Cadastrar → Usuário**, preencha e cole o
    código. O cadastro tem que funcionar no outro aparelho — é o código
    gravado no Supabase.
12. Faça uma tradução no notebook e confira se ela aparece no Histórico
    do celular (mesma conta). Registre a rotina e confira também.
13. No Tradutor, toque em **GRAVAR**, autorize o microfone, grave o latido
    ou miado e toque em **PARAR**. Ouça a gravação e veja o resultado.

## Contas demo e código demo

| Tipo | E-mail | Senha |
| --- | --- | --- |
| Administrador | admin@pettradutor.app | Admin123 |
| Usuário | usuario@exemplo.app | Usuario123 |

Código de convite demo: **PET-1234**

No Modo local (Bolt, sem Supabase) essas contas já vêm criadas no aparelho.
No Supabase, elas são criadas pelo seed do `schema.sql` (passo 4 acima).
Senha em texto simples é só para demonstração — não use senha real.

## Como rodar no Bolt (Modo local, para testar antes)

1. Faça upload deste zip no Bolt (ou arraste a pasta `project/`).
2. Rode `npm install` e depois `npm run dev`.
3. Abra o preview no notebook e nos celulares. Vai aparecer “Modo local”,
   porque no Bolt as variáveis do Supabase não estão configuradas.
   Se quiser testar online no Bolt, coloque `VITE_SUPABASE_URL` e
   `VITE_SUPABASE_ANON_KEY` nas variáveis de ambiente do projeto no Bolt
   (veja o arquivo `.env.example`).

## Regras do app

- Tela 1 só **Entrar** e **Cadastrar**; cadastro em telas separadas
  (escolher Administrador ou Usuário, depois só o formulário daquele tipo).
- Só pode existir **1 administrador**. Se já houver um, o cadastro de
  administrador é bloqueado, também consultando o Supabase quando online.
- Usuário novo precisa de **código de convite válido**, gerado pelo
  administrador em **Gestão**. Quando online, o código vale em qualquer celular.
- Cachorro 3D (940 KB) e gato 3D (780 KB) só na Início e no Tradutor,
  com imagem 2D de reserva. O visualizador 3D vem por CDN e precisa de
  internet; confira o enquadramento no Bolt/Cloudflare.

## Limites honestos

- **Free tem limite:** Supabase e Cloudflare free aguentam o teste e poucos
  usuários (só quem tem código de convite). Se muita gente usar, passa do
  limite free e começa a custar.
- A análise do latido/miado é aproximada, feita no aparelho, sem IA paga.
  Ela interpreta probabilidades — não é diagnóstico veterinário.
- Sem o Supabase configurado, cada aparelho tem suas próprias contas e dados.
