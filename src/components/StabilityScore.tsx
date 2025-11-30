import { ArrowLeft, TrendingUp, TrendingDown, Check, X } from 'lucide-react';
import { Screen } from '../App';

interface StabilityScoreProps {
  onNavigate: (screen: Screen) => void;
}

export function StabilityScore({ onNavigate }: StabilityScoreProps) {
  const score = 72;
  
  const indicators = [
    {
      title: 'Stabilité du Revenu',
      score: 85,
      status: 'excellent',
      description: 'Vos revenus sont stables avec peu de variations',
      trend: 'up',
    },
    {
      title: 'Discipline des Dépenses',
      score: 68,
      status: 'good',
      description: 'Respectez généralement votre budget mensuel',
      trend: 'up',
    },
    {
      title: 'Comportement d\'Épargne',
      score: 75,
      status: 'good',
      description: 'Épargne régulière et cohérente',
      trend: 'up',
    },
    {
      title: 'Couverture d\'Urgence',
      score: 60,
      status: 'warning',
      description: 'Fonds d\'urgence à renforcer (3 mois recommandés)',
      trend: 'down',
    },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#10B981';
    if (score >= 60) return '#F59E0B';
    return '#EF4444';
  };

  const getStatusIcon = (status: string, trend: string) => {
    if (status === 'excellent') return <Check className="w-5 h-5 text-green-500" />;
    if (status === 'warning') return <X className="w-5 h-5 text-orange-500" />;
    if (trend === 'up') return <TrendingUp className="w-5 h-5 text-green-500" />;
    return <TrendingDown className="w-5 h-5 text-red-500" />;
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-8">
      <div className="bg-white px-4 py-4 mb-6 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('dashboard')}>
            <ArrowLeft className="w-6 h-6 text-[#009FE3]" />
          </button>
          <h1 className="text-[#1A1A1A]">Score de Stabilité</h1>
        </div>
      </div>

      <div className="px-4">
        {/* Score Gauge */}
        <div className="bg-white rounded-xl p-6 mb-6 shadow-sm">
          <div className="text-center mb-6">
            <div className="text-[#6F6F6F] mb-2">Votre Score de Stabilité</div>
            <div className="relative inline-block">
              <svg className="w-48 h-48" viewBox="0 0 200 200">
                {/* Background circle */}
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  fill="none"
                  stroke="#E5E7EB"
                  strokeWidth="20"
                />
                {/* Score circle */}
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  fill="none"
                  stroke={getScoreColor(score)}
                  strokeWidth="20"
                  strokeDasharray={`${(score / 100) * 502.4} 502.4`}
                  strokeLinecap="round"
                  transform="rotate(-90 100 100)"
                />
                {/* Center text */}
                <text
                  x="100"
                  y="100"
                  textAnchor="middle"
                  dy="0.3em"
                  className="text-5xl"
                  fill={getScoreColor(score)}
                  style={{ fontWeight: 700 }}
                >
                  {score}
                </text>
                <text
                  x="100"
                  y="130"
                  textAnchor="middle"
                  className="text-sm"
                  fill="#6F6F6F"
                >
                  / 100
                </text>
              </svg>
            </div>
          </div>

          {/* Color zones legend */}
          <div className="grid grid-cols-3 gap-2 text-center text-sm">
            <div>
              <div className="w-full h-2 bg-red-500 rounded mb-1"></div>
              <span className="text-[#6F6F6F]">0-59</span>
            </div>
            <div>
              <div className="w-full h-2 bg-orange-500 rounded mb-1"></div>
              <span className="text-[#6F6F6F]">60-79</span>
            </div>
            <div>
              <div className="w-full h-2 bg-green-500 rounded mb-1"></div>
              <span className="text-[#6F6F6F]">80-100</span>
            </div>
          </div>
        </div>

        {/* Indicators */}
        <div className="space-y-4 mb-6">
          <h2 className="text-[#1A1A1A]">Détails des Indicateurs</h2>
          
          {indicators.map((indicator, index) => (
            <div key={index} className="bg-white rounded-xl p-5 shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-[#1A1A1A]">{indicator.title}</h3>
                    {getStatusIcon(indicator.status, indicator.trend)}
                  </div>
                  <p className="text-[#6F6F6F] text-sm">{indicator.description}</p>
                </div>
                <div className="text-right">
                  <div 
                    className="text-2xl"
                    style={{ color: getScoreColor(indicator.score) }}
                  >
                    {indicator.score}
                  </div>
                  <div className="text-[#6F6F6F] text-sm">/100</div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${indicator.score}%`,
                    backgroundColor: getScoreColor(indicator.score),
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Recommendations */}
        <div className="bg-gradient-to-r from-[#009FE3] to-[#0088c7] rounded-xl p-5 text-white">
          <h3 className="mb-3">Recommandations</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <span className="mt-0.5">•</span>
              <span>Augmentez votre fonds d'urgence à 3-6 mois de dépenses</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5">•</span>
              <span>Maintenez votre discipline d'épargne mensuelle</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5">•</span>
              <span>Diversifiez vos sources de revenus si possible</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
