// Serviço de Autenticação com WhatsApp e Senha
import { storageService } from './storageService';
import { firebaseSyncService } from './firebaseSyncService';

export const authService = {
  // Limpa caracteres do WhatsApp mantendo apenas dígitos (ex: 11988887777)
  cleanPhone(phone) {
    return (phone || '').replace(/\D/g, '');
  },

  // Login com WhatsApp e Senha
  async login(whatsapp, senha) {
    const cleanNumber = this.cleanPhone(whatsapp);
    const users = storageService.getUsers();

    const user = users.find(u => this.cleanPhone(u.whatsapp) === cleanNumber);

    if (!user) {
      throw new Error('Nenhum cadastro encontrado com este número de WhatsApp.');
    }

    if (user.senha !== senha) {
      throw new Error('Senha incorreta. Tente novamente.');
    }

    storageService.setSession(user);
    return user;
  },

  // Cadastro de Novo Participante
  async register({ nome, whatsapp, senha, bairro, papelDesejado = 'passageiro' }) {
    const cleanNumber = this.cleanPhone(whatsapp);

    if (!cleanNumber || cleanNumber.length < 10) {
      throw new Error('Digite um número de WhatsApp válido com DDD (ex: 11 99999-9999).');
    }

    if (!senha || senha.length < 3) {
      throw new Error('A senha deve conter no mínimo 3 dígitos.');
    }

    if (!nome || nome.trim().length < 2) {
      throw new Error('Informe o nome completo.');
    }

    const users = storageService.getUsers();
    const existing = users.find(u => this.cleanPhone(u.whatsapp) === cleanNumber);

    if (existing) {
      throw new Error('Este número de WhatsApp já possui cadastro. Faça login.');
    }

    const newUser = {
      id: `usr_${Date.now()}`,
      nome: nome.trim(),
      whatsapp: cleanNumber,
      senha: senha,
      bairro: bairro || 'Centro',
      tipoPerfil: 'participante',
      status: 'pendente', // Obrigatório: Todo participante começa pendente até admin aprovar
      papelPadrao: papelDesejado,
      criadoEm: new Date().toISOString()
    };

    users.push(newUser);
    storageService.saveUsers(users);
    storageService.setSession(newUser);
    firebaseSyncService.syncUser(newUser);

    return newUser;
  },

  // Busca dados atualizados do usuário atual (para detectar aprovação imediata)
  getCurrentUser() {
    const session = storageService.getSession();
    if (!session) return null;

    const users = storageService.getUsers();
    const updated = users.find(u => u.id === session.id);
    if (updated) {
      storageService.setSession(updated);
      return updated;
    }
    return session;
  },

  // Logout
  logout() {
    storageService.setSession(null);
  }
};
