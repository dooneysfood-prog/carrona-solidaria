import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { storageService } from '../../services/storageService';
import { DriverMode } from './DriverMode';
import { PassengerMode } from './PassengerMode';
import { EventScheduleList } from './EventScheduleList';
import { Car, UserCheck, Calendar, Bell, MapPin } from 'lucide-react';

export const ParticipantHome = () => {
  const { user } = useAuth();
  const events = storageService.getEvents();

  const [selectedEventId, setSelectedEventId] = useState(events[0]?.id || '');
  const [roleMode, setRoleMode] = useState(user?.papelPadrao || 'passageiro'); // 'motorista' | 'passageiro'
  const [viewTab, setViewTab] = useState('carona'); // 'carona' | 'avisos'
  const [, setTick] = useState(0);

  const selectedEvent = events.find(e => e.id === selectedEventId) || events[0];

  const handleRefresh = () => {
    setTick(t => t + 1);
  };

  return (
    <div className="screen-content">
      {/* Banner do Próximo Evento */}
      {selectedEvent && (
        <div className="event-banner">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
            <span className="badge-tag badge-blue">
              PRÓXIMO ENCONTRO DO GRUPO
            </span>
            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#93c5fd' }}>
              {selectedEvent.data}
            </span>
          </div>

          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#f8fafc', marginBottom: 4 }}>
            {selectedEvent.titulo}
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', color: '#cbd5e1', marginBottom: 12 }}>
            <MapPin size={15} color="#60a5fa" />
            <span>{selectedEvent.local} às <strong>{selectedEvent.horario}</strong></span>
          </div>

          {events.length > 1 && (
            <div style={{ marginTop: 8 }}>
              <label style={{ fontSize: '0.72rem', color: '#94a3b8', display: 'block', marginBottom: 4 }}>
                Mudar data/evento:
              </label>
              <select
                className="form-select"
                style={{ padding: '6px 10px', fontSize: '0.82rem', background: 'rgba(0,0,0,0.5)' }}
                value={selectedEventId}
                onChange={(e) => setSelectedEventId(e.target.value)}
              >
                {events.map(ev => (
                  <option key={ev.id} value={ev.id}>{ev.titulo} ({ev.data})</option>
                ))}
              </select>
            </div>
          )}
        </div>
      )}

      {/* Navegação entre Caronas e Avisos */}
      <div className="tabs-container">
        <button
          className={`tab-btn ${viewTab === 'carona' ? 'active' : ''}`}
          onClick={() => setViewTab('carona')}
        >
          <Car size={16} />
          <span>Organizar Carona</span>
        </button>

        <button
          className={`tab-btn ${viewTab === 'avisos' ? 'active' : ''}`}
          onClick={() => setViewTab('avisos')}
        >
          <Bell size={16} />
          <span>Datas e Avisos</span>
        </button>
      </div>

      {viewTab === 'carona' ? (
        <>
          {/* Alternador de Papel do Participante: Motorista x Passageiro */}
          <div style={{
            background: '#1e293b',
            border: '1px solid #334155',
            borderRadius: 14,
            padding: 4,
            display: 'flex',
            marginBottom: 18
          }}>
            <button
              type="button"
              onClick={() => setRoleMode('passageiro')}
              style={{
                flex: 1,
                padding: '10px 12px',
                borderRadius: 10,
                border: 'none',
                background: roleMode === 'passageiro' ? '#2563eb' : 'transparent',
                color: roleMode === 'passageiro' ? '#fff' : '#94a3b8',
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6
              }}
            >
              🙋 Preciso de Carona
            </button>

            <button
              type="button"
              onClick={() => setRoleMode('motorista')}
              style={{
                flex: 1,
                padding: '10px 12px',
                borderRadius: 10,
                border: 'none',
                background: roleMode === 'motorista' ? '#059669' : 'transparent',
                color: roleMode === 'motorista' ? '#fff' : '#94a3b8',
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6
              }}
            >
              🚗 Sou Motorista Voluntário
            </button>
          </div>

          {/* Modo Selecionado */}
          {roleMode === 'motorista' ? (
            <DriverMode selectedEvent={selectedEvent} onRefresh={handleRefresh} />
          ) : (
            <PassengerMode selectedEvent={selectedEvent} onRefresh={handleRefresh} />
          )}
        </>
      ) : (
        <EventScheduleList />
      )}
    </div>
  );
};
