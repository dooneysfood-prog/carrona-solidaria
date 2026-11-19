# 🚗 Carona da Comunidade - Aplicativo Android com Firebase

Aplicativo completo para organização de caronas voluntárias em grupos comunitários e igrejas, com foco em divisão por bairros, controle rígido de acesso pela liderança e disparador de alertas sonoros programados nos celulares dos participantes, **eliminando a dependência de grupos de WhatsApp**.

---

## 📱 Principais Funcionalidades

### 1. Cadastro com WhatsApp e Senha
* Os participantes cadastram seu **Nome Completo**, **WhatsApp com DDD**, criam uma **Senha** e escolhem o seu **Bairro/Região**.
* **Aprovação Obrigatória:** Todo novo cadastro nasce com o status `PENDENTE`. O participante só consegue acessar as caronas após o administrador aprovar seu acesso.

### 2. Painel Administrativo (Gestão com Senha)
* **Aprovação em 1 Clique:** O administrador vê a fila de participantes pendentes (Nome, WhatsApp, Bairro) e decide aprovar ou recusar.
* **Agendamento de Eventos:** O líder cadastra a data, horário, local e orientações do evento.
* **Avisos Programados sem Trabalho Manual:** Os eventos contam com cronograma de avisos automáticos (7 dias antes, 3 dias antes, 1 dia antes e no dia do evento).
* **Disparador de Alerta Sonoro Geral:** Permite disparar um comunicado urgente que **toca som de alarme e vibra** nos celulares dos participantes.

### 3. Área do Participante (Flexível)
O participante escolhe facilmente como quer participar em cada evento:
* **🚗 Sou Motorista Voluntário:**
  * Informa o veículo, horário de saída e quantidade de vagas disponíveis.
  * Define seu bairro de saída e quais bairros da rota aceita passar.
  * Visualiza os participantes do seu bairro que estão esperando carona.
  * Clica em **"Aceitar Buscar este Participante"** para incluí-lo no carro instantaneamente.
* **🙋 Preciso de Carona:**
  * Seleciona o bairro e define o ponto de encontro/referência.
  * Acompanha o status em tempo real: `Aguardando Motorista` ➜ `Carona Confirmada`.
  * Ao ser aceito, recebe na hora o nome do motorista, veículo, horário e dados do trajeto.

---

## ⚡ Usuários de Teste Já Pré-Configurados

Para testar imediatamente sem precisar cadastrar:

| Perfil | WhatsApp | Senha | Função |
|---|---|---|---|
| 👑 **Administrador** | `11999990001` | `admin` | Aprova membros, cria eventos e dispara alertas sonoros |
| 🚗 **Motorista Voluntário** | `11988881111` | `123` | Bairro Jardim América (4 vagas no Onix) |
| 🙋 **Passageiro 1 (Aprovado)** | `11977772222` | `123` | Bairro Jardim América (Carona confirmada) |
| 🙋 **Passageiro 2 (Aguardando)** | `11966663333` | `123` | Bairro Vila Nova (Esperando motorista) |
| ⏳ **Usuário Pendente** | `11955554444` | `123` | Aguardando aprovação do Administrador |

---

## 🛠️ Como Executar e Testar

### Requisitos:
* Node.js v18 ou superior instalado.

> ⚠️ **Atenção sobre o Disco E:**
> Se o seu drive `E:` for a partição reservada do sistema Windows (100MB), recomendamos copiar a pasta para o disco `C:` ou `G:` antes de rodar `npm install`, para garantir espaço suficiente para o `node_modules`.

### Passos para Rodar:

1. **Instalar Dependências:**
   ```bash
   npm install
   ```

2. **Iniciar em Modo de Desenvolvimento:**
   ```bash
   npm run dev
   ```
   O app estará acessível em `http://localhost:3000`.

3. **Testar no Celular Android:**
   * Certifique-se de que o computador e o celular estão no mesmo Wi-Fi.
   * Acesse pelo navegador do celular o IP da sua máquina (ex: `http://192.168.1.100:3000`).
   * No menu do Google Chrome no Android, toque em **"Adicionar à tela inicial"** ou **"Instalar aplicativo"**. Ele funcionará com ícone próprio como um aplicativo nativo!

---

## 📦 Como Gerar o Arquivo APK para Android

O projeto está 100% pronto para o **Capacitor**:

1. Gere a versão de produção:
   ```bash
   npm run build
   ```

2. Adicione a plataforma Android:
   ```bash
   npx cap add android
   ```

3. Abra no Android Studio:
   ```bash
   npx cap open android
   ```

4. No Android Studio, clique em **Build** > **Build Bundle(s) / APK(s)** > **Build APK(s)**.
   O arquivo `.apk` será gerado pronto para instalar em qualquer aparelho Android!

---

## 📂 Estrutura do Código-Fonte

```
carrona/
├── firebase/
│   ├── firestore.rules          # Regras de segurança no banco de dados
│   ├── firestore.indexes.json   # Índices otimizados para busca por bairro
│   └── functions/index.js       # Cloud Functions para avisos automáticos e toque sonoro
├── src/
│   ├── config/firebaseConfig.js # Configuração do Firebase
│   ├── context/AuthContext.jsx  # Gerenciamento de login e permissões
│   ├── services/
│   │   ├── authService.js       # Cadastro com WhatsApp, senha e verificação
│   │   ├── adminService.js      # Aprovação de usuários e avisos programados
│   │   ├── rideService.js       # Ofertas de vagas e pedidos por bairros
│   │   ├── notificationService.js # Sintetizador sonoro de alarme e push
│   │   └── storageService.js    # Persistência de dados
│   ├── screens/
│   │   ├── LoginScreen.jsx
│   │   ├── RegisterScreen.jsx
│   │   ├── PendingApprovalScreen.jsx
│   │   ├── Admin/               # Telas do Administrador
│   │   └── Participant/         # Modos Motorista e Passageiro
│   └── styles/app.css           # Design moderno adaptado para celular
└── capacitor.config.json        # Configuração para compilar APK Android
```
