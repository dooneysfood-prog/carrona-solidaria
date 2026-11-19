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

      // Diferença em dias
      const diffTime = dataEvento.getTime() - hoje.getTime();
      const diffDias = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      let alterado = false;
      const avisosAtualizados = (evento.avisosProgramados || []).map((aviso) => {
        // Se bate com os dias antes e ainda não foi enviado
        if (aviso.diasAntes === diffDias && !aviso.enviado) {
          alterado = true;
          // Dispara notificação push sonoro
          enviarPushGeral(
            `Alerta de Carona: ${evento.titulo}`,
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
 * 2. Gatilho Instantâneo: Quando o Administrador posta um comunicado urgente,
 * envia imediatamente para todos os celulares tocarem.
 */
exports.aoCriarAvisoUrgente = functions.firestore
  .document('avisos_comunicados/{avisoId}')
  .onCreate(async (snap, context) => {
    const aviso = snap.data();
    await enviarPushGeral(aviso.titulo, aviso.mensagem, {
      avisoId: context.params.avisoId,
      tocarSom: aviso.tocarSom ? 'true' : 'false'
    });
  });

/**
 * Função auxiliar que busca tokens dos participantes aprovados e envia push com alta prioridade
 */
async function enviarPushGeral(titulo, corpo, dados = {}) {
  const usuariosSnap = await db.collection('usuarios')
    .where('status', '==', 'aprovado')
    .get();

  const tokens = [];
  usuariosSnap.forEach((u) => {
    const fcmToken = u.data().fcmToken;
    if (fcmToken) tokens.push(fcmToken);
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
      click_action: 'FLUTTER_NOTIFICATION_CLICK'
    },
    android: {
      priority: 'high',
      notification: {
        sound: 'alarm_sound',
        channelId: 'comunidade_alarmes_urgentes',
        defaultSound: true,
        defaultVibrateTimings: true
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
