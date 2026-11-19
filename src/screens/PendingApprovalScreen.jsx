import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Clock, ShieldAlert, RefreshCw, LogOut, Phone, MapPin } from 'lucide-react';

export const PendingApprovalScreen = () => {
  const { user, logout, refreshUser } = useAuth();
  const [checking, setChecking] = useState(false);

  const handleManualCheck = () => {
    setChecking(true);
    refreshUser();
    setTimeout(() => {
      setChecking(false);
    }, 600);
  };

  return (
    <div className="screen-content" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
      <div style={{
        width: 80,
        height: 80,
        borderRadius: '50%',
        background: 'rgba(245, 158, 11, 0.15)',
        border: '2px solid #f59e0b',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 20px auto',
        color: '#f59e0b',
        animation: 'pulseBg 2s infinite'
      }}>
        <Clock size={42} />
      </div>

      <span className="badge-tag badge-yellow" style={{ margin: '0 auto 12px auto' }}>
        AGUARDANDO APROVAÇÃO
      </span>

      <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#f8fafc', marginBottom: 8 }}>
        Cadastro em Análise
      </h1>

      <p style={{ color: '#94a3b8', fontSize: '0.92rem', lineHeight: 1.5, marginBottom: 24 }}>
        Olá <strong>{user?.nome}</strong>! Sua solicitação foi enviada para o administrador do grupo da comunidade. Assim que ele aprovar com a senha de gestão, todas as funções do app serão liberadas automaticamente.
      </p>

      <div className="card" style={{ textAlign: 'left', marginBottom: 20 }}>
        <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#cbd5e1', marginBottom: 12 }}>
          Dados Cadastrados:
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8, fontSize: '0.88rem', color: '#94a3b8' }}>
          <Phone size={16} color="#3b82f6" />
          <span>WhatsApp: <strong style={{ color: '#f8fafc' }}>{user?.whatsapp}</strong></span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.88rem', color: '#94a3b8' }}>
          <MapPin size={16} color="#10b981" />
          <span>Bairro de Origem: <strong style={{ color: '#f8fafc' }}>{user?.bairro}</strong></span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button className="btn btn-primary" onClick={handleManualCheck} disabled={checking}>
          <RefreshCw size={18} className={checking ? 'spin' : ''} />
          {checking ? 'Verificando...' : 'Verificar se já fui Aprovado'}
        </button>

        <button className="btn btn-outline" onClick={logout}>
          <LogOut size={18} />
          Sair da Conta
        </button>
      </div>
    </div>
  );
};
