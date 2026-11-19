// Dados iniciais e armazenamento persistente (LocalStorage + Firebase Sync)

export const INITIAL_BAIRROS = [
  "Centro",
  "Jardim América",
  "Vila Nova",
  "Parque das Flores",
  "Bela Vista",
  "São Cristóvão",
  "Planalto",
  "Santa Rita",
  "Industrial"
];

export const INITIAL_USERS = [
  {
    id: "usr_admin_01",
    nome: "Administrador Geral",
    whatsapp: "11999990001",
    senha: "admin",
    bairro: "Centro",
    tipoPerfil: "admin",
    status: "aprovado",
    papelPadrao: "motorista",
    criadoEm: "2026-11-01T10:00:00Z"
  },
  {
    id: "usr_motorista_01",
    nome: "Carlos Eduardo (Motorista Voluntário)",
    whatsapp: "11988881111",
    senha: "123",
    bairro: "Jardim América",
    tipoPerfil: "participante",
    status: "aprovado",
    papelPadrao: "motorista",
    veiculo: "Chevrolet Onix Prata - Placa ABC1D23",
    vagas: 4,
    criadoEm: "2026-11-05T14:30:00Z"
  },
  {
    id: "usr_passageiro_01",
    nome: "Mariana Souza",
    whatsapp: "11977772222",
    senha: "123",
    bairro: "Jardim América",
    tipoPerfil: "participante",
    status: "aprovado",
    papelPadrao: "passageiro",
    criadoEm: "2026-11-08T09:15:00Z"
  },
  {
    id: "usr_passageiro_02",
    nome: "Lucas Pereira",
    whatsapp: "11966663333",
    senha: "123",
    bairro: "Vila Nova",
    tipoPerfil: "participante",
    status: "aprovado",
    papelPadrao: "passageiro",
    criadoEm: "2026-11-10T16:20:00Z"
  },
  {
    id: "usr_pendente_01",
    nome: "Fernanda Lima (Aguardando Aprovação)",
    whatsapp: "11955554444",
    senha: "123",
    bairro: "Parque das Flores",
    tipoPerfil: "participante",
    status: "pendente",
    papelPadrao: "passageiro",
    criadoEm: "2026-11-19T18:00:00Z"
  }
];

export const INITIAL_EVENTS = [
  {
    id: "evt_01",
    titulo: "Encontro Geral da Comunidade",
    descricao: "Reunião mensal com todos os grupos e famílias da comunidade.",
    data: "2026-11-23",
    horario: "19:30",
    local: "Sede Comunitária - Rua Central, 450",
    status: "agendado",
    avisosProgramados: [
      { id: "av_1", diasAntes: 5, texto: "5 dias para o Encontro! Organize sua carona no app.", enviado: true },
      { id: "av_2", diasAntes: 2, texto: "Faltam 2 dias! Motoristas voluntários, confirmem as vagas.", enviado: true },
      { id: "av_3", diasAntes: 0, texto: "É HOJE às 19:30! O alerta sonoro tocará às 18:00.", enviado: false }
    ],
    criadoEm: "2026-11-10T08:00:00Z"
  },
  {
    id: "evt_02",
    titulo: "Ação Social e Distribuição",
    descricao: "Ajuda aos projetos sociais e arrecadação comunitária.",
    data: "2026-11-28",
    horario: "08:30",
    local: "Ginásio Comunitário - Bairro Planalto",
    status: "agendado",
    avisosProgramados: [
      { id: "av_4", diasAntes: 3, texto: "Ação Social neste sábado! Cadastre sua carona.", enviado: false }
    ],
    criadoEm: "2026-11-12T11:00:00Z"
  }
];

export const INITIAL_OFFERS = [
  {
    id: "ofr_01",
    eventoId: "evt_01",
    motoristaId: "usr_motorista_01",
    motoristaNome: "Carlos Eduardo",
    motoristaWhatsapp: "11988881111",
    veiculo: "Chevrolet Onix Prata - ABC1D23",
    bairroSaida: "Jardim América",
    bairrosAtendidos: ["Jardim América", "Centro"],
    vagasTotal: 4,
    vagasDisponiveis: 3,
    horarioSaida: "18:50",
    passageirosConfirmados: [
      {
        participanteId: "usr_passageiro_01",
        nome: "Mariana Souza",
        whatsapp: "11977772222",
        bairro: "Jardim América",
        pontoEncontro: "Em frente à Padaria Pão Doce"
      }
    ],
    status: "aberta"
  }
];

export const INITIAL_REQUESTS = [
  {
    id: "req_01",
    eventoId: "evt_01",
    participanteId: "usr_passageiro_02",
    participanteNome: "Lucas Pereira",
    participanteWhatsapp: "11966663333",
    bairro: "Vila Nova",
    pontoEncontro: "Praça da Igreja Matriz",
    observacoes: "Estou sozinho, pronto às 18:40",
    status: "esperando", // 'esperando' | 'atendido' | 'cancelado'
    motoristaNome: null,
    caronaOfertaId: null
  }
];

export const INITIAL_ALERTS = [
  {
    id: "alt_01",
    eventoId: "evt_01",
    titulo: "Atenção: Caronas para Segunda-feira",
    mensagem: "O evento começará pontualmente às 19:30. Todos os motoristas voluntários devem confirmar seus passageiros até domingo à noite!",
    tipo: "urgente",
    tocarSom: true,
    dataEnvio: "2026-11-19T18:00:00Z"
  }
];
