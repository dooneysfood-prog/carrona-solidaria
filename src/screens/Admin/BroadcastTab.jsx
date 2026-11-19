import React, { useState } from 'react';
import { adminService } from '../../services/adminService';
import { storageService } from '../../services/storageService';
import { Megaphone, Bell, Volume2, Send, AlertTriangle } from 'lucide-react';

export const BroadcastTab = ({ onUpdate }) => {
  const [alerts, setAlerts] = useState(() => storageService.getAlerts());
  const [events] = useState(() => storageService.getEvents());

  const [titulo, setTitulo] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [selectedEventId, setSelectedEventId] = useState('');
  const [tocarSom, setTocarSom] = useState(true);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleBroadcast = (e) => {
    e.preventDefault();
    if (!titulo || !mensagem) {
      alert('Preencha o título e o texto do comunicado.');
      return;
    }

    adminService.broadcastUrgentAlert({
      eventoId: selectedEventId || null,
      titulo,
      mensagem,
      tocarSom
    });

    setAlerts(storageService.getAlerts());
    setSentSuccess(true);
    setTitulo('');
    setMensagem('');
    setTimeout(() => setSentSuccess(false), 4000);

    if (onUpdate) onUpdate();
  };

  return (
    <div>
      <div className="card" style={{ border: '2px solid #ef4444' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <div style={{
            background: 'rgba(239, 68, 68, 0.2)',
            padding: 8,
            borderRadius: 10,
            color: '#ef4444'
          }}>
            <Megaphone size={22} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#f8fafc' }}>
              Disparador de Alerta Geral
            </h2>
            <p style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
              Faz o aplicativo tocar o alarme sonoro no celular de todos os participantes
            </p>
          </div>
        </div>

        {sentSuccess && (
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', border: '1px solid #10b981', color: '#6ee7b7', padding: '10px 14px', borderRadius: 10, fontSize: '0.85rem', marginBottom: 14 }}>
            ✅ Comunicado enviado com sucesso! O alarme foi acionado nos aparelhos.
          </div>
        )}

        <form onSubmit={handleBroadcast}>
          <div className="form-group">
            <label className="form-label">Vincular a um Evento Específico (opcional)</label>
            <select
              className="form-select"
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
            >
              <option value="">Aviso Geral (Todos os Grupos)</option>
              {events.map(ev => (
                <option key={ev.id} value={ev.id}>{ev.titulo} - {ev.data}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Título do Aviso</label>
            <input
              type="text"
              className="form-input"
              placeholder="Ex: Saída das Caronas em 30 Minutos!"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Mensagem para os Participantes</label>
            <textarea
              className="form-textarea"
              rows="3"
              placeholder="Ex: Motoristas voluntários, por favor passem nos pontos de encontro dos seus bairros agora..."
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <input
              type="checkbox"
              id="tocarSomCheck"
              checked={tocarSom}
              onChange={(e) => setTocarSom(e.target.checked)}
              style={{ width: 18, height: 18 }}
            />
            <label htmlFor="tocarSomCheck" style={{ fontSize: '0.85rem', color: '#cbd5e1', cursor: 'pointer' }}>
              <strong>Tocar alarme sonoro nos celulares</strong> (não apenas notificação silenciosa)
            </label>
          </div>

          <button type="submit" className="btn btn-danger">
            <Volume2 size={18} />
            Disparar Alerta Agora para Todos
          </button>
        </form>
      </div>

      <div style={{ marginTop: 20 }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#cbd5e1', marginBottom: 12 }}>
          Histórico de Avisos Enviados
        </h3>

        {alerts.length === 0 ? (
          <p style={{ color: '#64748b', fontSize: '0.85rem' }}>Nenhum comunicado enviado ainda.</p>
        ) : (
          alerts.map(alt => (
            <div key={alt.id} className="card" style={{ marginBottom: 10, padding: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontWeight: 700, fontSize: '0.92rem', color: '#f8fafc' }}>
                  {alt.titulo}
                </span>
                <span className="badge-tag badge-red">
                  {alt.tocarSom ? '🔔 Alarme Sonoro' : 'Mensagem'}
                </span>
              </div>
              <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.4 }}>
                {alt.mensagem}
              </p>
              <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: 8 }}>
                Enviado em: {new Date(alt.dataEnvio).toLocaleString('pt-BR')}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
