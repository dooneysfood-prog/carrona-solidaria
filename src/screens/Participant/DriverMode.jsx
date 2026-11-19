import React, { useState } from 'react';
import { rideService } from '../../services/rideService';
import { storageService } from '../../services/storageService';
import { useAuth } from '../../context/AuthContext';
import { Car, Users, Plus, CheckCircle, MapPin, Clock, Phone, AlertCircle } from 'lucide-react';

export const DriverMode = ({ selectedEvent, onRefresh }) => {
  const { user } = useAuth();
  const bairros = storageService.getBairros();

  const [offers, setOffers] = useState(() => rideService.getOffers(selectedEvent?.id));
  const [requests, setRequests] = useState(() => rideService.getRequests(selectedEvent?.id));

  // Formulário de publicação de carona
  const [showOfferForm, setShowOfferForm] = useState(false);
  const [veiculo, setVeiculo] = useState(user?.veiculo || 'Carro de Passeio');
  const [bairroSaida, setBairroSaida] = useState(user?.bairro || bairros[0]);
  const [bairrosSelecionados, setBairrosSelecionados] = useState([user?.bairro || bairros[0]]);
  const [vagas, setVagas] = useState('4');
  const [horarioSaida, setHorarioSaida] = useState('18:50');
  const [error, setError] = useState('');

  // Minha oferta atual para este evento
  const myOffer = offers.find(o => o.motoristaId === user.id);

  // Participantes que precisam de carona nos bairros que este motorista atende
  const waitingPassengers = requests.filter(r => {
    if (r.status !== 'esperando') return false;
    if (!myOffer) return true; // Mostra todos se ainda não postou oferta
    return myOffer.bairrosAtendidos.includes(r.bairro);
  });

  const handleToggleBairro = (bairro) => {
    if (bairrosSelecionados.includes(bairro)) {
      if (bairrosSelecionados.length > 1) {
        setBairrosSelecionados(bairrosSelecionados.filter(b => b !== bairro));
      }
    } else {
      setBairrosSelecionados([...bairrosSelecionados, bairro]);
    }
  };

  const handleCreateOffer = (e) => {
    e.preventDefault();
    setError('');

    try {
      rideService.createOffer({
        eventoId: selectedEvent.id,
        motorista: user,
        veiculo,
        bairroSaida,
        bairrosAtendidos: bairrosSelecionados,
        vagasTotal: vagas,
        horarioSaida
      });

      setOffers(rideService.getOffers(selectedEvent.id));
      setShowOfferForm(false);
      if (onRefresh) onRefresh();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleAcceptPassenger = (requestId) => {
    if (!myOffer) {
      alert('Você precisa publicar suas vagas primeiro antes de aceitar passageiros.');
      setShowOfferForm(true);
      return;
    }

    try {
      rideService.acceptPassenger({
        offerId: myOffer.id,
        requestId
      });

      setOffers(rideService.getOffers(selectedEvent.id));
      setRequests(rideService.getRequests(selectedEvent.id));
      if (onRefresh) onRefresh();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div>
      {/* Status da minha oferta de carona */}
      {myOffer ? (
        <div className="card" style={{ border: '2px solid #10b981' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
            <div>
              <span className="badge-tag badge-green" style={{ marginBottom: 4 }}>
                SUA OFERTA ESTÁ ATIVA
              </span>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#f8fafc' }}>
                {myOffer.veiculo}
              </h3>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: myOffer.vagasDisponiveis > 0 ? '#34d399' : '#ef4444' }}>
                {myOffer.vagasDisponiveis} / {myOffer.vagasTotal}
              </div>
              <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>vagas livres</div>
            </div>
          </div>

          <div style={{ background: '#0f172a', padding: 10, borderRadius: 10, fontSize: '0.82rem', marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#cbd5e1', marginBottom: 4 }}>
              <Clock size={14} color="#60a5fa" />
              <span>Saída às <strong>{myOffer.horarioSaida}</strong> saindo do bairro <strong>{myOffer.bairroSaida}</strong></span>
            </div>
            <div style={{ marginTop: 6 }}>
              <span style={{ color: '#94a3b8', fontSize: '0.75rem' }}>Bairros que aceita buscar:</span>
              <div style={{ marginTop: 4 }}>
                {myOffer.bairrosAtendidos.map(b => (
                  <span key={b} className="bairro-pill active">{b}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Passageiros que o motorista já aceitou */}
          <div style={{ borderTop: '1px solid #334155', paddingTop: 10 }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#cbd5e1', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Users size={15} color="#10b981" />
              Passageiros Confirmados no seu Carro ({myOffer.passageirosConfirmados.length}):
            </div>

            {myOffer.passageirosConfirmados.length === 0 ? (
              <p style={{ color: '#64748b', fontSize: '0.78rem' }}>
                Nenhum passageiro embarcado ainda. Aceite os participantes abaixo!
              </p>
            ) : (
              myOffer.passageirosConfirmados.map(p => (
                <div key={p.participanteId} style={{
                  background: '#111827',
                  border: '1px solid #1f2937',
                  padding: '8px 12px',
                  borderRadius: 8,
                  marginBottom: 6,
                  fontSize: '0.82rem'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: '#f8fafc' }}>
                    <span>{p.nome}</span>
                    <span style={{ color: '#60a5fa' }}>{p.bairro}</span>
                  </div>
                  <div style={{ color: '#94a3b8', fontSize: '0.75rem', marginTop: 2 }}>
                    📍 Ponto de busca: {p.pontoEncontro}
                  </div>
                  <div style={{ color: '#34d399', fontSize: '0.75rem', marginTop: 2 }}>
                    📱 WhatsApp: {p.whatsapp}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '24px 16px', border: '1px dashed #3b82f6' }}>
          <Car size={42} color="#3b82f6" style={{ margin: '0 auto 10px auto' }} />
          <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#f8fafc', marginBottom: 6 }}>
            Você é motorista voluntário neste dia?
          </h3>
          <p style={{ fontSize: '0.82rem', color: '#94a3b8', marginBottom: 16 }}>
            Disponibilize as vagas do seu carro para os participantes do seu bairro que precisam de carona.
          </p>
          <button
            className="btn btn-primary"
            onClick={() => setShowOfferForm(true)}
          >
            <Plus size={18} /> Cadastrar Vagas do Meu Veículo
          </button>
        </div>
      )}

      {/* Modal / Formulário de Cadastro da Carona */}
      {showOfferForm && (
        <div className="card" style={{ border: '1px solid #3b82f6', marginBottom: 20 }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#93c5fd', marginBottom: 14 }}>
            Configurar Vagas de Carona
          </h3>

          {error && (
            <div style={{ background: 'rgba(239,68,68,0.2)', color: '#fca5a5', padding: 8, borderRadius: 8, fontSize: '0.82rem', marginBottom: 12 }}>
              {error}
            </div>
          )}

          <form onSubmit={handleCreateOffer}>
            <div className="form-group">
              <label className="form-label">Modelo e Cor do Veículo</label>
              <input
                type="text"
                className="form-input"
                placeholder="Ex: Fiat Palio Vermelho / Onix Prata"
                value={veiculo}
                onChange={(e) => setVeiculo(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div className="form-group">
                <label className="form-label">Vagas Disponíveis</label>
                <select
                  className="form-select"
                  value={vagas}
                  onChange={(e) => setVagas(e.target.value)}
                >
                  <option value="1">1 vaga</option>
                  <option value="2">2 vagas</option>
                  <option value="3">3 vagas</option>
                  <option value="4">4 vagas</option>
                  <option value="5">5 vagas</option>
                  <option value="6">6 vagas</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Horário de Saída</label>
                <input
                  type="time"
                  className="form-input"
                  value={horarioSaida}
                  onChange={(e) => setHorarioSaida(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Bairro de Onde Você Sai</label>
              <select
                className="form-select"
                value={bairroSaida}
                onChange={(e) => setBairroSaida(e.target.value)}
              >
                {bairros.map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Quais bairros você aceita passar/buscar?</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
                {bairros.map(b => {
                  const isSelected = bairrosSelecionados.includes(b);
                  return (
                    <button
                      key={b}
                      type="button"
                      onClick={() => handleToggleBairro(b)}
                      className={`bairro-pill ${isSelected ? 'active' : ''}`}
                      style={{ cursor: 'pointer', border: isSelected ? '1px solid #3b82f6' : '1px solid #334155' }}
                    >
                      {isSelected ? '✓ ' : '+ '}{b}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
              <button type="submit" className="btn btn-primary">
                Salvar Minhas Vagas
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => setShowOfferForm(false)}>
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Participantes que precisam de carona por bairro */}
      <div style={{ marginTop: 20 }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#f8fafc', marginBottom: 4 }}>
          Participantes Precisando de Carona
        </h3>
        <p style={{ fontSize: '0.78rem', color: '#94a3b8', marginBottom: 12 }}>
          Selecione os participantes do seu bairro que você pode buscar
        </p>

        {waitingPassengers.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: 24, color: '#64748b' }}>
            <p>Nenhum participante aguardando carona neste bairro no momento.</p>
          </div>
        ) : (
          waitingPassengers.map(req => (
            <div key={req.id} className="card" style={{ borderLeft: '4px solid #3b82f6' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <div>
                  <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: '#f8fafc' }}>
                    {req.participanteNome}
                  </h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#60a5fa', fontSize: '0.8rem', marginTop: 2 }}>
                    <MapPin size={13} />
                    <span>Bairro: <strong>{req.bairro}</strong></span>
                  </div>
                </div>

                <span className="badge-tag badge-yellow">
                  Aguardando
                </span>
              </div>

              <div style={{ background: '#0f172a', padding: '8px 10px', borderRadius: 8, fontSize: '0.8rem', marginBottom: 12 }}>
                <div style={{ color: '#cbd5e1' }}>
                  📍 <strong>Ponto de Busca:</strong> {req.pontoEncontro}
                </div>
                {req.observacoes && (
                  <div style={{ color: '#94a3b8', marginTop: 4, fontSize: '0.75rem' }}>
                    💬 {req.observacoes}
                  </div>
                )}
                <div style={{ color: '#34d399', marginTop: 4, fontSize: '0.75rem' }}>
                  📱 WhatsApp: {req.participanteWhatsapp}
                </div>
              </div>

              <button
                className="btn btn-success"
                onClick={() => handleAcceptPassenger(req.id)}
                disabled={myOffer && myOffer.vagasDisponiveis <= 0}
                style={{ padding: '10px', fontSize: '0.85rem' }}
              >
                <CheckCircle size={16} />
                {myOffer && myOffer.vagasDisponiveis <= 0 ? 'Veículo Lotado' : 'Aceitar Buscar este Participante'}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
