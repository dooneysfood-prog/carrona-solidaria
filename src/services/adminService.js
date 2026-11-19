// Serviço do Painel Administrativo
import { storageService } from './storageService';
import { notificationService } from './notificationService';
import { firebaseSyncService } from './firebaseSyncService';

export const adminService = {
  // Lista todos os usuários cadastrados
  getAllUsers() {
    return storageService.getUsers();
  },

  // Retorna participantes com status pendente para aprovação
  getPendingUsers() {
    return storageService.getUsers().filter(u => u.status === 'pendente');
  },

  // Aprova o participante
  approveUser(userId) {
    let approvedUser = null;
    const users = storageService.getUsers().map(user => {
      if (user.id === userId) {
        approvedUser = { ...user, status: 'aprovado', aprovadoEm: new Date().toISOString() };
        return approvedUser;
      }
      return user;
    });
    storageService.saveUsers(users);
    if (approvedUser) firebaseSyncService.syncUser(approvedUser);
    return users;
  },

  // Rejeita o participante
  rejectUser(userId) {
    let rejectedUser = null;
    const users = storageService.getUsers().map(user => {
      if (user.id === userId) {
        rejectedUser = { ...user, status: 'rejeitado', rejeitadoEm: new Date().toISOString() };
        return rejectedUser;
      }
      return user;
    });
    storageService.saveUsers(users);
    if (rejectedUser) firebaseSyncService.syncUser(rejectedUser);
    return users;
  },

  // Cria um novo evento do grupo da comunidade com avisos programados
  createEvent({ titulo, descricao, data, horario, local, avisosConfig = [] }) {
    if (!titulo || !data || !horario || !local) {
      throw new Error('Preencha título, data, horário e local do evento.');
    }

    const events = storageService.getEvents();

    // Avisos programados padrão caso não informados
    const defaultAvisos = avisosConfig.length > 0 ? avisosConfig : [
      { id: `av_${Date.now()}_1`, diasAntes: 7, texto: `Aviso 7 dias: Novo evento programado para ${data} às ${horario}!`, enviado: true },
      { id: `av_${Date.now()}_2`, diasAntes: 3, texto: `Faltam 3 dias para ${titulo}! Motoristas voluntários, organizem as vagas.`, enviado: false },
      { id: `av_${Date.now()}_3`, diasAntes: 1, texto: `Amanhã temos ${titulo}! Confira sua carona e ponto de encontro.`, enviado: false },
      { id: `av_${Date.now()}_4`, diasAntes: 0, texto: `É HOJE! ${titulo} às ${horario}. Toque de saída ativado!`, enviado: false }
    ];

    const newEvent = {
      id: `evt_${Date.now()}`,
      titulo,
      descricao: descricao || 'Encontro da nossa comunidade.',
      data,
      horario,
      local,
      status: 'agendado',
      avisosProgramados: defaultAvisos,
      criadoEm: new Date().toISOString()
    };

    events.unshift(newEvent);
    storageService.saveEvents(events);
    firebaseSyncService.syncEvent(newEvent);

    // Cria também um alerta geral imediato informando o novo evento
    this.broadcastUrgentAlert({
      eventoId: newEvent.id,
      titulo: `Novo Evento: ${titulo}`,
      mensagem: `Data marcada: ${data} às ${horario} no ${local}. Abram o app e organizem suas caronas por bairro!`,
      tocarSom: true
    });

    return newEvent;
  },

  // Exclui evento
  deleteEvent(eventId) {
    const events = storageService.getEvents().filter(e => e.id !== eventId);
    storageService.saveEvents(events);
    return events;
  },

  // Dispara alerta geral urgente sonoro para todos os celulares dos membros
  broadcastUrgentAlert({ eventoId = null, titulo, mensagem, tocarSom = true }) {
    const alerts = storageService.getAlerts();
    const newAlert = {
      id: `alt_${Date.now()}`,
      eventoId,
      titulo,
      mensagem,
      tipo: 'urgente',
      tocarSom: !!tocarSom,
      dataEnvio: new Date().toISOString()
    };

    alerts.unshift(newAlert);
    storageService.saveAlerts(alerts);
    firebaseSyncService.syncAlert(newAlert);

    // Toca som no dispositivo e gera notificação se ativado
    if (tocarSom) {
      notificationService.playAlarm('urgent');
      notificationService.showSystemNotification(titulo, mensagem);
    }

    return newAlert;
  },

  // Disparar aviso sonoro de um aviso programado específico
  triggerScheduledNotice(eventId, noticeId) {
    const events = storageService.getEvents();
    let triggeredNotice = null;

    const updatedEvents = events.map(evt => {
      if (evt.id === eventId) {
        const avisos = evt.avisosProgramados.map(av => {
          if (av.id === noticeId) {
            triggeredNotice = av;
            return { ...av, enviado: true, disparadoEm: new Date().toISOString() };
          }
          return av;
        });
        return { ...evt, avisosProgramados: avisos };
      }
      return evt;
    });

    storageService.saveEvents(updatedEvents);

    if (triggeredNotice) {
      this.broadcastUrgentAlert({
        eventoId,
        titulo: 'Alerta Programado do Evento',
        mensagem: triggeredNotice.texto,
        tocarSom: true
      });
    }

    return updatedEvents;
  }
};
