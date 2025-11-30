import { ArrowLeft, TrendingUp, ChevronRight } from 'lucide-react';
import { Screen } from '../App';

interface CreditScoreProps {
  onNavigate: (screen: Screen) => void;
}

export function CreditScore({ onNavigate }: CreditScoreProps) {
  const score = 720;
  const maxScore = 1000;
  
  const factors = [
    {
      title: 'Historique de Paiement',
      weight: 35,
      score: 85,
      status: 'excellent',
      description: 'Tous vos paiements sont à jour',
    },
    {
      title: 'Montant Dû',
      weight: 25,
      score: 70,
      status: 'good',
      description: 'Utilisation modérée du crédit disponible',
    },
    {
      title: 'Durée de l\'Historique',
      weight: 10,
      score: 65,
      status: 'good',
      description: '5 ans d\'historique de crédit',
    },
    {
      title: 'Mix de Crédit',
      weight: 10,
      score: 75,
      status: 'good',
      description: 'Bonne diversification des crédits',
    },
    {
      title: 'État de Santé',
      weight: 10,
      score: 80,
      status: 'excellent',
      description: 'Aucun problème de santé déclaré',
    },
    {
      title: 'Casier Juridique',
      weight: 5,
      score: 100,
      status: 'excellent',
      description: 'Casier vierge',
    },
    {
      title: 'Assurance Crédit',
      weight: 5,
      score: 60,
      status: 'warning',
      description: 'Assurance de base souscrite',
    },
  ];

  const getScoreColor = () => {
    if (score >= 800) return '#10B981'; // Excellent (green)
    if (score >= 650) return '#009FE3'; // Good (blue)
    if (score >= 500) return '#F59E0B'; // Fair (yellow)
    if (score >= 300) return '#F97316'; // Poor (orange)
    return '#EF4444'; // Very Poor (red)
  };

  const getScoreLabel = () => {
    if (score >= 800) return 'Excellent';
    if (score >= 650) return 'Bon';
    if (score >= 500) return 'Moyen';
    if (score >= 300) return 'Faible';
    return 'Très Faible';
  };

  const getFactorColor = (score: number) => {
    if (score >= 80) return '#10B981';
    if (score >= 60) return '#F59E0B';
    return '#EF4444';
  };

  const getScoreColorClass = () => {
    if (score >= 800) return 'text-green-500';
    if (score >= 650) return 'text-[#009FE3]';
    if (score >= 500) return 'text-yellow-500';
    if (score >= 300) return 'text-orange-500';
    return 'text-red-500';
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-8">
      <div className="bg-white px-4 py-4 mb-6 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('dashboard')}>
            <ArrowLeft className="w-6 h-6 text-[#009FE3]" />
          </button>
          <h1 className="text-[#1A1A1A]">Mon Score Crédit</h1>
        </div>
      </div>

      <div className="px-4">
        {/* Score Display */}
        <div className="bg-white rounded-xl p-6 mb-6 shadow-sm">
          <div className="text-center">
            <div className="text-[#6F6F6F] mb-2">Votre Score de Crédit</div>
            <div className="relative inline-block mb-4">
              <svg className="w-56 h-56" viewBox="0 0 200 200">
                {/* Background circle */}
                <circle
                  cx="100"
                  cy="100"
                  r="75"
                  fill="none"
                  stroke="#E5E7EB"
                  strokeWidth="15"
                />
                {/* Score circle */}
                <circle
                  cx="100"
                  cy="100"
                  r="75"
                  fill="none"
                  stroke={getScoreColor()}
                  strokeWidth="15"
                  strokeDasharray={`${(score / maxScore) * 471.2} 471.2`}
                  strokeLinecap="round"
                  transform="rotate(-90 100 100)"
                />
                {/* Center content */}
                <text
                  x="100"
                  y="90"
                  textAnchor="middle"
                  className="text-5xl"
                  fill={getScoreColor()}
                  style={{ fontWeight: 700 }}
                >
                  {score}
                </text>
                <text
                  x="100"
                  y="115"
                  textAnchor="middle"
                  className="text-lg"
                  fill="#6F6F6F"
                >
                  / {maxScore}
                </text>
              </svg>
            </div>
            <div 
              className={`text-2xl mb-2 ${getScoreColorClass()}`}
            >
              {getScoreLabel()}
            </div>
            <p className="text-[#6F6F6F] text-sm">
              Votre score est meilleur que 68% des utilisateurs
            </p>
          </div>

          {/* Score range */}
          <div className="mt-6 space-y-2">
            <div className="flex items-center gap-2">
              <div className="flex-1 h-3 bg-gradient-to-r from-red-500 via-orange-500 via-yellow-500 to-green-500 rounded-full"></div>
            </div>
            <div className="flex justify-between text-xs text-[#6F6F6F]">
              <span>300</span>
              <span>500</span>
              <span>650</span>
              <span>800</span>
              <span>1000</span>
            </div>
          </div>
        </div>

        {/* Factors Breakdown */}
        <div className="mb-6">
          <h2 className="text-[#1A1A1A] mb-4">Facteurs Impactant Votre Score</h2>
          <div className="space-y-3">
            {factors.map((factor, index) => (
              <div key={index} className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-start gap-3 mb-2">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm"
                    style={{ backgroundColor: getFactorColor(factor.score) }}
                  >
                    {factor.weight}%
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#1A1A1A] mb-1">{factor.title}</h3>
                    <p className="text-[#6F6F6F] text-sm">{factor.description}</p>
                  </div>
                  <div className="text-right">
                    <div 
                      className="text-xl"
                      style={{ color: getFactorColor(factor.score) }}
                    >
                      {factor.score}
                    </div>
                    <div className="text-[#6F6F6F] text-xs">/100</div>
                  </div>
                </div>
                <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${factor.score}%`,
                      backgroundColor: getFactorColor(factor.score),
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button
            onClick={() => onNavigate('credit-score-history')}
            className="w-full bg-white border-2 border-[#009FE3] text-[#009FE3] rounded-lg py-4 hover:bg-[#009FE3] hover:text-white transition-colors flex items-center justify-center gap-2"
          >
            <TrendingUp className="w-5 h-5" />
            Voir Historique du Score
            <ChevronRight className="w-5 h-5" />
          </button>

          <button className="w-full bg-[#F05A28] text-white rounded-lg py-4 hover:bg-[#d94d20] transition-colors">
            Améliorer Mon Score
          </button>
        </div>

        {/* Info Card */}
        <div className="mt-6 bg-white rounded-xl p-5 shadow-sm">
          <h2 className="text-[#1A1A1A] mb-4">Comment améliorer votre score</h2>
          
          <div className="space-y-3">
            <div className="flex gap-3 p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl">💰</div>
              <div className="flex-1">
                <h3 className="text-sm text-[#1A1A1A] mb-1">Stabilisez vos revenus</h3>
                <p className="text-xs text-[#6F6F6F]">
                  Votre score prend en compte vos revenus variables détectés automatiquement par le système CIH.
                </p>
              </div>
            </div>

            <div className="flex gap-3 p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl">💳</div>
              <div className="flex-1">
                <h3 className="text-sm text-[#1A1A1A] mb-1">Réduisez vos crédits en cours</h3>
                <p className="text-xs text-[#6F6F6F]">
                  Un ratio d'endettement plus faible améliore significativement votre score
                </p>
              </div>
            </div>

            <div className="flex gap-3 p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl">📅</div>
              <div className="flex-1">
                <h3 className="text-sm text-[#1A1A1A] mb-1">Payez à temps</h3>
                <p className="text-xs text-[#6F6F6F]">
                  Aucun retard de paiement dans les 12 derniers mois
                </p>
              </div>
            </div>

            <div className="flex gap-3 p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl">💼</div>
              <div className="flex-1">
                <h3 className="text-sm text-[#1A1A1A] mb-1">Diversifiez vos revenus</h3>
                <p className="text-xs text-[#6F6F6F]">
                  Plusieurs sources de revenus stables augmentent votre crédibilité
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}