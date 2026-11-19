# Passo a Passo de Configuração do Firebase para o App Carona

Este guia orienta a integração com o [Firebase Console](https://console.firebase.google.com/) para que todas as funções em nuvem, banco em tempo real e disparos de alertas funcionem na sua comunidade.

---

## 1. Criar o Projeto no Firebase

1. Acesse o [Firebase Console](https://console.firebase.google.com/) com sua conta Google.
2. Clique em **"Adicionar projeto"** (ou "Criar projeto").
3. Digite o nome: `carona-comunidade`.
4. Pode desativar o Google Analytics se preferir simplificar e clique em **Criar Projeto**.

---

## 2. Ativar o Firestore Database (Banco de Dados em Tempo Real)

1. No menu lateral esquerdo, clique em **Criação** > **Firestore Database**.
2. Clique no botão **Criar banco de dados**.
3. Selecione o local do servidor (ex: `southamerica-east1` em São Paulo).
4. Escolha **"Iniciar no modo de teste"** para os primeiros testes.
5. Na aba **Regras**, copie e cole o conteúdo do arquivo:
   `firebase/firestore.rules` deste repositório e clique em **Publicar**.

### Estrutura das Coleções:
* `usuarios`: Armazena cadastro (nome, whatsapp, senha, bairro, status: 'pendente' | 'aprovado', tipoPerfil: 'admin' | 'participante').
* `eventos`: Cadastro de encontros da comunidade (titulo, data, horario, local, avisosProgramados).
* `avisos_comunicados`: Avisos com alerta sonoro disparados para os celulares.
* `caronas_ofertas`: Ofertas criadas pelos motoristas voluntários com vagas e bairros atendidos.
* `caronas_pedidos`: Pedidos dos participantes que precisam de carona nos seus respectivos bairros.

---

## 3. Ativar o Firebase Cloud Messaging (Push Notifications e Toque)

1. No menu do Firebase, vá em **Configurações do Projeto** (ícone de engrenagem) > **Cloud Messaging**.
2. Garanta que a API do Cloud Messaging (V1) esteja ativada.
3. Isso permitirá disparar push notifications de alta prioridade que fazem o celular tocar e vibrar.

---

## 4. Conectar as Credenciais no Aplicativo

1. Em **Configurações do Projeto** > aba **Geral**, role até **Seus aplicativos**.
2. Clique no ícone de Web `</>` ou Android.
3. Dê o nome de `Carona Comunidade` e registre o app.
4. O Firebase exibirá um bloco de chaves `firebaseConfig`. Copie esses dados para o arquivo `.env` do projeto:

```env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=seu-projeto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=seu-projeto
VITE_FIREBASE_STORAGE_BUCKET=seu-projeto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=1234567890
VITE_FIREBASE_APP_ID=1:1234567890:web:...
```

---

## 5. Implantar os Avisos Automáticos (Cloud Functions)

Para que os avisos sejam enviados automaticamente nas datas programadas sem o administrador precisar postar nada manualmente:

1. No terminal do seu computador, instale a CLI do Firebase:
   ```bash
   npm install -g firebase-tools
   ```
2. Faça login:
   ```bash
   firebase login
   ```
3. Inicialize as funções e publique:
   ```bash
   firebase deploy --only functions,firestore:rules
   ```

Pronto! O cron executará a cada hora e verificará a data de cada evento, enviando alertas programados com antecedência (7 dias, 3 dias, 1 dia e toque de alarme sonoro no dia do evento).
