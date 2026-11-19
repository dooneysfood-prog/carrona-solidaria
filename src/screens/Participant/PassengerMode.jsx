import React, { useState } from 'react';
import { rideService } from '../../services/rideService';
import { storageService } from '../../services/storageService';
import { useAuth } from '../../context/AuthContext';
import { Car, MapPin, Clock, Phone, CheckCircle, AlertTriangle, Plus, X } from 'lucide-react';

export const PassengerMode = ({ selectedEvent, onRefresh }) => {
  const { user } = useAuth();
  const bairros = storageService.getBairros();

  const [requests, setRequests] = useState(() => rideService.getRequests(selectedEvent?.id));
  const [offers, setOffers] = useState(() => rideService.getOffers(selectedEvent?.id));

  // Meu pedido para este evento
  const myRequest = requests.find(r => r.participanteId === user.id && r.status !== 'cancelado');

  // Formulário de pedido
  const [bairro, setBairro] = useState(user?.bairro || bairros[0]);
  const [pontoEncontro, setPontoEncontro] = useState('');
  const [observacoes, setObservacoes] = useState('');
  const [error, setError] = useState('');

  // Oferta vinculada se já atendido
  const myAssignedOffer = myRequest && myRequest.caronaOfertaId
    ? offers.find(o => o.id === myRequest.caronaOfertaId)
    : null;

  // Motoristas que atendem o bairro do participante
  const driversInMyNeighborhood = offers.filter(o => o.bairrosAtendidos.includes(bairro));

  const handleRequestRide = (e) => {
    e.preventDefault();
    setError('');

    try {
      rideService.requestRide({
        eventoId: selectedEvent.id,
        participante: user,
        bairro,
        pontoEncontro,
        observacoes
      });

      setRequests(rideService.getRequests(selectedEvent.id));
      if (onRefresh) onRefresh();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCancel = () => {
    if (confirm('Deseja cancelar seu pedido de carona?')) {
      rideService.cancelRequest(myRequest.id);
      setRequests(rideService.getRequests(selectedEvent.id));
      setOffers(rideService.getOffers(selectedEvent.id));
      if (onRefresh) onRefresh();
    }
  };

  return (
    <div>
      {/* Cenário 1: Já foi aceito por um motorista voluntário */}
      {myRequest && myRequest.status === 'atendido' && (
        <div className="card" style={{ border: '2px solid #10b981', background: 'linear-gradient(135deg, #064e3b 0%, #1e293b 100%)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div style={{ background: '#10b981', borderRadius: '50%', padding: 6, color: '#fff' }}>
              <CheckCircle size={28} />
            </div>
            <div>
              <span className="badge-tag badge-green" style={{ marginBottom: 4 }}>
                CARONA CONFIRMADA
              </span>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#f8fafc' }}>
                Você tem carona garantida!
              </h3>
            </div>
          </div>

          <div style={{ background: '#0f172a', borderRadius: 12, padding: 14, marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>Motorista Voluntário:</span>
              <strong style={{ color: '#60a5fa', fontSize: '0.9rem' }}>{myRequest.motoristaNome}</strong>
            </div>

            {myAssignedOffer && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>Veículo:</span>
                  <strong style={{ color: '#f8fafc', fontSize: '0.85rem' }}>{myAssignedOffer.veiculo}</strong>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>Horário de Saída:</span>
                  <strong style={{ color: '#34d399', fontSize: '0.9rem' }}>{myAssignedOffer.horarioSaida}</strong>
                </div>
              </>
            )}

            <div style={{ borderTop: '1px solid #334155', paddingTop: 8, marginTop: 8 }}>
              <span style={{ color: '#94a3b8', fontSize: '0.78rem' }}>Seu Ponto de Encontro:</span>
              <div style={{ color: '#cbd5e1', fontSize: '0.85rem', fontWeight: 600, marginTop: 2 }}>
                📍 {myRequest.pontoEncontro} ({myRequest.bairro})
              </div>
            </div>
          </div>

          <button
            onClick={handleCancel}
            style={{ background: 'none', border: 'none', color: '#fca5a5', fontSize: '0.8rem', cursor: 'pointer', textAlign: 'center', width: '100%' }}
          >
            Cancelar minha carona
          </button>
        </div>
      )}

      {/* Cenário 2: Pedido feito e aguardando motorista aceitar */}
      {myRequest && myRequest.status === 'esperando' && (
        <div className="card" style={{ border: '2px solid #f59e0b' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
            <div>
              <span className="badge-tag badge-yellow" style={{ marginBottom: 4 }}>
                AGUARDANDO MOTORISTA
              </span>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#f8fafc' }}>
                Pedido de Carona Ativo
              </h3>
            </div>
            <button
              onClick={handleCancel}
              title="Cancelar pedido"
              style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}
            >
              <X size={20} />
            </button>
          </div>

          <p style={{ fontSize: '0.85rem', color: '#cbd5e1', marginBottom: 12 }}>
            Os motoristas voluntários do bairro <strong>{myRequest.bairro}</strong> já podem ver seu pedido e aceitar buscá-lo.
          </p>

          <div style={{ background: '#0f172a', padding: 10, borderRadius: 10, fontSize: '0.82rem', marginBottom: 14 }}>
            <div style={{ color: '#94a3b8', marginBottom: 4 }}>
              📍 <strong>Ponto cadastrado:</strong> {myRequest.pontoEncontro}
            </div>
            {myRequest.observacoes && (
              <div style={{ color: '#64748b' }}>
                💬 <strong>Obs:</strong> {myRequest.observacoes}
              </div>
            )}
          </div>

          <button className="btn btn-outline" onClick={handleCancel}>
            Cancelar Solicitação
          </button>
        </div>
      )}

      {/* Cenário 3: Ainda não solicitou carona para este evento */}
      {!myRequest && (
        <div className="card">
          <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#f8fafc', marginBottom: 4 }}>
            Solicitar Carona para o Grupo
          </h3>
          <p style={{ fontSize: '0.82rem', color: '#94a3b8', marginBottom: 16 }}>
            Informe onde você estará para um motorista voluntário aceitar te buscar
          </p>

          {error && (
            <div style={{ background: 'rgba(239,68,68,0.2)', color: '#fca5a5', padding: 8, borderRadius: 8, fontSize: '0.82rem', marginBottom: 12 }}>
              {error}
            </div>
          )}

          <form onSubmit={handleRequestRide}>
            <div className="form-group">
              <label className="form-label">Qual é o seu Bairro?</label>
              <select
                className="form-select"
                value={bairro}
                onChange={(e) => setBairro(e.target.value)}
              >
                {bairros.map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Ponto de Encontro / Endereço para te buscar</label>
              <input
                type="text"
                className="form-input"
                placeholder="Ex: Em frente ao Mercado Central / Na esquina de casa"
                value={pontoEncontro}
                onChange={(e) => setPontoEncontro(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Alguma observação? (opcional)</label>
              <input
                type="text"
                className="form-input"
                placeholder="Ex: Estarei com minha filha de 8 anos / Preciso levar mochila"
                value={observacoes}
                onChange={(e) => setObservacoes(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: 8 }}>
              <Plus size={18} />
              Pedir Carona no Meu Bairro
            </button>
          </form>
        </div>
      )}

      {/* Motoristas voluntários disponíveis para este bairro */}
      <div style={{ marginTop: 20 }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#cbd5e1', marginBottom: 10 }}>
          Motoristas Voluntários no Bairro ({driversInMyNeighborhood.length})
        </h3>

        {driversInMyNeighborhood.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: 20, color: '#64748b' }}>
            <p style={{ fontSize: '0.85rem' }}>Ainda não há motoristas com vagas cadastradas para o bairro <strong>{bairro}</strong>.</p>
            <p style={{ fontSize: '0.75rem', marginTop: 4 }}>Assim que um motorista cadastrar, ele verá sua solicitação!</p>
          </div>
        ) : (
          driversInMyNeighborhood.map(ofr => (
            <div key={ofr.id} className="card" style={{ marginBottom: 10, padding: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontWeight: 700, color: '#f8fafc' }}>{ofr.motoristaNome}</span>
                <span className={`badge-tag ${ofr.vagasDisponiveis > 0 ? 'badge-green' : 'badge-red'}`}>
                  {ofr.vagasDisponiveis} {ofr.vagasDisponiveis === 1 ? 'vaga' : 'vagas'}
                </span>
              </div>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                🚗 {ofr.veiculo} • Saída: <strong>{ofr.horarioSaida}</strong>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
