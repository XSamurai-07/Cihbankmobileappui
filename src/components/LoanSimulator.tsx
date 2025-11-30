import { useState } from 'react';
import { ArrowLeft, Calculator, CheckCircle, AlertCircle } from 'lucide-react';
import { Screen } from '../App';

interface LoanSimulatorProps {
  onNavigate: (screen: Screen) => void;
}

export function LoanSimulator({ onNavigate }: LoanSimulatorProps) {
  const [amount, setAmount] = useState(100000);
  const [duration, setDuration] = useState(36);
  const [insurance, setInsurance] = useState(true);
  
  const creditScore = 720;
  const interestRate = 5.5; // Base rate
  const insuranceRate = 0.36; // Annual insurance rate
  
  // Calculate monthly payment
  const monthlyRate = interestRate / 100 / 12;
  const monthlyPayment = amount * (monthlyRate * Math.pow(1 + monthlyRate, duration)) / (Math.pow(1 + monthlyRate, duration) - 1);
  
  const monthlyInsurance = insurance ? (amount * insuranceRate / 100 / 12) : 0;
  const totalMonthly = monthlyPayment + monthlyInsurance;
  const totalAmount = totalMonthly * duration;
  const totalInterest = totalAmount - amount;
  
  // Eligibility based on credit score
  const getEligibility = () => {
    if (creditScore >= 800) return { 
      status: 'excellent', 
      text: 'Excellent - Taux préférentiel', 
      bgColor: '#ECFDF5',
      borderColor: '#10B981',
      iconColor: '#10B981',
      textColor: '#065F46'
    };
    if (creditScore >= 650) return { 
      status: 'good', 
      text: 'Bon - Demande pré-approuvée', 
      bgColor: '#EFF6FF',
      borderColor: '#009FE3',
      iconColor: '#009FE3',
      textColor: '#1E40AF'
    };
    if (creditScore >= 500) return { 
      status: 'medium', 
      text: 'Moyen - Conditions standard', 
      bgColor: '#FFFBEB',
      borderColor: '#F59E0B',
      iconColor: '#F59E0B',
      textColor: '#92400E'
    };
    if (creditScore >= 300) return { 
      status: 'low', 
      text: 'Faible - Garanties requises', 
      bgColor: '#FFF7ED',
      borderColor: '#F97316',
      iconColor: '#F97316',
      textColor: '#9A3412'
    };
    return { 
      status: 'very-low', 
      text: 'Très Faible - Amélioration requise', 
      bgColor: '#FEE2E2',
      borderColor: '#EF4444',
      iconColor: '#EF4444',
      textColor: '#991B1B'
    };
  };

  const eligibility = getEligibility();

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-8">
      <div className="bg-white px-4 py-4 mb-6 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('freelance-loan')}>
            <ArrowLeft className="w-6 h-6 text-[#009FE3]" />
          </button>
          <h1 className="text-[#1A1A1A]">Simulateur de Prêt</h1>
        </div>
      </div>

      <div className="px-4">
        {/* Credit Score Card */}
        <div 
          className="rounded-xl p-5 mb-6 border-2"
          style={{ 
            backgroundColor: eligibility.bgColor, 
            borderColor: eligibility.borderColor 
          }}
        >
          <div className="flex items-center gap-3">
            {eligibility.status === 'excellent' || eligibility.status === 'good' ? (
              <CheckCircle className="w-6 h-6" style={{ color: eligibility.iconColor }} />
            ) : (
              <AlertCircle className="w-6 h-6" style={{ color: eligibility.iconColor }} />
            )}
            <div>
              <div className="text-sm text-[#6F6F6F] mb-1">Votre Score de Crédit</div>
              <div className="text-2xl" style={{ color: eligibility.textColor }}>{creditScore} / 1000</div>
              <div className="text-sm mt-1" style={{ color: eligibility.textColor }}>{eligibility.text}</div>
            </div>
          </div>
        </div>

        {/* Loan Parameters */}
        <div className="bg-white rounded-xl p-5 mb-6 shadow-sm">
          <h2 className="text-[#1A1A1A] mb-5 flex items-center gap-2">
            <Calculator className="w-5 h-5 text-[#009FE3]" />
            Paramètres du Prêt
          </h2>
          
          {/* Amount Slider */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-3">
              <label className="text-[#6F6F6F]">Montant du prêt</label>
              <span className="text-2xl text-[#009FE3]">{amount.toLocaleString()} MAD</span>
            </div>
            <input
              type="range"
              min="10000"
              max="500000"
              step="5000"
              value={amount}
              onChange={(e) => setAmount(parseInt(e.target.value))}
              className="w-full"
              style={{ accentColor: '#009FE3' }}
            />
            <div className="flex justify-between text-xs text-[#6F6F6F] mt-2">
              <span>10,000 MAD</span>
              <span>500,000 MAD</span>
            </div>
          </div>

          {/* Duration Slider */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-3">
              <label className="text-[#6F6F6F]">Durée du prêt</label>
              <span className="text-2xl text-[#009FE3]">{duration} mois</span>
            </div>
            <input
              type="range"
              min="12"
              max="84"
              step="6"
              value={duration}
              onChange={(e) => setDuration(parseInt(e.target.value))}
              className="w-full"
              style={{ accentColor: '#009FE3' }}
            />
            <div className="flex justify-between text-xs text-[#6F6F6F] mt-2">
              <span>12 mois</span>
              <span>84 mois</span>
            </div>
          </div>

          {/* Insurance Toggle */}
          <div className="flex items-center justify-between p-4 bg-[#F5F7FA] rounded-lg">
            <div>
              <div className="text-[#1A1A1A] mb-1">Assurance crédit</div>
              <div className="text-sm text-[#6F6F6F]">
                {insuranceRate}% par an (+{monthlyInsurance.toFixed(2)} MAD/mois)
              </div>
            </div>
            <button
              onClick={() => setInsurance(!insurance)}
              className={`relative w-14 h-7 rounded-full transition-colors ${
                insurance ? 'bg-[#009FE3]' : 'bg-gray-300'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                  insurance ? 'translate-x-7' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="bg-gradient-to-r from-[#009FE3] to-[#0088c7] rounded-xl p-5 mb-6 text-white">
          <h2 className="mb-4">Résultats de la Simulation</h2>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-white/20">
              <span className="opacity-90">Mensualité</span>
              <span className="text-3xl">{totalMonthly.toFixed(2)} MAD</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="opacity-90 mb-1">Capital + Intérêts</div>
                <div className="text-xl">{monthlyPayment.toFixed(2)} MAD</div>
              </div>
              {insurance && (
                <div>
                  <div className="opacity-90 mb-1">Assurance</div>
                  <div className="text-xl">{monthlyInsurance.toFixed(2)} MAD</div>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-white/20">
              <div className="flex justify-between mb-2">
                <span className="opacity-90">Montant total à rembourser</span>
                <span className="text-xl">{totalAmount.toFixed(2)} MAD</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-90">Dont intérêts</span>
                <span className="text-xl">{totalInterest.toFixed(2)} MAD</span>
              </div>
            </div>
          </div>
        </div>

        {/* Loan Details */}
        <div className="bg-white rounded-xl p-5 mb-6 shadow-sm">
          <h3 className="text-[#1A1A1A] mb-4">Détails du Prêt</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-[#6F6F6F]">Taux d'intérêt annuel</span>
              <span className="text-[#1A1A1A]">{interestRate}%</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-[#6F6F6F]">TAEG</span>
              <span className="text-[#1A1A1A]">{(interestRate + (insurance ? insuranceRate : 0)).toFixed(2)}%</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-[#6F6F6F]">Frais de dossier</span>
              <span className="text-green-600">Gratuit</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-[#6F6F6F]">Remboursement anticipé</span>
              <span className="text-green-600">Sans pénalités</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button className="w-full bg-[#F05A28] text-white rounded-lg py-4 hover:bg-[#d94d20] transition-colors">
            Faire une Demande de Prêt
          </button>
          
          <button 
            onClick={() => onNavigate('credit-score')}
            className="w-full border-2 border-[#009FE3] text-[#009FE3] rounded-lg py-4 hover:bg-[#009FE3] hover:text-white transition-colors"
          >
            Améliorer Mon Score de Crédit
          </button>
        </div>

        {/* Info */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-[#6F6F6F]">
          <p className="mb-2">
            ⓘ Cette simulation est donnée à titre indicatif et ne constitue pas une offre de prêt.
          </p>
          <p>
            Les conditions définitives seront communiquées après étude de votre dossier.
          </p>
        </div>
      </div>
    </div>
  );
}