import { ArrowLeft, TrendingUp, TrendingDown } from 'lucide-react';
import { Screen } from '../App';

interface CreditScoreHistoryProps {
  onNavigate: (screen: Screen) => void;
}

export function CreditScoreHistory({ onNavigate }: CreditScoreHistoryProps) {
  const historyData = [
    { month: 'Jan', score: 680, change: 0 },
    { month: 'Fév', score: 690, change: 10 },
    { month: 'Mar', score: 685, change: -5 },
    { month: 'Avr', score: 695, change: 10 },
    { month: 'Mai', score: 705, change: 10 },
    { month: 'Jun', score: 710, change: 5 },
    { month: 'Jul', score: 715, change: 5 },
    { month: 'Aoû', score: 710, change: -5 },
    { month: 'Sep', score: 718, change: 8 },
    { month: 'Oct', score: 720, change: 2 },
    { month: 'Nov', score: 720, change: 0 },
  ];

  const events = [
    { month: 'Fév', type: 'positive', text: 'Paiement crédit auto en avance' },
    { month: 'Mar', type: 'negative', text: 'Utilisation élevée carte de crédit' },
    { month: 'Mai', type: 'positive', text: 'Nouveau crédit immobilier approuvé' },
    { month: 'Sep', type: 'positive', text: 'Réduction dette totale de 15%' },
  ];

  const maxScore = Math.max(...historyData.map(d => d.score));
  const minScore = Math.min(...historyData.map(d => d.score));
  const range = maxScore - minScore;

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-8">
      <div className="bg-white px-4 py-4 mb-6 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('credit-score')}>
            <ArrowLeft className="w-6 h-6 text-[#009FE3]" />
          </button>
          <h1 className="text-[#1A1A1A]">Historique du Score</h1>
        </div>
      </div>

      <div className="px-4">
        {/* Current Score */}
        <div className="bg-gradient-to-r from-[#009FE3] to-[#0088c7] rounded-xl p-5 mb-6 text-white">
          <div className="text-sm opacity-90 mb-1">Score Actuel</div>
          <div className="flex items-end gap-4">
            <div className="text-5xl">720</div>
            <div className="flex items-center gap-1 text-green-300 mb-2">
              <TrendingUp className="w-5 h-5" />
              <span>+40 depuis Jan</span>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white rounded-xl p-5 mb-6 shadow-sm">
          <h2 className="text-[#1A1A1A] mb-4">Évolution sur 11 mois</h2>
          
          <div className="relative h-64 mb-4">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-[#6F6F6F] pr-2">
              <span>{maxScore + 10}</span>
              <span>{Math.round((maxScore + minScore) / 2)}</span>
              <span>{minScore - 10}</span>
            </div>

            {/* Chart area */}
            <div className="ml-10 h-full relative">
              {/* Grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="border-t border-gray-200"></div>
                ))}
              </div>

              {/* Line chart */}
              <svg className="absolute inset-0 w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#009FE3" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#009FE3" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Area */}
                <path
                  d={historyData.map((d, i) => {
                    const x = (i / (historyData.length - 1)) * 100;
                    const y = ((maxScore + 10 - d.score) / (maxScore - minScore + 20)) * 100;
                    return `${i === 0 ? 'M' : 'L'} ${x}% ${y}%`;
                  }).join(' ') + ` L 100% 100% L 0% 100% Z`}
                  fill="url(#scoreGradient)"
                />

                {/* Line */}
                <path
                  d={historyData.map((d, i) => {
                    const x = (i / (historyData.length - 1)) * 100;
                    const y = ((maxScore + 10 - d.score) / (maxScore - minScore + 20)) * 100;
                    return `${i === 0 ? 'M' : 'L'} ${x}% ${y}%`;
                  }).join(' ')}
                  fill="none"
                  stroke="#009FE3"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Points */}
                {historyData.map((d, i) => {
                  const x = (i / (historyData.length - 1)) * 100;
                  const y = ((maxScore + 10 - d.score) / (maxScore - minScore + 20)) * 100;
                  return (
                    <circle
                      key={i}
                      cx={`${x}%`}
                      cy={`${y}%`}
                      r="4"
                      fill="white"
                      stroke="#009FE3"
                      strokeWidth="2"
                    />
                  );
                })}
              </svg>
            </div>
          </div>

          {/* X-axis labels */}
          <div className="ml-10 flex justify-between text-xs text-[#6F6F6F]">
            {historyData.map((d, i) => (
              i % 2 === 0 && <span key={i}>{d.month}</span>
            ))}
          </div>
        </div>

        {/* Events Timeline */}
        <div className="bg-white rounded-xl p-5 mb-6 shadow-sm">
          <h2 className="text-[#1A1A1A] mb-4">Événements Marquants</h2>
          <div className="space-y-4">
            {events.map((event, index) => (
              <div key={index} className="flex gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  event.type === 'positive' ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  {event.type === 'positive' ? (
                    <TrendingUp className="w-5 h-5 text-green-600" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-red-600" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="text-[#6F6F6F] text-xs mb-1">{event.month} 2024</div>
                  <div className="text-[#1A1A1A] text-sm">{event.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Changes */}
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <h2 className="text-[#1A1A1A] mb-4">Changements Mensuels</h2>
          <div className="space-y-2">
            {historyData.slice().reverse().slice(0, 6).map((data, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <span className="text-[#6F6F6F]">{data.month} 2024</span>
                <div className="flex items-center gap-3">
                  <span className="text-[#1A1A1A]">{data.score}</span>
                  {data.change !== 0 && (
                    <span className={`flex items-center gap-1 text-sm ${
                      data.change > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {data.change > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      {Math.abs(data.change)}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
