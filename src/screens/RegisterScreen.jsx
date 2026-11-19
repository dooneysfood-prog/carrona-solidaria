import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { storageService } from '../services/storageService';
import { User, Phone, Lock, MapPin, Car, ArrowLeft, CheckCircle2 } from 'lucide-react';

export const RegisterScreen = ({ onNavigateLogin }) => {
  const { register, loading } = useAuth();
  const bairros = storageService.getBairros();

  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [senha, setSenha] = useState('');
  const [bairro, setBairro] = useState(bairros[0] || 'Centro');
  const [papelDesejado, setPapelDesejado] = useState('passageiro');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register({ nome, whatsapp, senha, bairro, papelDesejado });
    } catch (err) {
      setError(err.message || 'Erro ao realizar cadastro.');
    }
  };

  return (
    <div className="screen-content">
      <button
        onClick={onNavigateLogin}
        style={{
          background: 'none',
          border: 'none',
          color: '#94a3b8',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          cursor: 'pointer',
          marginBottom: 16,
          fontSize: '0.9rem',
          fontWeight: 600
        }}
      >
        <ArrowLeft size={18} /> Voltar para o Login
      </button>

      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#f8fafc', marginBottom: 4 }}>
          Cadastro do Participante
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '0.88rem' }}>
          Crie seu login com WhatsApp e senha. O administrador aprovará seu acesso.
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
            <label className="form-label">Nome Completo</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                className="form-input"
                placeholder="Ex: João da Silva"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
                style={{ paddingLeft: 38 }}
              />
              <User size={18} color="#64748b" style={{ position: 'absolute', left: 12, top: 13 }} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Número do WhatsApp (com DDD)</label>
            <div style={{ position: 'relative' }}>
              <input
                type="tel"
                className="form-input"
                placeholder="(11) 98765-4321"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                required
                style={{ paddingLeft: 38 }}
              />
              <Phone size={18} color="#64748b" style={{ position: 'absolute', left: 12, top: 13 }} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Crie uma Senha Segura</label>
            <div style={{ position: 'relative' }}>
              <input
                type="password"
                className="form-input"
                placeholder="Mínimo 3 caracteres"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
                style={{ paddingLeft: 38 }}
              />
              <Lock size={18} color="#64748b" style={{ position: 'absolute', left: 12, top: 13 }} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Seu Bairro / Região na Comunidade</label>
            <div style={{ position: 'relative' }}>
              <select
                className="form-select"
                value={bairro}
                onChange={(e) => setBairro(e.target.value)}
                style={{ paddingLeft: 38 }}
              >
                {bairros.map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
              <MapPin size={18} color="#64748b" style={{ position: 'absolute', left: 12, top: 13 }} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Qual será sua participação principal?</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <button
                type="button"
                onClick={() => setPapelDesejado('passageiro')}
                style={{
                  padding: 12,
                  borderRadius: 12,
                  border: papelDesejado === 'passageiro' ? '2px solid #3b82f6' : '1px solid #334155',
                  background: papelDesejado === 'passageiro' ? '#1e3a8a' : '#0f172a',
                  color: '#fff',
                  cursor: 'pointer',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 6
                }}
              >
                🙋 Preciso de Carona
              </button>

              <button
                type="button"
                onClick={() => setPapelDesejado('motorista')}
                style={{
                  padding: 12,
                  borderRadius: 12,
                  border: papelDesejado === 'motorista' ? '2px solid #10b981' : '1px solid #334155',
                  background: papelDesejado === 'motorista' ? '#064e3b' : '#0f172a',
                  color: '#fff',
                  cursor: 'pointer',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 6
                }}
              >
                🚗 Motorista Voluntário
              </button>
            </div>
          </div>

          <div style={{
            background: 'rgba(245, 158, 11, 0.1)',
            border: '1px solid rgba(245, 158, 11, 0.3)',
            borderRadius: 10,
            padding: 12,
            marginBottom: 20,
            fontSize: '0.8rem',
            color: '#fde68a',
            lineHeight: 1.4
          }}>
            🔒 <strong>Controle Comunitário:</strong> Por motivos de segurança, todo cadastro passa pela aprovação do administrador do grupo antes de ter acesso liberado às caronas.
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            <CheckCircle2 size={18} />
            {loading ? 'Cadastrando...' : 'Finalizar Cadastro'}
          </button>
        </form>
      </div>
    </div>
  );
};
