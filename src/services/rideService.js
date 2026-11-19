// Serviço de Gerenciamento de Caronas por Bairros da Comunidade
import { storageService } from './storageService';
import { notificationService } from './notificationService';
import { firebaseSyncService } from './firebaseSyncService';

export const rideService = {
  // Lista todas as ofertas de motoristas
  getOffers(eventoId = null) {
    const offers = storageService.getOffers();
    if (eventoId) {
      return offers.filter(o => o.eventoId === eventoId);
    }
    return offers;
  },

  // Lista todos os pedidos de passageiros
  getRequests(eventoId = null) {
    const requests = storageService.getRequests();
    if (eventoId) {
      return requests.filter(r => r.eventoId === eventoId);
    }
    return requests;
  },

  // Motorista Voluntário cria/publica uma oferta de carona
  createOffer({ eventoId, motorista, veiculo, bairroSaida, bairrosAtendidos, vagasTotal, horarioSaida }) {
    if (!bairroSaida || !vagasTotal || !horarioSaida) {
      throw new Error('Informe o bairro de saída, horário e total de vagas.');
    }

    const offers = storageService.getOffers();

    // Remove carona anterior do mesmo motorista para esse evento se houver
    const filtered = offers.filter(o => !(o.eventoId === eventoId && o.motoristaId === motorista.id));

    const newOffer = {
      id: `ofr_${Date.now()}`,
      eventoId,
      motoristaId: motorista.id,
      motoristaNome: motorista.nome,
      motoristaWhatsapp: motorista.whatsapp,
      veiculo: veiculo || 'Veículo Próprio',
      bairroSaida,
      bairrosAtendidos: bairrosAtendidos && bairrosAtendidos.length > 0 ? bairrosAtendidos : [bairroSaida],
      vagasTotal: parseInt(vagasTotal, 10),
      vagasDisponiveis: parseInt(vagasTotal, 10),
      horarioSaida,
      passageirosConfirmados: [],
      status: 'aberta',
      criadoEm: new Date().toISOString()
    };

    filtered.unshift(newOffer);
    storageService.saveOffers(filtered);
    firebaseSyncService.syncOffer(newOffer);
    return newOffer;
  },

  // Passageiro solicita carona para o evento
  requestRide({ eventoId, participante, bairro, pontoEncontro, observacoes }) {
    if (!bairro) {
      throw new Error('Selecione o seu bairro para solicitar carona.');
    }

    const requests = storageService.getRequests();

    // Verifica se já solicitou para esse evento
    const existing = requests.find(r => r.eventoId === eventoId && r.participanteId === participante.id);
    if (existing && existing.status !== 'cancelado') {
      throw new Error('Você já possui um pedido de carona registrado para este evento.');
    }

    const newRequest = {
      id: `req_${Date.now()}`,
      eventoId,
      participanteId: participante.id,
      participanteNome: participante.nome,
      participanteWhatsapp: participante.whatsapp,
      bairro,
      pontoEncontro: pontoEncontro || `Ponto principal do bairro ${bairro}`,
      observacoes: observacoes || '',
      status: 'esperando', // 'esperando' | 'atendido' | 'cancelado'
      motoristaId: null,
      motoristaNome: null,
      caronaOfertaId: null,
      criadoEm: new Date().toISOString()
    };

    requests.unshift(newRequest);
    storageService.saveRequests(requests);
    firebaseSyncService.syncRequest(newRequest);
    return newRequest;
  },

  // Motorista Voluntário ACEITA buscar um participante do seu bairro/rota
  acceptPassenger({ offerId, requestId }) {
    const offers = storageService.getOffers();
    const requests = storageService.getRequests();

    const offerIndex = offers.findIndex(o => o.id === offerId);
    if (offerIndex === -1) throw new Error('Oferta de carona não encontrada.');

    const offer = offers[offerIndex];
    if (offer.vagasDisponiveis <= 0) {
      throw new Error('Todas as vagas deste veículo já foram preenchidas.');
    }

    const requestIndex = requests.findIndex(r => r.id === requestId);
    if (requestIndex === -1) throw new Error('Pedido de carona não encontrado.');

    const request = requests[requestIndex];

    // Atualiza pedido do passageiro
    request.status = 'atendido';
    request.motoristaId = offer.motoristaId;
    request.motoristaNome = offer.motoristaNome;
    request.caronaOfertaId = offer.id;

    // Atualiza vagas e passageiros da oferta
    const jaConfirmado = offer.passageirosConfirmados.some(p => p.participanteId === request.participanteId);
    if (!jaConfirmado) {
      offer.passageirosConfirmados.push({
        participanteId: request.participanteId,
        nome: request.participanteNome,
        whatsapp: request.participanteWhatsapp,
        bairro: request.bairro,
        pontoEncontro: request.pontoEncontro
      });
      offer.vagasDisponiveis = Math.max(0, offer.vagasDisponiveis - 1);
      if (offer.vagasDisponiveis === 0) {
        offer.status = 'lotada';
      }
    }

    offers[offerIndex] = offer;
    requests[requestIndex] = request;

    storageService.saveOffers(offers);
    storageService.saveRequests(requests);
    firebaseSyncService.syncOffer(offer);
    firebaseSyncService.syncRequest(request);

    // Toca som de confirmação no aparelho
    notificationService.playAlarm('soft');

    return { offer, request };
  },

  // Cancela pedido de carona
  cancelRequest(requestId) {
    const requests = storageService.getRequests();
    const req = requests.find(r => r.id === requestId);
    if (!req) return;

    // Se já estava vinculado a uma oferta, libera a vaga do motorista
    if (req.caronaOfertaId) {
      const offers = storageService.getOffers();
      const offer = offers.find(o => o.id === req.caronaOfertaId);
      if (offer) {
        offer.passageirosConfirmados = offer.passageirosConfirmados.filter(p => p.participanteId !== req.participanteId);
        offer.vagasDisponiveis = Math.min(offer.vagasTotal, offer.vagasDisponiveis + 1);
        if (offer.vagasDisponiveis > 0) offer.status = 'aberta';
        storageService.saveOffers(offers);
      }
    }

    req.status = 'cancelado';
    storageService.saveRequests(requests);
    return req;
  }
};
