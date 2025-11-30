import { ArrowLeft, TrendingUp, TrendingDown, AlertTriangle, Lightbulb, Target, DollarSign } from 'lucide-react';
import { Screen } from '../App';

interface InsightsProps {
  onNavigate: (screen: Screen) => void;
}

export function Insights({ onNavigate }: InsightsProps) {
  const insights = [
    {
      type: 'warning',
      icon: AlertTriangle,
      title: 'Attention : Dépenses élevées',
      description: 'Vos dépenses quotidiennes ont augmenté de 18% ce mois-ci',
      details: 'Catégories principales : Restaurants (+45%), Shopping (+32%)',
      action: 'Voir les détails',
      color: '#F97316',
      bg: '#FFF7ED',
    },
    {
      type: 'opportunity',
      icon: DollarSign,
      title: 'Opportunité d\'épargne',
      description: 'Vous pouvez économiser 1,200 MAD supplémentaires ce mois-ci',
      details: 'Basé sur vos dépenses actuelles vs. budget alloué',
      action: 'Transférer vers épargne',
      color: '#10B981',
      bg: '#ECFDF5',
    },
    {
      type: 'achievement',
      icon: Target,
      title: 'Objectif atteint !',
      description: 'Félicitations ! Vous avez atteint 60% de votre objectif d\'épargne',
      details: 'Plus que 40,000 MAD pour atteindre 100,000 MAD',
      action: 'Voir la progression',
      color: '#8B5CF6',
      bg: '#F5F3FF',
    },
    {
      type: 'tip',
      icon: Lightbulb,
      title: 'Conseil d\'investissement',
      description: 'Diversifiez votre portefeuille avec des obligations',
      details: 'Rendement stable de 4-6% adapté à votre profil de risque moyen',
      action: 'En savoir plus',
      color: '#F59E0B',
      bg: '#FFFBEB',
    },
    {
      type: 'credit',
      icon: TrendingUp,
      title: 'Amélioration du score crédit',
      description: 'Votre score a augmenté de 8 points ce mois-ci',
      details: 'Continuez à payer vos factures à temps',
      action: 'Voir le score',
      color: '#10B981',
      bg: '#ECFDF5',
    },
  ];

  const alerts = [
    {
      title: 'Wallet "Dépenses Quotidiennes"',
      message: 'Dépassement de 15% du budget mensuel',
      severity: 'high',
      time: 'Il y a 2 heures',
    },
    {
      title: 'Paiement à venir',
      message: 'Crédit auto : 2,500 MAD dû dans 3 jours',
      severity: 'medium',
      time: 'Il y a 5 heures',
    },
    {
      title: 'Épargne automatique',
      message: 'Transfert de 2,000 MAD effectué vers compte épargne',
      severity: 'low',
      time: 'Hier',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-8">
      <div className="bg-white px-4 py-4 mb-6 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('dashboard')}>
            <ArrowLeft className="w-6 h-6 text-[#009FE3]" />
          </button>
          <h1 className="text-[#1A1A1A]">Insights & Alertes</h1>
        </div>
      </div>

      <div className="px-4">
        {/* Summary */}
        <div className="bg-gradient-to-r from-[#009FE3] to-[#0088c7] rounded-xl p-5 mb-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            <Lightbulb className="w-8 h-8" />
            <div>
              <h2>Smart360 Insights</h2>
              <p className="text-sm opacity-90">Recommandations personnalisées</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl mb-1">5</div>
              <div className="text-xs opacity-90">Insights</div>
            </div>
            <div>
              <div className="text-2xl mb-1">3</div>
              <div className="text-xs opacity-90">Alertes</div>
            </div>
            <div>
              <div className="text-2xl mb-1">2</div>
              <div className="text-xs opacity-90">Actions</div>
            </div>
          </div>
        </div>

        {/* Insights */}
        <div className="mb-6">
          <h2 className="text-[#1A1A1A] mb-4">Recommandations IA</h2>
          <div className="space-y-4">
            {insights.map((insight, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-5 shadow-sm border-l-4"
                style={{ borderColor: insight.color }}
              >
                <div className="flex gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: insight.bg }}
                  >
                    <insight.icon className="w-6 h-6" style={{ color: insight.color }} />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-[#1A1A1A] mb-2">{insight.title}</h3>
                    <p className="text-[#6F6F6F] text-sm mb-2">{insight.description}</p>
                    <p className="text-[#6F6F6F] text-xs mb-3">{insight.details}</p>
                    
                    <button
                      className="text-sm hover:underline"
                      style={{ color: insight.color }}
                    >
                      {insight.action} →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts */}
        <div className="mb-6">
          <h2 className="text-[#1A1A1A] mb-4">Alertes Récentes</h2>
          <div className="space-y-3">
            {alerts.map((alert, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl p-4 shadow-sm border-l-4 ${
                  alert.severity === 'high'
                    ? 'border-red-500'
                    : alert.severity === 'medium'
                    ? 'border-orange-500'
                    : 'border-blue-500'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-[#1A1A1A]">{alert.title}</h3>
                  <span className="text-xs text-[#6F6F6F]">{alert.time}</span>
                </div>
                <p className="text-[#6F6F6F] text-sm">{alert.message}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <h3 className="text-[#1A1A1A] mb-4">Actions Rapides</h3>
          <div className="space-y-2">
            <button
              onClick={() => onNavigate('smart-wallets')}
              className="w-full flex items-center justify-between p-3 bg-[#F5F7FA] rounded-lg hover:bg-[#009FE3]/10 transition-colors"
            >
              <span className="text-[#1A1A1A]">Voir mes wallets</span>
              <TrendingUp className="w-5 h-5 text-[#009FE3]" />
            </button>
            
            <button
              onClick={() => onNavigate('credit-score')}
              className="w-full flex items-center justify-between p-3 bg-[#F5F7FA] rounded-lg hover:bg-[#009FE3]/10 transition-colors"
            >
              <span className="text-[#1A1A1A]">Améliorer mon score</span>
              <TrendingUp className="w-5 h-5 text-[#009FE3]" />
            </button>
            
            <button
              onClick={() => onNavigate('financial-advisor')}
              className="w-full flex items-center justify-between p-3 bg-[#F5F7FA] rounded-lg hover:bg-[#009FE3]/10 transition-colors"
            >
              <span className="text-[#1A1A1A]">Consulter mon conseiller</span>
              <Lightbulb className="w-5 h-5 text-[#009FE3]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
