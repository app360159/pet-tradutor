# PetTradutor — gerar o APK pelo CMD no Windows

Este projeto já está pronto para virar APK com Capacitor.
O APK final é gerado no seu notebook Windows, porque é lá que fica o Android Studio.

Nome do app no celular: **PetTradutor**
Identificação do app: `app.pettradutor.web`

## Antes de começar

1. Instale o **Android Studio** no Windows, se ainda não tiver.
2. Abra o Android Studio **uma vez** e deixe ele baixar o Android SDK. Isso pode demorar na primeira vez.
3. Instale o **Node.js** no Windows, se ainda não tiver.
4. Descompacte o zip e entre na pasta **`project`**. É dentro dela que ficam os arquivos `.bat`.

## Colocar o Supabase no APK (para ficar Online)

Sem isso, o APK abre em **Modo local**.

1. Na pasta `project`, copie o arquivo **`.env.example`** e renomeie a cópia para **`.env`** (só `.env`, sem nada depois).
2. Abra o `.env` no Bloco de Notas e coloque os seus valores:

```text
VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
VITE_SUPABASE_ANON_KEY=SUA-CHAVE-ANON-PUBLIC
```

3. Atenção:
   - `VITE_SUPABASE_URL` termina só em `.supabase.co`, **sem** `/rest/v1/` no final.
   - `VITE_SUPABASE_ANON_KEY` é com **EY** no final.
   - Não mande esses valores no chat.
   - Não suba o arquivo `.env` para o GitHub. Ele já está no `.gitignore`.
4. Faça isso **antes** de gerar o APK. Se gerar sem o `.env`, precisa gerar de novo depois de criar o `.env`.

## Jeito 1 — gerar o APK pelo CMD

1. Abra a pasta `project`.
2. Dê dois cliques em **`1-gerar-apk.bat`**.
   - Se preferir pelo CMD: abra o CMD dentro da pasta `project` e rode:

```bat
1-gerar-apk.bat
```

3. Espere ele fazer tudo sozinho:
   - `npm install`
   - `npm run build`
   - `npx cap sync android`
   - `gradlew.bat assembleDebug` dentro da pasta `android`
4. No final, ele mostra onde o APK ficou e abre a pasta no Explorer.
5. O APK fica aqui:

```text
android\app\build\outputs\apk\debug\app-debug.apk
```

6. Passe esse `app-debug.apk` para o celular e instale. Se o celular pedir, permita instalar de fontes desconhecidas / desta fonte.
7. Abra o PetTradutor no celular e confira o selo **Online — Supabase conectado**.

Contas para testar: administrador `admin@pettradutor.app` / `Admin123` e usuário `usuario@exemplo.app` / `Usuario123`. Código demo: `PET-1234`.

## Jeito 2 — abrir o Android Studio automaticamente

1. Na pasta `project`, dê dois cliques em **`2-abrir-android-studio.bat`**.
   - Pelo CMD:

```bat
2-abrir-android-studio.bat
```

2. Ele gera o app web, sincroniza com o Android e roda `npx cap open android`, que abre o Android Studio já no projeto.
3. Espere o Gradle sincronizar dentro do Android Studio. Na primeira vez pode demorar.
4. Para rodar direto no celular:
   - Conecte o celular por cabo USB.
   - Ligue a **depuração USB** no celular.
   - Aceite a autorização que aparece no celular, se aparecer.
   - No Android Studio, aperte o botão verde **Run**.

Se o comando de abrir falhar, o script tenta abrir direto por:

```bat
"C:\Program Files\Android\Android Studio\bin\studio64.exe" "%CD%\android"
```

## Erros comuns

- **Java / JAVA_HOME não encontrado:** instale o Android Studio e abra ele uma vez. O script `1-gerar-apk.bat` tenta usar o Java que vem dentro do Android Studio.
- **SDK não encontrado / SDK location not found:** abra o Android Studio uma vez e deixe ele baixar o SDK. O SDK normalmente fica em `C:\Users\SEU-USUARIO\AppData\Local\Android\Sdk`.
- **Celular não aparece no Android Studio:** confira o cabo USB, ligue a depuração USB e aceite a autorização no celular. Tente outro cabo/porta USB.
- **App abre em Modo local:** faltou o arquivo `.env` antes de gerar, ou o nome da variável está errado, ou a URL está com `/rest/v1/` no final. Corrija o `.env` e rode `1-gerar-apk.bat` de novo.
- **Build falhou:** leia a última mensagem vermelha na janela do CMD. Ela fica aberta porque os scripts têm `pause` no final. Tire um print dessa mensagem, sem mostrar valores do `.env`.

## Limite honesto

- O `app-debug.apk` é para **testar no seu celular**. Ele já instala e funciona como app.
- Para **publicar na Play Store** é outro passo: precisa de conta de desenvolvedor do Google Play, gerar um arquivo **AAB assinado** com a sua chave de assinatura e passar pela revisão da loja. O arquivo `3-gerar-apk-release.bat` explica isso e **não** gera chave nem senha por você. Guarde a chave de assinatura em lugar seguro e nunca suba ela nem o `.env` para o GitHub.
- A gravação do latido/miado pede permissão de microfone no celular. A foto do animal pede permissão de câmera. O app já declara essas permissões no Android.
