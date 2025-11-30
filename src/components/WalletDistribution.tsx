import { useState } from 'react';
import { ArrowLeft, Wallet, Sparkles, Edit3, Check } from 'lucide-react';
import { Screen } from '../App';

interface WalletDistributionProps {
  data: any;
  onNavigate: (screen: Screen) => void;
}

export function WalletDistribution({ data, onNavigate }: WalletDistributionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [percentages, setPercentages] = useState({
    daily: 50,
    savings: 20,
    investment: 20,
    emergency: 10,
  });

  const totalIncome = 
    parseFloat(data?.primaryIncome || 0) + 
    parseFloat(data?.secondaryIncome || 0) +
    data?.additionalIncomes?.reduce((sum: number, val: string) => sum + parseFloat(val || 0), 0);

  const wallets = [
    {
      id: 'daily',
      title: 'Dépenses Quotidiennes',
      percentage: percentages.daily,
      amount: (totalIncome * percentages.daily / 100).toFixed(2),
      description: 'Pour vos dépenses courantes : loyer, courses, transport, factures',
      color: '#009FE3',
    },
    {
      id: 'savings',
      title: 'Épargne',
      percentage: percentages.savings,
      amount: (totalIncome * percentages.savings / 100).toFixed(2),
      description: 'Pour vos objectifs à court et moyen terme',
      color: '#10B981',
    },
    {
      id: 'investment',
      title: 'Investissement',
      percentage: percentages.investment,
      amount: (totalIncome * percentages.investment / 100).toFixed(2),
      description: 'Pour faire fructifier votre patrimoine sur le long terme',
      color: '#8B5CF6',
    },
    {
      id: 'emergency',
      title: 'Fonds d\'Urgence',
      percentage: percentages.emergency,
      amount: (totalIncome * percentages.emergency / 100).toFixed(2),
      description: 'Pour les imprévus et situations d\'urgence',
      color: '#F59E0B',
    },
  ];

  const handleAccept = () => {
    onNavigate('smart-wallets');
  };

  const handlePercentageChange = (id: string, value: number) => {
    setPercentages({ ...percentages, [id]: value });
  };

  const totalPercentage = Object.values(percentages).reduce((sum, val) => sum + val, 0);

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-8">
      <div className="bg-white px-4 py-4 mb-6 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('financial-advisor')}>
            <ArrowLeft className="w-6 h-6 text-[#009FE3]" />
          </button>
          <h1 className="text-[#1A1A1A]">Distribution IA</h1>
        </div>
      </div>

      <div className="px-4">
        {/* AI Recommendation Banner */}
        <div className="bg-gradient-to-r from-[#009FE3] to-[#0088c7] rounded-xl p-4 mb-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-6 h-6" />
            <span>Recommandation IA</span>
          </div>
          <p className="text-sm opacity-90">
            Basé sur votre profil financier, nous avons optimisé la distribution de vos revenus mensuels de {totalIncome.toFixed(2)} MAD
          </p>
        </div>

        {/* Wallets */}
        <div className="space-y-4 mb-6">
          {wallets.map((wallet) => (
            <div key={wallet.id} className="bg-white rounded-xl p-5 shadow-sm">
              <div className="flex items-start gap-3 mb-3">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${wallet.color}20` }}
                >
                  <Wallet className="w-6 h-6" style={{ color: wallet.color }} />
                </div>
                <div className="flex-1">
                  <h3 className="text-[#1A1A1A] mb-1">{wallet.title}</h3>
                  <p className="text-[#6F6F6F] text-sm">{wallet.description}</p>
                </div>
              </div>

              {isEditing ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={wallet.percentage}
                      onChange={(e) => handlePercentageChange(wallet.id, parseInt(e.target.value))}
                      className="flex-1"
                      style={{ accentColor: wallet.color }}
                    />
                    <span className="text-[#1A1A1A] min-w-[50px] text-right">{wallet.percentage}%</span>
                  </div>
                  <div className="text-right text-[#6F6F6F]">{wallet.amount} MAD</div>
                </div>
              ) : (
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-sm text-[#6F6F6F] mb-1">Recommandé</div>
                    <div className="text-2xl" style={{ color: wallet.color }}>{wallet.percentage}%</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-[#6F6F6F] mb-1">Montant</div>
                    <div className="text-xl text-[#1A1A1A]">{wallet.amount} MAD</div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {isEditing && (
          <div className={`mb-4 p-3 rounded-lg ${totalPercentage === 100 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            Total: {totalPercentage}% {totalPercentage !== 100 && '(Doit être égal à 100%)'}
          </div>
        )}

        {/* Actions */}
        {!isEditing ? (
          <div className="space-y-3">
            <button
              onClick={handleAccept}
              className="w-full bg-[#F05A28] text-white rounded-lg py-4 hover:bg-[#d94d20] transition-colors flex items-center justify-center gap-2"
            >
              <Check className="w-5 h-5" />
              Accepter les Pourcentages Recommandés
            </button>
            <button
              onClick={() => setIsEditing(true)}
              className="w-full border-2 border-[#009FE3] text-[#009FE3] rounded-lg py-4 hover:bg-[#009FE3] hover:text-white transition-colors flex items-center justify-center gap-2"
            >
              <Edit3 className="w-5 h-5" />
              Modifier les Pourcentages
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <button
              onClick={handleAccept}
              disabled={totalPercentage !== 100}
              className="w-full bg-[#F05A28] text-white rounded-lg py-4 hover:bg-[#d94d20] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Valider et Continuer
            </button>
            <button
              onClick={() => {
                setIsEditing(false);
                setPercentages({ daily: 50, savings: 20, investment: 20, emergency: 10 });
              }}
              className="w-full border-2 border-[#6F6F6F] text-[#6F6F6F] rounded-lg py-4 hover:bg-[#6F6F6F] hover:text-white transition-colors"
            >
              Annuler
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
