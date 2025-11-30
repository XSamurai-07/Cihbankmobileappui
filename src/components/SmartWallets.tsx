import { ArrowLeft, Wallet, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { Screen } from '../App';

interface SmartWalletsProps {
  onNavigate: (screen: Screen) => void;
}

export function SmartWallets({ onNavigate }: SmartWalletsProps) {
  const currentIncome = 18500; // This month's income (changed from previous 16000)
  const previousIncome = 16000;
  const incomeChange = ((currentIncome - previousIncome) / previousIncome * 100).toFixed(1);

  const wallets = [
    {
      title: 'Dépenses Quotidiennes',
      budget: 10175, // 55% of 18500
      spent: 7850,
      color: '#009FE3',
      percentage: 55,
      transactions: [
        { name: 'Marjane', amount: -450, date: '28 Nov' },
        { name: 'Shell', amount: -200, date: '27 Nov' },
        { name: 'Inwi', amount: -100, date: '26 Nov' },
      ],
    },
    {
      title: 'Épargne',
      budget: 3700, // 20% of 18500
      spent: 3700,
      color: '#10B981',
      percentage: 20,
      transactions: [
        { name: 'Transfert automatique', amount: -2000, date: '01 Nov' },
        { name: 'Transfert automatique', amount: -1700, date: '15 Nov' },
      ],
    },
    {
      title: 'Investissement',
      budget: 1850, // 10% of 18500
      spent: 1500,
      color: '#8B5CF6',
      percentage: 10,
      transactions: [
        { name: 'Actions BMCE', amount: -1000, date: '05 Nov' },
        { name: 'Fonds commun', amount: -500, date: '10 Nov' },
      ],
    },
    {
      title: 'Fonds d\'Urgence',
      budget: 2775, // 15% of 18500
      spent: 0,
      color: '#F59E0B',
      percentage: 15,
      transactions: [],
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-8">
      <div className="bg-white px-4 py-4 mb-6 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('dashboard')}>
            <ArrowLeft className="w-6 h-6 text-[#009FE3]" />
          </button>
          <h1 className="text-[#1A1A1A]">Mes Portefeuilles IA</h1>
        </div>
      </div>

      <div className="px-4 space-y-4">
        {/* Income Update Banner */}
        <div className="bg-gradient-to-r from-[#009FE3] to-[#0088c7] rounded-xl p-4 text-white">
          <div className="flex items-start gap-3">
            <TrendingUp className="w-6 h-6 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="mb-1">Revenus Mis à Jour</h3>
              <p className="text-sm opacity-90 mb-2">
                Vos revenus ont changé ce mois-ci ({incomeChange > '0' ? '+' : ''}{incomeChange}%). 
                Vos portefeuilles IA ont été mis à jour automatiquement.
              </p>
              <div className="flex items-center gap-4 text-sm">
                <div>
                  <span className="opacity-75">Précédent : </span>
                  <span>{previousIncome.toLocaleString()} MAD</span>
                </div>
                <div>
                  <span className="opacity-75">Actuel : </span>
                  <span className="text-lg">{currentIncome.toLocaleString()} MAD</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => onNavigate('modify-percentages')}
            className="bg-white border-2 border-[#F05A28] text-[#F05A28] rounded-lg py-3 hover:bg-[#F05A28] hover:text-white transition-colors text-sm"
          >
            Modifier les %
          </button>
          <button
            onClick={() => onNavigate('wallet-history')}
            className="bg-white border-2 border-[#009FE3] text-[#009FE3] rounded-lg py-3 hover:bg-[#009FE3] hover:text-white transition-colors text-sm"
          >
            Voir l'historique
          </button>
        </div>

        {wallets.map((wallet, index) => {
          const percentage = (wallet.spent / wallet.budget) * 100;
          const remaining = wallet.budget - wallet.spent;
          const isOverspent = percentage > 100;
          const isNearLimit = percentage > 80 && percentage <= 100;

          return (
            <div key={index} className="bg-white rounded-xl p-5 shadow-sm">
              <div className="flex items-start gap-3 mb-4">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${wallet.color}20` }}
                >
                  <Wallet className="w-6 h-6" style={{ color: wallet.color }} />
                </div>
                <div className="flex-1">
                  <h3 className="text-[#1A1A1A] mb-1">{wallet.title}</h3>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-[#6F6F6F]">{wallet.spent.toLocaleString()} MAD</span>
                    <span className="text-[#6F6F6F]">/</span>
                    <span className="text-[#1A1A1A]">{wallet.budget.toLocaleString()} MAD</span>
                  </div>
                </div>
                {isOverspent && <AlertCircle className="w-5 h-5 text-red-500" />}
                {!isOverspent && remaining > 0 && (
                  <div className="text-right">
                    <div className="text-sm text-[#6F6F6F]">Reste</div>
                    <div className="text-[#10B981]">{remaining.toLocaleString()} MAD</div>
                  </div>
                )}
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${Math.min(percentage, 100)}%`,
                      backgroundColor: isOverspent ? '#EF4444' : isNearLimit ? '#F59E0B' : wallet.color,
                    }}
                  />
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-sm text-[#6F6F6F]">{percentage.toFixed(1)}% utilisé</span>
                  {isOverspent && (
                    <span className="text-sm text-red-500 flex items-center gap-1">
                      <TrendingDown className="w-4 h-4" />
                      Dépassement
                    </span>
                  )}
                  {!isOverspent && percentage < 50 && (
                    <span className="text-sm text-green-500 flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      Bon rythme
                    </span>
                  )}
                </div>
              </div>

              {/* Transactions */}
              {wallet.transactions.length > 0 && (
                <div className="border-t border-gray-100 pt-3">
                  <div className="text-sm text-[#6F6F6F] mb-2">Dernières transactions</div>
                  <div className="space-y-2">
                    {wallet.transactions.map((transaction, idx) => (
                      <div key={idx} className="flex justify-between items-center">
                        <div>
                          <div className="text-[#1A1A1A] text-sm">{transaction.name}</div>
                          <div className="text-[#6F6F6F] text-xs">{transaction.date}</div>
                        </div>
                        <div className="text-[#1A1A1A]">{transaction.amount.toLocaleString()} MAD</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {wallet.transactions.length === 0 && (
                <div className="text-center py-4 text-[#6F6F6F] text-sm">
                  Aucune transaction ce mois-ci
                </div>
              )}
            </div>
          );
        })}

        {/* Summary Card */}
        <div className="bg-gradient-to-r from-[#009FE3] to-[#0088c7] rounded-xl p-5 text-white">
          <h3 className="mb-4">Résumé du Mois</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm opacity-90 mb-1">Total Dépensé</div>
              <div className="text-2xl">15,350 MAD</div>
            </div>
            <div>
              <div className="text-sm opacity-90 mb-1">Budget Total</div>
              <div className="text-2xl">20,000 MAD</div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-white/20">
            <div className="flex justify-between items-center">
              <span className="text-sm">Taux d'épargne</span>
              <span className="text-xl">23.25%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}