import { CreditCard, ArrowRightLeft, Smartphone, FileText, BarChart3, MessageCircle, Wallet, Gauge, Star, FileSignature, Lightbulb, TrendingUp, LineChart } from 'lucide-react';
import { Screen } from '../App';

interface DashboardProps {
  onNavigate: (screen: Screen) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const mainActions = [
    { icon: CreditCard, label: 'Mes Cartes', color: '#F05A28' },
    { icon: ArrowRightLeft, label: 'Effectuez un virement', color: '#F05A28' },
    { icon: Smartphone, label: 'Rechargez votre mobile', color: '#F05A28' },
    { icon: FileText, label: 'Consultez vos comptes', color: '#F05A28' },
    { icon: BarChart3, label: 'Relevés de comptes', color: '#F05A28' },
    { icon: MessageCircle, label: 'Contactez-nous', color: '#F05A28' },
  ];

  const smart360Features = [
    { icon: TrendingUp, label: 'Conseiller Financier', color: '#F05A28', screen: 'financial-advisor' as Screen },
    { icon: Wallet, label: 'Mes Portefeuilles IA', color: '#F05A28', screen: 'smart-wallets' as Screen },
    { icon: LineChart, label: 'Variation des Revenus', color: '#F05A28', screen: 'income-variation' as Screen },
    { icon: Gauge, label: 'Score de Stabilité', color: '#F05A28', screen: 'stability-score' as Screen },
    { icon: Star, label: 'Mon Score Crédit (1000)', color: '#F05A28', screen: 'credit-score' as Screen },
    { icon: FileSignature, label: 'Prêt Freelance', color: '#F05A28', screen: 'freelance-loan' as Screen },
    { icon: Lightbulb, label: 'Insights & Alertes', color: '#F05A28', screen: 'insights' as Screen },
  ];

  return (
    <div className="px-4 pb-8">
      {/* Greeting */}
      <div className="mt-8 mb-6">
        <h1 className="text-[#F05A28] mb-2">Bonjour M. ALAMI !</h1>
        <p className="text-[#1A1A1A] mb-1">Vous consultez le compte</p>
        <p className="text-[#009FE3] underline">011 780 0002141900117 57</p>
      </div>

      {/* Main Actions Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {mainActions.map((action, index) => (
          <button
            key={index}
            className="bg-white rounded-xl p-4 flex flex-col items-center justify-center gap-3 shadow-sm hover:shadow-md transition-shadow min-h-[120px]"
          >
            <div className="w-12 h-12 rounded-full bg-white border border-[#F05A28]/20 flex items-center justify-center">
              <action.icon className="w-6 h-6" style={{ color: action.color }} />
            </div>
            <span className="text-[#1A1A1A] text-center text-sm">{action.label}</span>
          </button>
        ))}
      </div>

      {/* CTA Button */}
      <button className="w-full border-2 border-[#F05A28] text-[#F05A28] rounded-lg py-3 mb-8 hover:bg-[#F05A28] hover:text-white transition-colors">
        DÉCOUVREZ NOS PRODUITS ET SERVICES
      </button>

      {/* Smart360 Section */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="h-1 w-12 bg-[#F05A28] rounded"></div>
          <h2 className="text-[#1A1A1A]">Smart360 Features</h2>
          <div className="flex-1 h-1 bg-[#F05A28]/20 rounded"></div>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          {smart360Features.map((feature, index) => (
            <button
              key={index}
              onClick={() => onNavigate(feature.screen)}
              className="bg-white rounded-xl p-4 flex flex-col items-center justify-center gap-3 shadow-sm hover:shadow-md transition-shadow min-h-[120px]"
            >
              <div className="w-12 h-12 rounded-full bg-white border border-[#F05A28]/20 flex items-center justify-center">
                <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
              </div>
              <span className="text-[#1A1A1A] text-center text-sm">{feature.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Smart360 Chatbot Button */}
      <button 
        onClick={() => onNavigate('chatbot')}
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#009FE3] rounded-full shadow-lg flex items-center justify-center hover:bg-[#0088c7] transition-colors"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </button>
    </div>
  );
}