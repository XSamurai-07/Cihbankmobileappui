import { ArrowLeft, TrendingUp, TrendingDown, Calendar } from 'lucide-react';
import { Screen } from '../App';

interface WalletHistoryProps {
  onNavigate: (screen: Screen) => void;
}

export function WalletHistory({ onNavigate }: WalletHistoryProps) {
  const historyData = [
    {
      month: 'Novembre 2024',
      income: 18500,
      wallets: {
        daily: { percentage: 55, amount: 10175 },
        savings: { percentage: 20, amount: 3700 },
        investment: { percentage: 10, amount: 1850 },
        emergency: { percentage: 15, amount: 2775 },
      },
      variation: +15.6,
    },
    {
      month: 'Octobre 2024',
      income: 16000,
      wallets: {
        daily: { percentage: 55, amount: 8800 },
        savings: { percentage: 20, amount: 3200 },
        investment: { percentage: 10, amount: 1600 },
        emergency: { percentage: 15, amount: 2400 },
      },
      variation: -11.1,
    },
    {
      month: 'Septembre 2024',
      income: 18000,
      wallets: {
        daily: { percentage: 55, amount: 9900 },
        savings: { percentage: 20, amount: 3600 },
        investment: { percentage: 10, amount: 1800 },
        emergency: { percentage: 15, amount: 2700 },
      },
      variation: +12.5,
    },
    {
      month: 'Août 2024',
      income: 16000,
      wallets: {
        daily: { percentage: 55, amount: 8800 },
        savings: { percentage: 20, amount: 3200 },
        investment: { percentage: 10, amount: 1600 },
        emergency: { percentage: 15, amount: 2400 },
      },
      variation: 0,
    },
    {
      month: 'Juillet 2024',
      income: 16000,
      wallets: {
        daily: { percentage: 55, amount: 8800 },
        savings: { percentage: 20, amount: 3200 },
        investment: { percentage: 10, amount: 1600 },
        emergency: { percentage: 15, amount: 2400 },
      },
      variation: +6.7,
    },
    {
      month: 'Juin 2024',
      income: 15000,
      wallets: {
        daily: { percentage: 55, amount: 8250 },
        savings: { percentage: 20, amount: 3000 },
        investment: { percentage: 10, amount: 1500 },
        emergency: { percentage: 15, amount: 2250 },
      },
      variation: -16.7,
    },
  ];

  const walletNames = [
    { key: 'daily', label: 'Dépenses Quotidiennes', color: '#009FE3' },
    { key: 'savings', label: 'Épargne', color: '#10B981' },
    { key: 'investment', label: 'Investissement', color: '#8B5CF6' },
    { key: 'emergency', label: 'Fonds d\'Urgence', color: '#F59E0B' },
  ];

  const averageIncome = historyData.reduce((sum, d) => sum + d.income, 0) / historyData.length;
  const totalSaved = historyData.reduce((sum, d) => sum + d.wallets.savings.amount, 0);
  const totalInvested = historyData.reduce((sum, d) => sum + d.wallets.investment.amount, 0);

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-8">
      <div className="bg-white px-4 py-4 mb-6 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('smart-wallets')}>
            <ArrowLeft className="w-6 h-6 text-[#009FE3]" />
          </button>
          <h1 className="text-[#1A1A1A]">Historique des Portefeuilles</h1>
        </div>
      </div>

      <div className="px-4">
        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-xl p-4 text-center shadow-sm">
            <div className="text-sm text-[#6F6F6F] mb-1">Revenu Moyen</div>
            <div className="text-xl text-[#009FE3]">{averageIncome.toLocaleString()}</div>
            <div className="text-xs text-[#6F6F6F]">MAD/mois</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm">
            <div className="text-sm text-[#6F6F6F] mb-1">Total Épargné</div>
            <div className="text-xl text-[#10B981]">{totalSaved.toLocaleString()}</div>
            <div className="text-xs text-[#6F6F6F]">MAD</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm">
            <div className="text-sm text-[#6F6F6F] mb-1">Total Investi</div>
            <div className="text-xl text-[#8B5CF6]">{totalInvested.toLocaleString()}</div>
            <div className="text-xs text-[#6F6F6F]">MAD</div>
          </div>
        </div>

        {/* Monthly History */}
        <div className="space-y-4">
          <h2 className="text-[#1A1A1A]">Historique Mensuel</h2>
          
          {historyData.map((data, index) => (
            <div key={index} className="bg-white rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-[#009FE3]" />
                  <h3 className="text-[#1A1A1A]">{data.month}</h3>
                </div>
                <div className="text-right">
                  <div className="text-xl text-[#1A1A1A]">{data.income.toLocaleString()} MAD</div>
                  {data.variation !== 0 && (
                    <div className={`flex items-center gap-1 text-sm ${
                      data.variation > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {data.variation > 0 ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      <span>{Math.abs(data.variation).toFixed(1)}%</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Wallet Breakdown */}
              <div className="space-y-3 pt-3 border-t border-gray-100">
                {walletNames.map((wallet) => {
                  const walletData = data.wallets[wallet.key as keyof typeof data.wallets];
                  return (
                    <div key={wallet.key} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: wallet.color }}
                        />
                        <span className="text-sm text-[#6F6F6F]">{wallet.label}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm" style={{ color: wallet.color }}>
                          {walletData.percentage}%
                        </span>
                        <span className="text-sm text-[#1A1A1A] min-w-[100px] text-right">
                          {walletData.amount.toLocaleString()} MAD
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Info Card */}
        <div className="mt-6 bg-gradient-to-r from-[#009FE3] to-[#0088c7] rounded-xl p-5 text-white">
          <h3 className="mb-3">Système Automatique</h3>
          <p className="text-sm opacity-90 mb-3">
            Vos revenus sont détectés automatiquement chaque mois depuis vos mouvements bancaires CIH.
          </p>
          <p className="text-sm opacity-90">
            Les montants distribués changent en fonction de vos revenus, mais vos pourcentages restent fixes (sauf si vous les modifiez manuellement).
          </p>
        </div>
      </div>
    </div>
  );
}
