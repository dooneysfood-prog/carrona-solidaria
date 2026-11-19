import React, { useState } from 'react';
import { adminService } from '../../services/adminService';
import { storageService } from '../../services/storageService';
import { Calendar, Clock, MapPin, Plus, Trash2, BellRing, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';

export const EventManagerTab = ({ onUpdate }) => {
  const [events, setEvents] = useState(() => storageService.getEvents());
  const [showForm, setShowForm] = useState(false);

  // Formulário de novo evento
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [data, setData] = useState('');
  const [horario, setHorario] = useState('19:30');
  const [local, setLocal] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleCreate = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      adminService.createEvent({ titulo, descricao, data, horario, local });
      setEvents(storageService.getEvents());
      setSuccess('Evento criado e aviso de notificação disparado!');
      setTitulo('');
      setDescricao('');
      setData('');
      setLocal('');
      setShowForm(false);
      if (onUpdate) onUpdate();
    } catch (err) {
      setError(err.message || 'Erro ao criar evento.');
    }
  };

  const handleDelete = (id) => {
    if (confirm('Deseja realmente remover este evento?')) {
      const updated = adminService.deleteEvent(id);
      setEvents(updated);
      if (onUpdate) onUpdate();
    }
  };

  const handleTriggerNotice = (eventId, noticeId) => {
    adminService.triggerScheduledNotice(eventId, noticeId);
    setEvents(storageService.getEvents());
    alert('Alerta sonoro disparado para todos os participantes!');
    if (onUpdate) onUpdate();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#f8fafc' }}>
            Eventos Programados
          </h2>
          <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
            Datas oficiais da comunidade para organização de carona
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
          style={{ width: 'auto', padding: '8px 14px', fontSize: '0.85rem' }}
        >
          <Plus size={16} /> Novo Evento
        </button>
      </div>

      {success && (
        <div style={{ background: 'rgba(16, 185, 129, 0.2)', border: '1px solid #10b981', color: '#6ee7b7', padding: '10px 14px', borderRadius: 10, fontSize: '0.85rem', marginBottom: 14 }}>
          {success}
        </div>
      )}

      {showForm && (
        <div className="card" style={{ border: '1px solid #3b82f6', marginBottom: 20 }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14, color: '#93c5fd' }}>
            Agendar Novo Evento da Comunidade
          </h3>

          {error && (
            <div style={{ background: 'rgba(239, 68, 68, 0.2)', border: '1px solid #ef4444', color: '#fca5a5', padding: '8px 12px', borderRadius: 8, fontSize: '0.82rem', marginBottom: 12 }}>
              {error}
            </div>
          )}

          <form onSubmit={handleCreate}>
            <div className="form-group">
              <label className="form-label">Título do Evento / Grupo</label>
              <input
                type="text"
                className="form-input"
                placeholder="Ex: Encontro de Casais / Culto Geral"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div className="form-group">
                <label className="form-label">Data</label>
                <input
                  type="date"
                  className="form-input"
                  value={data}
                  onChange={(e) => setData(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Horário de Início</label>
                <input
                  type="time"
                  className="form-input"
                  value={horario}
                  onChange={(e) => setHorario(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Local de Destino</label>
              <input
                type="text"
                className="form-input"
                placeholder="Ex: Sede Central - Rua das Palmeiras, 100"
                value={local}
                onChange={(e) => setLocal(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Descrição ou Orientações (opcional)</label>
              <textarea
                className="form-textarea"
                rows="2"
                placeholder="Instruções para os motoristas e passageiros..."
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
              />
            </div>

            <div style={{ background: '#0f172a', padding: 10, borderRadius: 10, fontSize: '0.78rem', color: '#93c5fd', marginBottom: 14 }}>
              🔔 <strong>Avisos Automáticos Inclusos:</strong> Os celulares dos participantes receberão alertas em 7 dias, 3 dias, 1 dia antes e toque sonoro de saída no dia do evento.
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button type="submit" className="btn btn-primary">
                Salvar e Programar Avisos
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Lista de eventos */}
      {events.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 30, color: '#94a3b8' }}>
          <Calendar size={40} style={{ margin: '0 auto 10px auto', opacity: 0.5 }} />
          <p>Nenhum evento agendado no momento.</p>
        </div>
      ) : (
        events.map(event => (
          <div key={event.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#f8fafc' }}>
                  {event.titulo}
                </h3>
                <p style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: 2 }}>
                  {event.descricao}
                </p>
              </div>

              <button
                onClick={() => handleDelete(event.id)}
                title="Excluir evento"
                style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: 4 }}
              >
                <Trash2 size={16} />
              </button>
            </div>

            <div style={{
              background: '#0f172a',
              borderRadius: 10,
              padding: '10px 14px',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              marginBottom: 12,
              fontSize: '0.85rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#60a5fa' }}>
                <Calendar size={15} />
                <span><strong>Data:</strong> {event.data}</span>
                <Clock size={15} style={{ marginLeft: 8 }} />
                <span><strong>Horário:</strong> {event.horario}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#cbd5e1' }}>
                <MapPin size={15} color="#10b981" />
                <span>{event.local}</span>
              </div>
            </div>

            {/* Avisos programados deste evento */}
            <div style={{ borderTop: '1px solid #334155', paddingTop: 10 }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#94a3b8', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <BellRing size={14} color="#f59e0b" />
                Avisos Programados para os Celulares:
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {event.avisosProgramados?.map(aviso => (
                  <div key={aviso.id} style={{
                    background: '#111827',
                    border: '1px solid #1f2937',
                    padding: '8px 10px',
                    borderRadius: 8,
                    fontSize: '0.78rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <div style={{ flex: 1, marginRight: 8, color: '#e2e8f0' }}>
                      <span className={`badge-tag ${aviso.enviado ? 'badge-green' : 'badge-yellow'}`} style={{ marginRight: 6 }}>
                        {aviso.diasAntes === 0 ? 'No Dia' : `${aviso.diasAntes} dias antes`}
                      </span>
                      {aviso.texto}
                    </div>

                    <button
                      onClick={() => handleTriggerNotice(event.id, aviso.id)}
                      className="btn btn-warning"
                      style={{ width: 'auto', padding: '4px 8px', fontSize: '0.72rem' }}
                      title="Forçar toque do alarme agora"
                    >
                      <BellRing size={12} /> Tocar Agora
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};
