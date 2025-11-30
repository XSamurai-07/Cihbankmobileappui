import { ArrowLeft, TrendingUp, TrendingDown, Calendar, BarChart3 } from 'lucide-react';
import { Screen } from '../App';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface IncomeVariationProps {
  onNavigate: (screen: Screen) => void;
}

export function IncomeVariation({ onNavigate }: IncomeVariationProps) {
  // Auto-detected income data from CIH account
  const incomeData = [
    { month: 'Juin', income: 15000, type: 'Salaire + Freelance' },
    { month: 'Juil', income: 16000, type: 'Salaire + Freelance' },
    { month: 'Août', income: 16000, type: 'Salaire uniquement' },
    { month: 'Sept', income: 18000, type: 'Salaire + Bonus' },
    { month: 'Oct', income: 16000, type: 'Salaire uniquement' },
    { month: 'Nov', income: 18500, type: 'Salaire + Freelance' },
  ];

  const totalIncome = incomeData.reduce((sum, d) => sum + d.income, 0);
  const averageIncome = totalIncome / incomeData.length;
  const highestIncome = Math.max(...incomeData.map(d => d.income));
  const lowestIncome = Math.min(...incomeData.map(d => d.income));
  const currentIncome = incomeData[incomeData.length - 1].income;
  
  const highestMonths = incomeData.filter(d => d.income === highestIncome).length;
  const lowestMonths = incomeData.filter(d => d.income === lowestIncome).length;
  
  const variation = ((currentIncome - averageIncome) / averageIncome * 100).toFixed(1);

  // Auto-detected income sources
  const incomeSources = [
    { 
      name: 'Salaire Mensuel', 
      amount: 14000, 
      frequency: 'Mensuel',
      color: '#009FE3',
      detected: '6 mois consécutifs'
    },
    { 
      name: 'Freelance / Projets', 
      amount: 2500, 
      frequency: 'Variable',
      color: '#8B5CF6',
      detected: '3 mois sur 6'
    },
    { 
      name: 'Bonus / Primes', 
      amount: 2000, 
      frequency: 'Occasionnel',
      color: '#10B981',
      detected: '1 mois (septembre)'
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-8">
      <div className="bg-white px-4 py-4 mb-6 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('dashboard')}>
            <ArrowLeft className="w-6 h-6 text-[#009FE3]" />
          </button>
          <h1 className="text-[#1A1A1A]">Variation des Revenus</h1>
        </div>
      </div>

      <div className="px-4">
        {/* Auto-Detection Banner */}
        <div className="bg-gradient-to-r from-[#009FE3] to-[#0088c7] rounded-xl p-5 mb-6 text-white">
          <div className="flex items-center gap-3 mb-3">
            <BarChart3 className="w-6 h-6" />
            <h2>Détection Automatique</h2>
          </div>
          <p className="text-sm opacity-90 mb-2">
            Vos revenus sont mis à jour automatiquement chaque mois depuis votre compte CIH.
          </p>
          <p className="text-sm opacity-90">
            Aucune saisie manuelle requise — Le système analyse vos transactions bancaires.
          </p>
        </div>

        {/* Current Income */}
        <div className="bg-white rounded-xl p-5 mb-6 shadow-sm">
          <div className="text-sm text-[#6F6F6F] mb-2">Revenu du Mois Actuel</div>
          <div className="text-4xl text-[#009FE3] mb-2">{currentIncome.toLocaleString()} MAD</div>
          <div className="flex items-center gap-2">
            {parseFloat(variation) >= 0 ? (
              <>
                <TrendingUp className="w-5 h-5 text-green-600" />
                <span className="text-green-600">+{variation}% vs moyenne</span>
              </>
            ) : (
              <>
                <TrendingDown className="w-5 h-5 text-red-600" />
                <span className="text-red-600">{variation}% vs moyenne</span>
              </>
            )}
          </div>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="text-sm text-[#6F6F6F] mb-1">Revenu Moyen</div>
            <div className="text-2xl text-[#1A1A1A]">{averageIncome.toLocaleString()}</div>
            <div className="text-xs text-[#6F6F6F] mt-1">MAD/mois</div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="text-sm text-[#6F6F6F] mb-1">Total 6 Mois</div>
            <div className="text-2xl text-[#1A1A1A]">{totalIncome.toLocaleString()}</div>
            <div className="text-xs text-[#6F6F6F] mt-1">MAD</div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="text-sm text-[#6F6F6F] mb-1">Plus Haut</div>
            <div className="text-2xl text-green-600">{highestIncome.toLocaleString()}</div>
            <div className="text-xs text-[#6F6F6F] mt-1">{highestMonths} mois</div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="text-sm text-[#6F6F6F] mb-1">Plus Bas</div>
            <div className="text-2xl text-orange-600">{lowestIncome.toLocaleString()}</div>
            <div className="text-xs text-[#6F6F6F] mt-1">{lowestMonths} mois</div>
          </div>
        </div>

        {/* Income Chart */}
        <div className="bg-white rounded-xl p-5 mb-6 shadow-sm">
          <h2 className="text-[#1A1A1A] mb-4">Évolution sur 6 Mois</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={incomeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis 
                dataKey="month" 
                tick={{ fill: '#6F6F6F', fontSize: 12 }}
              />
              <YAxis 
                tick={{ fill: '#6F6F6F', fontSize: 12 }}
                tickFormatter={(value) => `${(value / 1000)}k`}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px'
                }}
                formatter={(value: any) => [`${value.toLocaleString()} MAD`, 'Revenu']}
              />
              <Line 
                type="monotone" 
                dataKey="income" 
                stroke="#009FE3" 
                strokeWidth={3}
                dot={{ fill: '#009FE3', r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-xs text-center text-[#6F6F6F] mt-3">
            Données importées automatiquement de votre compte CIH
          </p>
        </div>

        {/* Income Sources - Auto-Detected */}
        <div className="bg-white rounded-xl p-5 mb-6 shadow-sm">
          <h2 className="text-[#1A1A1A] mb-4">Sources de Revenus Détectées</h2>
          <div className="space-y-4">
            {incomeSources.map((source, index) => (
              <div key={index} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: source.color }}
                      />
                      <h3 className="text-[#1A1A1A]">{source.name}</h3>
                    </div>
                    <div className="text-sm text-[#6F6F6F] mb-1">{source.frequency}</div>
                    <div className="text-xs text-[#009FE3]">
                      ✓ {source.detected}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl text-[#1A1A1A]">{source.amount.toLocaleString()}</div>
                    <div className="text-xs text-[#6F6F6F]">MAD/mois</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Details */}
        <div className="bg-white rounded-xl p-5 mb-6 shadow-sm">
          <h2 className="text-[#1A1A1A] mb-4">Détails Mensuels</h2>
          <div className="space-y-3">
            {incomeData.map((data, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-[#F5F7FA] rounded-lg">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-[#009FE3]" />
                  <div>
                    <div className="text-[#1A1A1A]">{data.month} 2024</div>
                    <div className="text-sm text-[#6F6F6F]">{data.type}</div>
                  </div>
                </div>
                <div className="text-xl text-[#009FE3]">{data.income.toLocaleString()} MAD</div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Card */}
        <div className="bg-blue-50 rounded-xl p-4 text-sm text-[#6F6F6F]">
          <p className="mb-2">
            ℹ️ <span className="text-[#1A1A1A]">Mise à jour automatique</span>
          </p>
          <p>
            Chaque mois, le système CIH analyse automatiquement vos dépôts bancaires, 
            transferts reçus, salaires et revenus freelance pour calculer votre revenu total.
          </p>
        </div>
      </div>
    </div>
  );
}
