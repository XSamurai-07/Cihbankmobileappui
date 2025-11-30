import { ArrowLeft, AlertTriangle, CheckCircle, TrendingUp, DollarSign, Bell } from 'lucide-react';
import { Screen } from '../App';

interface NotificationsProps {
  onNavigate: (screen: Screen) => void;
}

export function Notifications({ onNavigate }: NotificationsProps) {
  const notifications = [
    {
      id: 1,
      type: 'alert',
      icon: AlertTriangle,
      title: 'Dépassement de Budget',
      message: 'Votre wallet "Dépenses Quotidiennes" a dépassé de 15% le budget mensuel',
      time: 'Il y a 2 heures',
      read: false,
      color: '#EF4444',
      bg: '#FEE2E2',
    },
    {
      id: 2,
      type: 'reminder',
      icon: Bell,
      title: 'Fonds d\'Urgence',
      message: 'N\'oubliez pas d\'alimenter votre fonds d\'urgence. Recommandation : 3-6 mois de dépenses',
      time: 'Il y a 5 heures',
      read: false,
      color: '#F59E0B',
      bg: '#FEF3C7',
    },
    {
      id: 3,
      type: 'update',
      icon: TrendingUp,
      title: 'Mise à Jour Score de Crédit',
      message: 'Félicitations ! Votre score de crédit a augmenté de 8 points ce mois-ci (720/1000)',
      time: 'Hier',
      read: false,
      color: '#10B981',
      bg: '#D1FAE5',
    },
    {
      id: 4,
      type: 'opportunity',
      icon: DollarSign,
      title: 'Opportunité d\'Investissement',
      message: 'Nouveaux fonds disponibles avec rendement 6-8%. Compatible avec votre profil de risque',
      time: 'Il y a 2 jours',
      read: true,
      color: '#8B5CF6',
      bg: '#EDE9FE',
    },
    {
      id: 5,
      type: 'success',
      icon: CheckCircle,
      title: 'Transfert Automatique Effectué',
      message: '2,000 MAD transférés vers votre compte épargne',
      time: 'Il y a 3 jours',
      read: true,
      color: '#10B981',
      bg: '#D1FAE5',
    },
    {
      id: 6,
      type: 'alert',
      icon: AlertTriangle,
      title: 'Paiement à Venir',
      message: 'Crédit auto : 2,500 MAD dû dans 3 jours',
      time: 'Il y a 3 jours',
      read: true,
      color: '#F59E0B',
      bg: '#FEF3C7',
    },
    {
      id: 7,
      type: 'update',
      icon: TrendingUp,
      title: 'Objectif d\'Épargne Atteint',
      message: 'Vous avez atteint 60% de votre objectif de 100,000 MAD',
      time: 'Il y a 1 semaine',
      read: true,
      color: '#8B5CF6',
      bg: '#EDE9FE',
    },
    {
      id: 8,
      type: 'success',
      icon: CheckCircle,
      title: 'Documents Approuvés',
      message: 'Votre demande de prêt freelance a été pré-approuvée',
      time: 'Il y a 1 semaine',
      read: true,
      color: '#10B981',
      bg: '#D1FAE5',
    },
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-8">
      <div className="bg-white px-4 py-4 mb-6 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('dashboard')}>
            <ArrowLeft className="w-6 h-6 text-[#009FE3]" />
          </button>
          <div className="flex-1">
            <h1 className="text-[#1A1A1A]">Notifications</h1>
            {unreadCount > 0 && (
              <p className="text-sm text-[#6F6F6F]">{unreadCount} non lue{unreadCount > 1 ? 's' : ''}</p>
            )}
          </div>
          {unreadCount > 0 && (
            <button className="text-sm text-[#009FE3] hover:underline">
              Tout marquer comme lu
            </button>
          )}
        </div>
      </div>

      <div className="px-4">
        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-xl p-4 text-center shadow-sm">
            <div className="text-2xl text-[#009FE3] mb-1">{notifications.length}</div>
            <div className="text-xs text-[#6F6F6F]">Total</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm">
            <div className="text-2xl text-[#F05A28] mb-1">{unreadCount}</div>
            <div className="text-xs text-[#6F6F6F]">Non lues</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm">
            <div className="text-2xl text-[#10B981] mb-1">
              {notifications.filter(n => n.type === 'alert').length}
            </div>
            <div className="text-xs text-[#6F6F6F]">Alertes</div>
          </div>
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`bg-white rounded-xl p-4 shadow-sm border-l-4 transition-all ${
                !notification.read ? 'shadow-md' : ''
              }`}
              style={{ borderColor: notification.color }}
            >
              <div className="flex gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: notification.bg }}
                >
                  <notification.icon className="w-6 h-6" style={{ color: notification.color }} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-[#1A1A1A]">
                      {notification.title}
                      {!notification.read && (
                        <span className="ml-2 inline-block w-2 h-2 bg-[#009FE3] rounded-full"></span>
                      )}
                    </h3>
                    <span className="text-xs text-[#6F6F6F] whitespace-nowrap">
                      {notification.time}
                    </span>
                  </div>
                  <p className="text-[#6F6F6F] text-sm">{notification.message}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State (hidden when there are notifications) */}
        {notifications.length === 0 && (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm">
            <div className="w-16 h-16 bg-[#F5F7FA] rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell className="w-8 h-8 text-[#6F6F6F]" />
            </div>
            <h3 className="text-[#1A1A1A] mb-2">Aucune notification</h3>
            <p className="text-[#6F6F6F] text-sm">
              Vous êtes à jour ! Les nouvelles notifications apparaîtront ici
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
