import { useState } from 'react';
import { ArrowLeft, Wallet, RefreshCw } from 'lucide-react';
import { Screen } from '../App';

interface ModifyPercentagesProps {
  onNavigate: (screen: Screen) => void;
}

export function ModifyPercentages({ onNavigate }: ModifyPercentagesProps) {
  const currentIncome = 18500; // Dynamic income for this month from bank data
  
  const [percentages, setPercentages] = useState({
    daily: 55,
    savings: 20,
    investment: 10,
    emergency: 15,
  });

  const [showConfirmation, setShowConfirmation] = useState(false);

  const wallets = [
    {
      id: 'daily',
      title: 'Dépenses Quotidiennes',
      percentage: percentages.daily,
      color: '#009FE3',
    },
    {
      id: 'savings',
      title: 'Épargne',
      percentage: percentages.savings,
      color: '#10B981',
    },
    {
      id: 'investment',
      title: 'Investissement',
      percentage: percentages.investment,
      color: '#8B5CF6',
    },
    {
      id: 'emergency',
      title: 'Fonds d\'Urgence',
      percentage: percentages.emergency,
      color: '#F59E0B',
    },
  ];

  const handlePercentageChange = (id: string, value: number) => {
    setPercentages({ ...percentages, [id]: value });
  };

  const totalPercentage = Object.values(percentages).reduce((sum, val) => sum + val, 0);

  const handleConfirm = () => {
    setShowConfirmation(false);
    // Show success message then navigate
    setTimeout(() => {
      onNavigate('smart-wallets');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-8">
      <div className="bg-white px-4 py-4 mb-6 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('smart-wallets')}>
            <ArrowLeft className="w-6 h-6 text-[#009FE3]" />
          </button>
          <h1 className="text-[#1A1A1A]">Modifier les Pourcentages</h1>
        </div>
      </div>

      <div className="px-4">
        {/* Current Income Banner */}
        <div className="bg-gradient-to-r from-[#009FE3] to-[#0088c7] rounded-xl p-5 mb-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <RefreshCw className="w-6 h-6" />
            <h2>Revenu du Mois</h2>
          </div>
          <div className="text-3xl mb-1">{currentIncome.toLocaleString()} MAD</div>
          <p className="text-sm opacity-90">Détecté automatiquement depuis votre compte CIH</p>
        </div>

        {/* Wallets with Sliders */}
        <div className="space-y-4 mb-6">
          {wallets.map((wallet) => {
            const amount = (currentIncome * wallet.percentage / 100).toFixed(2);
            
            return (
              <div key={wallet.id} className="bg-white rounded-xl p-5 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `${wallet.color}20` }}
                  >
                    <Wallet className="w-6 h-6" style={{ color: wallet.color }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#1A1A1A] mb-1">{wallet.title}</h3>
                    <div className="flex items-center gap-3">
                      <span className="text-2xl" style={{ color: wallet.color }}>
                        {wallet.percentage}%
                      </span>
                      <span className="text-[#6F6F6F]">→</span>
                      <span className="text-xl text-[#1A1A1A]">
                        {amount} MAD
                      </span>
                    </div>
                  </div>
                </div>

                {/* Slider */}
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={wallet.percentage}
                    onChange={(e) => handlePercentageChange(wallet.id, parseInt(e.target.value))}
                    className="w-full"
                    style={{ accentColor: wallet.color }}
                  />
                  <div className="flex justify-between text-xs text-[#6F6F6F]">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Total Validation */}
        <div className={`mb-6 p-4 rounded-xl border-2 ${
          totalPercentage === 100 
            ? 'bg-green-50 border-green-500' 
            : 'bg-red-50 border-red-500'
        }`}>
          <div className="flex items-center justify-between">
            <span className={totalPercentage === 100 ? 'text-green-900' : 'text-red-900'}>
              Total: {totalPercentage}%
            </span>
            <span className={totalPercentage === 100 ? 'text-green-700 text-sm' : 'text-red-700 text-sm'}>
              {totalPercentage === 100 ? '✓ Valide' : `Doit être égal à 100%`}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => setShowConfirmation(true)}
            disabled={totalPercentage !== 100}
            className="w-full bg-[#F05A28] text-white rounded-lg py-4 hover:bg-[#d94d20] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Valider les Nouveaux Pourcentages
          </button>
          
          <button
            onClick={() => onNavigate('smart-wallets')}
            className="w-full border-2 border-[#6F6F6F] text-[#6F6F6F] rounded-lg py-4 hover:bg-[#6F6F6F] hover:text-white transition-colors"
          >
            Annuler
          </button>
        </div>

        {/* Info */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-[#6F6F6F]">
          <p className="mb-2">
            ℹ️ Ces pourcentages seront appliqués automatiquement chaque mois
          </p>
          <p>
            Les montants s'ajusteront en fonction de vos revenus mensuels détectés par le système.
          </p>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
            <h2 className="text-[#1A1A1A] text-xl mb-4">Confirmer les Nouveaux Pourcentages</h2>
            <p className="text-[#6F6F6F] mb-6">
              Voulez-vous confirmer vos nouveaux pourcentages ? Ils seront appliqués dès maintenant et pour tous les mois à venir.
            </p>
            
            <div className="bg-[#F5F7FA] rounded-lg p-4 mb-6 space-y-2 text-sm">
              {wallets.map((wallet) => (
                <div key={wallet.id} className="flex justify-between">
                  <span className="text-[#6F6F6F]">{wallet.title}</span>
                  <span className="text-[#1A1A1A]" style={{ color: wallet.color }}>
                    {wallet.percentage}%
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <button
                onClick={handleConfirm}
                className="w-full bg-[#F05A28] text-white rounded-lg py-3 hover:bg-[#d94d20] transition-colors"
              >
                Oui, Confirmer
              </button>
              <button
                onClick={() => setShowConfirmation(false)}
                className="w-full border-2 border-[#6F6F6F] text-[#6F6F6F] rounded-lg py-3 hover:bg-[#6F6F6F] hover:text-white transition-colors"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
