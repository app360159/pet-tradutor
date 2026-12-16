# Pet Tradutor v6 — APK pelo CMD (base v5.1 limpa)

App em React + Vite + Tailwind, com o visual azul escuro e verde neon da v4.
Nesta versão o app abre limpo, só com administrador e usuário.

## Gerar o APK no Windows

Veja o passo a passo completo em **README-APK.md**.
Resumo: crie o arquivo `.env`, rode `1-gerar-apk.bat` para gerar
`android\app\build\outputs\apk\debug\app-debug.apk`, ou rode
`2-abrir-android-studio.bat` para abrir o Android Studio automaticamente.

## O que foi tirado e limpo na v5.1

- O texto que ficava embaixo dos botões Entrar e Cadastrar na tela inicial.
- Todos os pets de exemplo que já vinham cadastrados.
- Histórico de traduções de exemplo.
- Rotina e diário de exemplo.
- Alerta de veterinário que já abria ligado.
- Contas de exemplo extras e códigos usados ou gerados de exemplo.

## O que sobrou

Só duas contas:

| Tipo | E-mail | Senha |
| --- | --- | --- |
| Administrador | admin@pettradutor.app | Admin123 |
| Usuário | usuario@exemplo.app | Usuario123 |

E um único código livre para testar um cadastro novo: **PET-1234**.

Ele ficou de propósito: sem ele, para testar o cadastro de um usuário novo
você teria que entrar como administrador e gerar um código antes.
Depois de usado, ele fica marcado como usado, e o administrador gera
códigos novos em **Gestão**.

O app abre vazio, sem pet: Início, Tradutor, Meu Pet, Postura,
Rotina e Saúde, Veterinário e Histórico mostram o estado vazio.
Em **Meu Pet**, toque em **Adicionar meu primeiro pet**, informe nome e
espécie (cachorro ou gato), raça, idade e peso, e salve.
Se o pet for gato, o gato 3D aparece na Início e no Tradutor;
se for cachorro, ou se ainda não houver pet, aparece o cachorro 3D.

O Modo Simulação continua, mas só simula quando você aperta um botão.
Ele não cria dados de exemplo ao abrir o app.

## Limpar o Supabase que já existe

Se o seu Supabase já tem dados de teste da v5, limpe assim:

1. Abra o Supabase, vá em **SQL Editor** e clique em **New query**.
2. Cole **todo** o conteúdo do arquivo **`limpar-banco.sql`** deste projeto.
3. Clique em **Run**.

Isso apaga traduções, rotina, pets e códigos de teste, apaga contas extras
e deixa apenas o administrador, o usuário demo e o código PET-1234 livre.
Aviso: os dados de teste apagados não voltam.

Para um Supabase novo, rode o **`schema.sql`** do mesmo jeito.
Ele cria as tabelas `profiles`, `invite_codes`, `pets`, `translations`
e `routine`, com as permissões e só o administrador, o usuário demo
e o código PET-1234 livre. Nenhum pet de exemplo é criado.

## Subir no GitHub por cima do repositório que já existe

1. Entre no GitHub no repositório **pet-tradutor**.
2. Suba todos os arquivos de dentro da pasta `project/` deste zip,
   por cima dos que já estão lá, e faça o commit na branch `main`.
   Não suba `node_modules` nem `dist`.
3. Esse commit na `main` dispara um build novo sozinho no Cloudflare.
   Espere ele ficar **Ready** e só depois abra o app.

Se preferir, o mesmo commit pode ser só a troca do nome no
`wrangler.toml`, que nesta versão já está certo: `name = "pet-tradutor"`.

## Cloudflare — configurações certas

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Root directory:** `/`
- **Production branch:** `main`

Variáveis em **Settings → Builds → Variables and secrets**,
com o nome exatamente assim:

- `VITE_SUPABASE_URL` = a Project URL do Supabase, terminando só em
  `.supabase.co`, **sem** `/rest/v1/` no final
- `VITE_SUPABASE_ANON_KEY` = a chave anon public, com **EY** no final do nome

Salvar as variáveis sozinho não muda o app já publicado.
Depois de salvar, dispare um build novo com um commit na `main`,
espere ficar **Ready** e confira no app o selo verde
**Online — Supabase conectado**.

## Testar no Bolt

1. Faça upload deste zip no Bolt, ou arraste a pasta `project/`.
2. Rode `npm install` e depois `npm run dev`.
3. Sem as variáveis do Supabase, o app abre em **Modo local**,
   limpo, só com administrador e usuário.

Num aparelho que já testou a v5, esta versão usa chaves novas de
armazenamento, então os dados antigos de exemplo não voltam.
Se ainda aparecer algo antigo, saia da conta e limpe os dados do site
no navegador, depois abra o app de novo.

## Regras do app

- Tela 1 só **Entrar** e **Cadastrar**.
- Cadastro em telas separadas: escolher **Administrador** ou **Usuário**,
  depois só o formulário daquele tipo, com botão Voltar.
- Só pode existir **1 administrador**. Se já houver um, o cadastro de
  administrador é bloqueado.
- Usuário novo precisa de um código válido, gerado pelo administrador
  em **Gestão**. Quando online, o código vale em qualquer celular.
- No Tradutor dá para gravar o latido ou miado de verdade pelo microfone,
  free, com análise aproximada no próprio aparelho, e tirar foto do animal
  para registrar a postura. Os sons simulados continuam para testar.
- Cachorro 3D e gato 3D só na Início e no Tradutor, com imagem 2D de reserva.

## Limites honestos

- **Free tem limite:** Supabase e Cloudflare free aguentam o teste e poucos
  usuários com código. Se muita gente usar, passa do limite free.
- A análise do latido e do miado é aproximada, feita no aparelho,
  sem IA paga. Não é tradução perfeita nem diagnóstico veterinário.
- Senhas em texto simples são só para demonstração. Não use senha real.
- O visualizador 3D vem por CDN e precisa de internet.
  Confira o enquadramento do cachorro e do gato no Bolt e no Cloudflare.
