import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserApprovalTab } from './UserApprovalTab';
import { EventManagerTab } from './EventManagerTab';
import { BroadcastTab } from './BroadcastTab';
import { adminService } from '../../services/adminService';
import { storageService } from '../../services/storageService';
import { Users, Calendar, Megaphone, Shield } from 'lucide-react';

export const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('approval'); // 'approval' | 'events' | 'broadcast'
  const [, setTick] = useState(0);

  const pendingCount = adminService.getPendingUsers().length;
  const eventsCount = storageService.getEvents().length;
  const offersCount = storageService.getOffers().length;

  const handleRefresh = () => {
    setTick(t => t + 1);
  };

  return (
    <div className="screen-content">
      {/* Top Banner do Administrador */}
      <div style={{
        background: 'linear-gradient(135deg, #78350f 0%, #1e293b 100%)',
        border: '1px solid #f59e0b',
        borderRadius: 18,
        padding: '16px 18px',
        marginBottom: 16
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <Shield size={24} color="#f59e0b" />
          <div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#f8fafc' }}>
              Painel de Gestão da Comunidade
            </h1>
            <span style={{ fontSize: '0.8rem', color: '#fde68a' }}>
              Administrador: {user?.nome}
            </span>
          </div>
        </div>

        {/* Mini contadores */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginTop: 12 }}>
          <div style={{ background: 'rgba(0,0,0,0.4)', padding: '8px 10px', borderRadius: 10, textAlign: 'center' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: pendingCount > 0 ? '#ef4444' : '#10b981' }}>
              {pendingCount}
            </div>
            <div style={{ fontSize: '0.7rem', color: '#cbd5e1' }}>Pendentes</div>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.4)', padding: '8px 10px', borderRadius: 10, textAlign: 'center' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#60a5fa' }}>
              {eventsCount}
            </div>
            <div style={{ fontSize: '0.7rem', color: '#cbd5e1' }}>Eventos</div>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.4)', padding: '8px 10px', borderRadius: 10, textAlign: 'center' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#34d399' }}>
              {offersCount}
            </div>
            <div style={{ fontSize: '0.7rem', color: '#cbd5e1' }}>Caronas</div>
          </div>
        </div>
      </div>

      {/* Navegação entre as funções administrativas */}
      <div className="tabs-container">
        <button
          className={`tab-btn ${activeTab === 'approval' ? 'active' : ''}`}
          onClick={() => setActiveTab('approval')}
        >
          <Users size={16} />
          <span>Aprovar ({pendingCount})</span>
        </button>

        <button
          className={`tab-btn ${activeTab === 'events' ? 'active' : ''}`}
          onClick={() => setActiveTab('events')}
        >
          <Calendar size={16} />
          <span>Eventos</span>
        </button>

        <button
          className={`tab-btn ${activeTab === 'broadcast' ? 'active' : ''}`}
          onClick={() => setActiveTab('broadcast')}
        >
          <Megaphone size={16} />
          <span>Avisos</span>
        </button>
      </div>

      {/* Conteúdo da aba selecionada */}
      {activeTab === 'approval' && <UserApprovalTab onUpdate={handleRefresh} />}
      {activeTab === 'events' && <EventManagerTab onUpdate={handleRefresh} />}
      {activeTab === 'broadcast' && <BroadcastTab onUpdate={handleRefresh} />}
    </div>
  );
};
