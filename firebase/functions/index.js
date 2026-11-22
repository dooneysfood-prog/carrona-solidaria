// Firebase Cloud Functions - Disparo Automático de Avisos e Alertas Sonoros
const functions = require('firebase-functions');
const admin = require('firebase-admin');

admin.initializeApp();
const db = admin.firestore();
const messaging = admin.messaging();

/**
 * 1. Cron Job: Executa a cada 1 hora para verificar os avisos programados dos eventos
 * Sem o administrador precisar ficar postando manualmente.
 */
exports.verificarAvisosProgramados = functions.pubsub
  .schedule('every 1 hours')
  .timeZone('America/Sao_Paulo')
  .onRun(async (context) => {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const eventosSnap = await db.collection('eventos')
      .where('status', '==', 'agendado')
      .get();

    for (const doc of eventosSnap.docs) {
      const evento = doc.data();
      const dataEvento = new Date(evento.data);
      dataEvento.setHours(0, 0, 0, 0);

      const diffTime = dataEvento.getTime() - hoje.getTime();
      const diffDias = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      let alterado = false;
      const avisosAtualizados = (evento.avisosProgramados || []).map((aviso) => {
        if (aviso.diasAntes === diffDias && !aviso.enviado) {
          alterado = true;
          enviarPushGeral(
            `🚗 Alerta de Carona: ${evento.titulo}`,
            aviso.texto,
            { eventoId: doc.id, tipo: 'aviso_programado' }
          );
          return { ...aviso, enviado: true, enviadoEm: admin.firestore.FieldValue.serverTimestamp() };
        }
        return aviso;
      });

      if (alterado) {
        await doc.ref.update({ avisosProgramados: avisosAtualizados });
      }
    }
  });

/**
 * 2. Gatilhos Instantâneos para avisos e comunicados criados pelo Admin
 * Suporta tanto a coleção 'avisos_comunidade' quanto 'avisos_comunicados'
 */
exports.aoCriarAvisoComunidade = functions.firestore
  .document('avisos_comunidade/{avisoId}')
  .onCreate(async (snap, context) => {
    const aviso = snap.data();
    const titulo = aviso.titulo || '🔔 Comunicado da Comunidade';
    const corpo = aviso.mensagem || (aviso.data ? `Encontro em ${aviso.data} às ${aviso.horario || '19:30'}` : 'Novo comunicado de carona!');
    await enviarPushGeral(titulo, corpo, {
      avisoId: context.params.avisoId,
      tipo: 'aviso_comunidade',
      tocarSom: 'true'
    });
  });

exports.aoCriarAvisoUrgente = functions.firestore
  .document('avisos_comunicados/{avisoId}')
  .onCreate(async (snap, context) => {
    const aviso = snap.data();
    await enviarPushGeral(aviso.titulo || '🚨 Alerta Urgente', aviso.mensagem || 'Aviso importante da comunidade.', {
      avisoId: context.params.avisoId,
      tipo: 'aviso_urgente',
      tocarSom: aviso.tocarSom ? 'true' : 'false'
    });
  });

/**
 * 3. Notificação direta de solicitação de carona para o Motorista
 */
exports.aoCriarSolicitacaoCarona = functions.firestore
  .document('solicitacoes/{solicitacaoId}')
  .onCreate(async (snap, context) => {
    const s = snap.data();
    if (!s.motoristaId) return;

    const motDoc = await db.collection('usuarios').doc(s.motoristaId).get();
    if (!motDoc.exists) return;

    const fcmToken = motDoc.data().fcmToken;
    if (!fcmToken) return;

    const qtdTexto = s.passageiroQtd > 1 ? ` (+${s.passageiroQtd - 1} pessoa(s))` : '';
    await enviarPushIndividual(
      fcmToken,
      `🙋 Pedido de Carona: ${s.passageiroNome}${qtdTexto}`,
      `Ponto: ${s.pontoEmbarque || 'Ponto de costume'}. Toque para responder!`,
      { solicitacaoId: context.params.solicitacaoId, tipo: 'pedido_carona' }
    );
  });

/**
 * 4. Notificação de confirmação/embarque para o Passageiro
 */
exports.aoAtualizarSolicitacaoCarona = functions.firestore
  .document('solicitacoes/{solicitacaoId}')
  .onUpdate(async (change, context) => {
    const antes = change.before.data();
    const depois = change.after.data();

    if (antes.status !== 'aceita' && depois.status === 'aceita' && depois.passageiroId) {
      const passDoc = await db.collection('usuarios').doc(depois.passageiroId).get();
      if (!passDoc.exists) return;
      const fcmToken = passDoc.data().fcmToken;
      if (!fcmToken) return;

      await enviarPushIndividual(
        fcmToken,
        `✅ Carona Confirmada com ${depois.motoristaNome}!`,
        `O motorista aceitou sua solicitação. Prepare-se para o embarque!`,
        { solicitacaoId: context.params.solicitacaoId, tipo: 'carona_aceita' }
      );
    }
  });

/**
 * Função auxiliar que busca tokens de todos os usuários cadastrados e envia push com canal e som de alta prioridade
 */
async function enviarPushGeral(titulo, corpo, dados = {}) {
  const usuariosSnap = await db.collection('usuarios').get();

  const tokens = [];
  usuariosSnap.forEach((u) => {
    const fcmToken = u.data().fcmToken;
    if (fcmToken && !tokens.includes(fcmToken)) {
      tokens.push(fcmToken);
    }
  });

  if (tokens.length === 0) {
    console.log('Nenhum token FCM registrado.');
    return;
  }

  const payload = {
    notification: {
      title: titulo,
      body: corpo
    },
    data: {
      ...dados,
      title: titulo,
      body: corpo
    },
    android: {
      priority: 'high',
      notification: {
        sound: 'alarm_sound',
        channelId: 'comunidade_alarmes_urgentes',
        defaultSound: false,
        notificationPriority: 'PRIORITY_MAX',
        visibility: 'PUBLIC'
      }
    },
    tokens: tokens
  };

  try {
    const response = await messaging.sendEachForMulticast(payload);
    console.log(`Disparados com sucesso: ${response.successCount} de ${tokens.length}`);
  } catch (error) {
    console.error('Erro ao enviar push multicast:', error);
  }
}

/**
 * Envia notificação direta para um único usuário
 */
async function enviarPushIndividual(token, titulo, corpo, dados = {}) {
  const payload = {
    notification: {
      title: titulo,
      body: corpo
    },
    data: {
      ...dados,
      title: titulo,
      body: corpo
    },
    android: {
      priority: 'high',
      notification: {
        sound: 'alarm_sound',
        channelId: 'comunidade_alarmes_urgentes',
        defaultSound: false,
        notificationPriority: 'PRIORITY_MAX',
        visibility: 'PUBLIC'
      }
    },
    token: token
  };

  try {
    await messaging.send(payload);
    console.log(`Push individual enviado para token: ${token.substring(0, 10)}...`);
  } catch (error) {
    console.error('Erro ao enviar push individual:', error);
  }
}
