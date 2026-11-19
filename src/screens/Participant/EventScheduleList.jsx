import React from 'react';
import { storageService } from '../../services/storageService';
import { Calendar, Clock, MapPin, Bell, AlertTriangle } from 'lucide-react';

export const EventScheduleList = () => {
  const events = storageService.getEvents();
  const alerts = storageService.getAlerts();

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#f8fafc', marginBottom: 4 }}>
          Datas e Avisos da Comunidade
        </h2>
        <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
          Tudo atualizado automaticamente pela liderança no seu celular
        </p>
      </div>

      {/* Avisos Importantes */}
      {alerts.length > 0 && (
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fca5a5', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
            <AlertTriangle size={16} color="#ef4444" />
            Comunicados Recentes Recebidos:
          </div>

          {alerts.map(alt => (
            <div key={alt.id} className="card" style={{ borderLeft: '4px solid #ef4444', marginBottom: 10, padding: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <strong style={{ color: '#f8fafc', fontSize: '0.92rem' }}>{alt.titulo}</strong>
                <span className="badge-tag badge-red">Alerta</span>
              </div>
              <p style={{ color: '#cbd5e1', fontSize: '0.82rem', lineHeight: 1.4 }}>
                {alt.mensagem}
              </p>
              <div style={{ color: '#64748b', fontSize: '0.7rem', marginTop: 6 }}>
                Recebido em {new Date(alt.dataEnvio).toLocaleString('pt-BR')}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Calendário de Eventos */}
      <div>
        <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#cbd5e1', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Calendar size={16} color="#3b82f6" />
          Próximos Encontros Programados:
        </div>

        {events.map(ev => (
          <div key={ev.id} className="card">
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#f8fafc', marginBottom: 6 }}>
              {ev.titulo}
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#94a3b8', marginBottom: 12 }}>
              {ev.descricao}
            </p>

            <div style={{ background: '#0f172a', borderRadius: 10, padding: 12, fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#60a5fa', marginBottom: 6 }}>
                <Calendar size={15} />
                <span><strong>Data:</strong> {ev.data}</span>
                <Clock size={15} style={{ marginLeft: 6 }} />
                <span><strong>Horário:</strong> {ev.horario}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#cbd5e1' }}>
                <MapPin size={15} color="#10b981" />
                <span>{ev.local}</span>
              </div>
            </div>

            {/* Avisos programados deste evento */}
            {ev.avisosProgramados && ev.avisosProgramados.length > 0 && (
              <div style={{ marginTop: 12, borderTop: '1px solid #334155', paddingTop: 8 }}>
                <span style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 700 }}>
                  Avisos sonoros programados no celular:
                </span>
                <ul style={{ listStyle: 'none', paddingLeft: 0, marginTop: 4 }}>
                  {ev.avisosProgramados.map(a => (
                    <li key={a.id} style={{ fontSize: '0.75rem', color: a.enviado ? '#6ee7b7' : '#94a3b8', marginBottom: 3, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span>{a.enviado ? '✓' : '⏱'}</span>
                      <span>{a.texto}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
