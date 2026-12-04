# Palavra a Dois

Bíblia, Evangelho do dia e reflexões para o casal, com recados só de vocês dois.
Funciona no navegador e pode ser instalado na tela inicial do celular.

> **Atenção à privacidade:** um site no GitHub Pages fica **público**: qualquer pessoa com o endereço consegue abrir o app e ver as **fotos da viagem** que estão na pasta `media/`. Os **recados** não ficam públicos: ficam no Firebase, protegidos por login e pelas regras do passo 2.

---

## 1. Publicar no GitHub Pages

1. Repositório: `Marcelovitoriano/palavraadois`.
2. Envie **todos os arquivos desta pasta** para ele (botão *Add file › Upload files*, arrastando a pasta inteira), mantendo as pastas `media/`, `icons/` e `functions/`.
3. No repositório: **Settings › Pages › Build and deployment › Source: Deploy from a branch**, branch `main`, pasta `/ (root)`, **Save**.
4. Em um ou dois minutos o app fica em `https://marcelovitoriano.github.io/palavraadois/`.

Até aqui já funcionam: Evangelho do dia com o texto, leituras do casal, os 73 livros, fotos, vídeos, música e a playlist do Spotify.

## 2. Recados com o Firebase (gratuito)

1. Entre em <https://console.firebase.google.com> com uma conta Google e crie um projeto (pode desligar o Google Analytics).
2. **Adicionar app › Web** (ícone `</>`), dê um nome e copie o bloco `firebaseConfig`. Cole os valores no arquivo **`firebase-config.js`** deste repositório.
3. **Authentication › Primeiros passos › E-mail/senha › Ativar**.
4. **Authentication › Configurações › Domínios autorizados › Adicionar domínio**: `marcelovitoriano.github.io`.
5. **Firestore Database › Criar banco de dados**, local **Estados Unidos (us-central1 / nam5)**, modo de produção. (São Paulo pode não aparecer no plano gratuito.)
6. **Firestore › Regras**: apague o que estiver lá, cole o conteúdo do arquivo **`firestore.rules`**, **troque os dois e-mails** pelos de vocês e toque em **Publicar**.
7. Envie o `firebase-config.js` preenchido para o GitHub (substituindo o antigo).

Depois, cada um abre o app › **Recados** › **Primeira vez? Criar conta**, usando **exatamente** o e-mail que está nas regras, confirma o e-mail pelo link recebido e toca em **Já confirmei**.

As fotos dos recados ficam dentro do próprio Firestore (reduzidas no celular antes do envio), então o plano gratuito basta.

## 3. Notificações no celular (opcional)

As notificações precisam de uma pequena função na nuvem, e o Firebase só permite funções no plano **Blaze** (pago conforme o uso, com uma cota gratuita). Para o uso de um casal, o custo esperado é zero ou quase zero, mas **é preciso cadastrar um cartão**. Ao mudar de plano, crie um **alerta de orçamento** (por exemplo R$ 5).

1. **Configurações do projeto › Cloud Messaging › Certificados push da Web › Gerar par de chaves**. Copie a chave e cole em `vapidKey` no `firebase-config.js`.
2. Mude o projeto para o plano **Blaze** (canto inferior esquerdo do console).
3. No computador, instale o **Node.js 22** e depois, no terminal: `npm install -g firebase-tools`.
4. Em `functions/index.js`, o `APP_URL` já está com o endereço do app.
5. No terminal, dentro da pasta do repositório:
   ```
   firebase login
   firebase use --add        (escolha o projeto)
   cd functions && npm install && cd ..
   firebase deploy --only functions,firestore:rules
   ```
6. No app, em **Recados**, cada um toca em **Ativar notificações** no próprio celular.

## 4. Instalar no celular

- **Android (Chrome):** abra o endereço do app › menu ⋮ › **Instalar app**.
- **iPhone (Safari, iOS 16.4 ou mais novo):** abra o endereço › botão Compartilhar › **Adicionar à Tela de Início**. **Abra o app pelo ícone** e só então ative as notificações (no iPhone elas só funcionam assim).

## Manutenção

- As referências dos Evangelhos dos dias de semana vão até **31/12/2027** (`media/leituras.json`). Domingos, solenidades, Advento, Semana Santa e oitava da Páscoa são calculados pelo app sem data limite.
- Para atualizar fotos, troque os arquivos em `media/` mantendo os nomes. Ao mudar arquivos, altere `pad-v1` para `pad-v2` em `sw.js` para os celulares baixarem a versão nova.

## Créditos

- Texto bíblico: **Bíblia Portuguesa Mundial**, domínio público.
- Referências dos dias de semana: **Catholic Readings API** (licença MIT, ver `LICENCAS/`).
- Música: Pachelbel e Bach, domínio público, sintetizados pelo próprio app.
- Fotos e vídeos: acervo pessoal do casal.
