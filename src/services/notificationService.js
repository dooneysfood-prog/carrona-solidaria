// Serviço de Alertas Sonoros e Notificações Push
class NotificationService {
  constructor() {
    this.audioContext = null;
    this.oscillator = null;
    this.isPlaying = false;
  }

  // Inicializa contexto de áudio
  getAudioContext() {
    if (!this.audioContext) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.audioContext = new AudioCtx();
      }
    }
    if (this.audioContext && this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
    return this.audioContext;
  }

  // Toca som de alarme/alerta contínuo no celular até o usuário confirmar
  playAlarm(type = 'urgent') {
    if (this.isPlaying) return;

    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      this.isPlaying = true;

      // Dispara vibração no celular se suportado
      if ('vibrate' in navigator) {
        navigator.vibrate([400, 200, 400, 200, 800]);
      }

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      // Tom de alerta sonoro harmônico e marcante
      osc.type = type === 'urgent' ? 'sawtooth' : 'sine';
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.setValueAtTime(880.00, now + 0.2); // A5
      osc.frequency.setValueAtTime(1174.66, now + 0.4); // D6

      gainNode.gain.setValueAtTime(0.3, now);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.8);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.8);

      this.oscillator = osc;

      // Loop de repetição a cada 1.2 segundos se for alarme urgente
      this.alarmInterval = setInterval(() => {
        if (!this.isPlaying) {
          clearInterval(this.alarmInterval);
          return;
        }
        try {
          const repeatOsc = ctx.createOscillator();
          const repeatGain = ctx.createGain();
          const t = ctx.currentTime;
          repeatOsc.type = 'sawtooth';
          repeatOsc.frequency.setValueAtTime(659.25, t); // E5
          repeatOsc.frequency.setValueAtTime(987.77, t + 0.15); // B5
          repeatGain.gain.setValueAtTime(0.25, t);
          repeatGain.gain.exponentialRampToValueAtTime(0.01, t + 0.5);
          repeatOsc.connect(repeatGain);
          repeatGain.connect(ctx.destination);
          repeatOsc.start(t);
          repeatOsc.stop(t + 0.5);
        } catch (e) {
          console.error(e);
        }
      }, 1200);

    } catch (err) {
      console.warn('Erro ao disparar áudio do alarme:', err);
    }
  }

  // Para o alarme sonoro
  stopAlarm() {
    this.isPlaying = false;
    if (this.alarmInterval) {
      clearInterval(this.alarmInterval);
      this.alarmInterval = null;
    }
    if ('vibrate' in navigator) {
      navigator.vibrate(0);
    }
  }

  // Solicita permissão para Notificações do Sistema Android
  async requestPermission() {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    }
    return false;
  }

  // Dispara notificação nativa no aparelho
  showSystemNotification(title, body) {
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(title, {
          body,
          icon: '/manifest.json',
          vibrate: [300, 100, 300]
        });
      } catch (e) {
        console.warn('Notificação nativa falhou:', e);
      }
    }
  }
}

export const notificationService = new NotificationService();
