import React from 'react';
import { Car, Bell, LogOut, ShieldCheck, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { notificationService } from '../services/notificationService';

export const Header = ({ onTestSound }) => {
  const { user, logout } = useAuth();

  const handleTestNotification = () => {
    notificationService.playAlarm('urgent');
    if (onTestSound) {
      onTestSound({
        titulo: 'Teste do Toque de Alarme',
        mensagem: 'O alarme do seu celular está funcionando perfeitamente! Quando a liderança postar uma data, seu celular tocará assim.',
        tipo: 'urgente'
      });
    }
  };

  return (
    <header className="app-header">
      <div className="brand-title">
        <Car size={24} color="#3b82f6" />
        <span>CaronaGrupo</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {user && (
          <>
            <button
              onClick={handleTestNotification}
              title="Testar som do alarme"
              style={{
                background: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid rgba(239, 68, 68, 0.4)',
                color: '#f87171',
                borderRadius: '50%',
                width: 34,
                height: 34,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <Bell size={17} />
            </button>

            <span className={`user-badge-role ${user.tipoPerfil === 'admin' ? 'role-admin' : 'role-passageiro'}`}>
              {user.tipoPerfil === 'admin' ? 'Admin' : user.bairro}
            </span>

            <button
              onClick={logout}
              title="Sair da conta"
              style={{
                background: 'transparent',
                border: 'none',
                color: '#94a3b8',
                cursor: 'pointer',
                padding: 4
              }}
            >
              <LogOut size={18} />
            </button>
          </>
        )}
      </div>
    </header>
  );
};
