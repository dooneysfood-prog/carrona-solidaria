import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import { Header } from './components/Header';
import { SoundAlertModal } from './components/SoundAlertModal';
import { LoginScreen } from './screens/LoginScreen';
import { RegisterScreen } from './screens/RegisterScreen';
import { PendingApprovalScreen } from './screens/PendingApprovalScreen';
import { AdminDashboard } from './screens/Admin/AdminDashboard';
import { ParticipantHome } from './screens/Participant/ParticipantHome';
import { storageService } from './services/storageService';
import { notificationService } from './services/notificationService';

export const App = () => {
  const { user } = useAuth();
  const [authRoute, setAuthRoute] = useState('login'); // 'login' | 'register'
  const [activeAlert, setActiveAlert] = useState(null);

  // Solicita permissão de notificação quando abre o app
  useEffect(() => {
    notificationService.requestPermission();
  }, []);

  // Monitora novos alertas e comunicados
  useEffect(() => {
    const checkAlerts = () => {
      const alerts = storageService.getAlerts();
      if (alerts && alerts.length > 0) {
        const latest = alerts[0];
        // Verifica se o alerta foi criado nos últimos 15 segundos
        const diffSeconds = (Date.now() - new Date(latest.dataEnvio).getTime()) / 1000;
        if (diffSeconds >= 0 && diffSeconds < 8 && !activeAlert) {
          setActiveAlert(latest);
          if (latest.tocarSom) {
            notificationService.playAlarm('urgent');
          }
        }
      }
    };

    const interval = setInterval(checkAlerts, 2500);
    return () => clearInterval(interval);
  }, [activeAlert]);

  // Se não estiver logado
  if (!user) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header />
        {authRoute === 'login' ? (
          <LoginScreen onNavigateRegister={() => setAuthRoute('register')} />
        ) : (
          <RegisterScreen onNavigateLogin={() => setAuthRoute('login')} />
        )}
      </div>
    );
  }

  // Se estiver com cadastro pendente de aprovação do administrador
  if (user.status === 'pendente') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header />
        <PendingApprovalScreen />
      </div>
    );
  }

  // Se for Administrador
  if (user.tipoPerfil === 'admin') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header onTestSound={(mockAlert) => setActiveAlert(mockAlert)} />
        <AdminDashboard />
        {activeAlert && (
          <SoundAlertModal alert={activeAlert} onClose={() => setActiveAlert(null)} />
        )}
      </div>
    );
  }

  // Participante aprovado
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header onTestSound={(mockAlert) => setActiveAlert(mockAlert)} />
      <ParticipantHome />
      {activeAlert && (
        <SoundAlertModal alert={activeAlert} onClose={() => setActiveAlert(null)} />
      )}
    </div>
  );
};
