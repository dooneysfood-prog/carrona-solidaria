import React, { useState } from 'react';
import { adminService } from '../../services/adminService';
import { Check, X, ShieldCheck, User, Phone, MapPin, AlertCircle } from 'lucide-react';

export const UserApprovalTab = ({ onUpdate }) => {
  const [users, setUsers] = useState(() => adminService.getAllUsers());
  const [filter, setFilter] = useState('pendente'); // 'pendente' | 'aprovado' | 'todos'

  const pendingList = users.filter(u => u.status === 'pendente' && u.tipoPerfil !== 'admin');
  const approvedList = users.filter(u => u.status === 'aprovado' && u.tipoPerfil !== 'admin');

  const displayedList = filter === 'pendente'
    ? pendingList
    : filter === 'aprovado'
      ? approvedList
      : users.filter(u => u.tipoPerfil !== 'admin');

  const handleApprove = (userId) => {
    const updated = adminService.approveUser(userId);
    setUsers(updated);
    if (onUpdate) onUpdate();
  };

  const handleReject = (userId) => {
    const updated = adminService.rejectUser(userId);
    setUsers(updated);
    if (onUpdate) onUpdate();
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button
          onClick={() => setFilter('pendente')}
          className={`tab-btn ${filter === 'pendente' ? 'active' : ''}`}
          style={{ position: 'relative' }}
        >
          Pendentes
          {pendingList.length > 0 && (
            <span style={{
              background: '#ef4444',
              color: '#fff',
              fontSize: '0.7rem',
              padding: '1px 6px',
              borderRadius: 10,
              marginLeft: 4
            }}>
              {pendingList.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setFilter('aprovado')}
          className={`tab-btn ${filter === 'aprovado' ? 'active' : ''}`}
        >
          Aprovados ({approvedList.length})
        </button>

        <button
          onClick={() => setFilter('todos')}
          className={`tab-btn ${filter === 'todos' ? 'active' : ''}`}
        >
          Todos
        </button>
      </div>

      {displayedList.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '36px 16px', color: '#94a3b8' }}>
          <ShieldCheck size={40} color="#10b981" style={{ margin: '0 auto 12px auto' }} />
          <p style={{ fontWeight: 600 }}>Nenhum participante nesta categoria.</p>
          {filter === 'pendente' && (
            <span style={{ fontSize: '0.82rem' }}>Todos os novos inscritos já foram aprovados!</span>
          )}
        </div>
      ) : (
        displayedList.map(user => (
          <div key={user.id} className="card" style={{
            borderLeft: user.status === 'pendente' ? '4px solid #f59e0b' : '4px solid #10b981'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#f8fafc' }}>
                  {user.nome}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', color: '#94a3b8', marginTop: 2 }}>
                  <MapPin size={14} color="#60a5fa" />
                  <span>Bairro: <strong style={{ color: '#cbd5e1' }}>{user.bairro}</strong></span>
                </div>
              </div>

              <span className={`badge-tag ${
                user.status === 'pendente' ? 'badge-yellow' : user.status === 'aprovado' ? 'badge-green' : 'badge-red'
              }`}>
                {user.status.toUpperCase()}
              </span>
            </div>

            <div style={{
              background: '#0f172a',
              padding: '8px 12px',
              borderRadius: 8,
              fontSize: '0.82rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 12
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Phone size={14} color="#34d399" />
                <span>WhatsApp: <strong>{user.whatsapp}</strong></span>
              </div>
              <span style={{ color: '#94a3b8', fontSize: '0.75rem' }}>
                {user.papelPadrao === 'motorista' ? '🚗 Pretende dirigir' : '🙋 Precisa carona'}
              </span>
            </div>

            {user.status === 'pendente' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <button
                  className="btn btn-success"
                  onClick={() => handleApprove(user.id)}
                  style={{ padding: '9px 12px', fontSize: '0.85rem' }}
                >
                  <Check size={16} /> Aprovar
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => handleReject(user.id)}
                  style={{ padding: '9px 12px', fontSize: '0.85rem' }}
                >
                  <X size={16} /> Recusar
                </button>
              </div>
            )}

            {user.status === 'aprovado' && (
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  onClick={() => handleReject(user.id)}
                  style={{ background: 'none', border: 'none', color: '#f87171', fontSize: '0.78rem', cursor: 'pointer' }}
                >
                  Revogar Acesso
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};
