import React from 'react';
import { Bell, VolumeX, CheckCircle, Calendar, MapPin } from 'lucide-react';
import { notificationService } from '../services/notificationService';

export const SoundAlertModal = ({ alert, onClose }) => {
  if (!alert) return null;

  const handleDismiss = () => {
    notificationService.stopAlarm();
    onClose();
  };

  return (
    <div className="alarm-overlay">
      <div className="alarm-card">
        <div className="alarm-icon-bell">
          <Bell size={42} />
        </div>

        <span className="badge-tag badge-red" style={{ marginBottom: 12 }}>
          ALERTA DA COMUNIDADE TOCANDO
        </span>

        <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#f8fafc', marginBottom: 10 }}>
          {alert.titulo}
        </h2>

        <p style={{ color: '#cbd5e1', fontSize: '0.95rem', lineHeight: 1.5, marginBottom: 20 }}>
          {alert.mensagem}
        </p>

        {alert.evento && (
          <div style={{ background: '#0f172a', padding: 12, borderRadius: 12, marginBottom: 20, textAlign: 'left', fontSize: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#93c5fd', marginBottom: 4 }}>
              <Calendar size={15} />
              <span><strong>Data:</strong> {alert.evento.data} às {alert.evento.horario}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#94a3b8' }}>
              <MapPin size={15} />
              <span>{alert.evento.local}</span>
            </div>
          </div>
        )}

        <button className="btn btn-danger" onClick={handleDismiss} style={{ fontSize: '1rem', padding: '14px' }}>
          <VolumeX size={20} />
          Parar Toque e Confirmar Ciente
        </button>
      </div>
    </div>
  );
};
