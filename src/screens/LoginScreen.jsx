import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Phone, Lock, LogIn, UserPlus, Car, Shield } from 'lucide-react';

export const LoginScreen = ({ onNavigateRegister }) => {
  const { login, loading } = useAuth();
  const [whatsapp, setWhatsapp] = useState('');
  const [senha, setSenha] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(whatsapp, senha);
    } catch (err) {
      setError(err.message || 'Erro ao realizar login.');
    }
  };

  // Preenchimento rápido para testar perfis
  const handleQuickFill = (zap, pwd) => {
    setWhatsapp(zap);
    setSenha(pwd);
  };

  return (
    <div className="screen-content" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div style={{
          width: 68,
          height: 68,
          borderRadius: 22,
          background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 16px auto',
          boxShadow: '0 8px 24px rgba(37, 99, 235, 0.4)'
        }}>
          <Car size={36} color="#fff" />
        </div>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f8fafc', marginBottom: 6 }}>
          Carona da Comunidade
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
          Organização direta entre motoristas voluntários e participantes por bairros
        </p>
      </div>

      <div className="card">
        {error && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.2)',
            border: '1px solid #ef4444',
            color: '#fca5a5',
            padding: '10px 14px',
            borderRadius: 10,
            fontSize: '0.85rem',
            marginBottom: 16
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Número do WhatsApp (com DDD)</label>
            <div style={{ position: 'relative' }}>
              <input
                type="tel"
                className="form-input"
                placeholder="(11) 98888-1111"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                required
                style={{ paddingLeft: 38 }}
              />
              <Phone size={18} color="#64748b" style={{ position: 'absolute', left: 12, top: 13 }} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Sua Senha Criada</label>
            <div style={{ position: 'relative' }}>
              <input
                type="password"
                className="form-input"
                placeholder="Digite sua senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
                style={{ paddingLeft: 38 }}
              />
              <Lock size={18} color="#64748b" style={{ position: 'absolute', left: 12, top: 13 }} />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading} style={{ marginTop: 8 }}>
            <LogIn size={18} />
            {loading ? 'Entrando...' : 'Entrar no Aplicativo'}
          </button>
        </form>

        <div style={{ marginTop: 20, textAlign: 'center' }}>
          <button
            type="button"
            className="btn btn-outline"
            onClick={onNavigateRegister}
          >
            <UserPlus size={18} />
            Não tem conta? Cadastrar-se
          </button>
        </div>
      </div>

      {/* Atalhos para testar rapidamente */}
      <div style={{ background: '#111827', padding: 14, borderRadius: 14, border: '1px dashed #374151' }}>
        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#9ca3af', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Shield size={14} color="#60a5fa" />
          Acesso Rápido para Demonstração:
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
          <button
            type="button"
            onClick={() => handleQuickFill('11999990001', 'admin')}
            style={{ background: '#1e293b', border: '1px solid #3b82f6', color: '#93c5fd', padding: '6px 8px', borderRadius: 8, fontSize: '0.75rem', cursor: 'pointer' }}
          >
            👑 Administrador
          </button>
          <button
            type="button"
            onClick={() => handleQuickFill('11988881111', '123')}
            style={{ background: '#1e293b', border: '1px solid #10b981', color: '#6ee7b7', padding: '6px 8px', borderRadius: 8, fontSize: '0.75rem', cursor: 'pointer' }}
          >
            🚗 Motorista Voluntário
          </button>
          <button
            type="button"
            onClick={() => handleQuickFill('11966663333', '123')}
            style={{ background: '#1e293b', border: '1px solid #6366f1', color: '#c7d2fe', padding: '6px 8px', borderRadius: 8, fontSize: '0.75rem', cursor: 'pointer' }}
          >
            🙋 Precisa de Carona
          </button>
          <button
            type="button"
            onClick={() => handleQuickFill('11955554444', '123')}
            style={{ background: '#1e293b', border: '1px solid #f59e0b', color: '#fde68a', padding: '6px 8px', borderRadius: 8, fontSize: '0.75rem', cursor: 'pointer' }}
          >
            ⏳ Usuário Pendente
          </button>
        </div>
      </div>
    </div>
  );
};
