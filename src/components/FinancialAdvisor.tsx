import { useState } from 'react';
import { ArrowLeft, Plus, Trash2, CheckCircle, TrendingUp } from 'lucide-react';
import { Screen } from '../App';

interface FinancialAdvisorProps {
  onNavigate: (screen: Screen) => void;
  onComplete: (data: any) => void;
}

export function FinancialAdvisor({ onNavigate, onComplete }: FinancialAdvisorProps) {
  const [step, setStep] = useState(1);
  
  // Auto-detected income data from CIH account
  const autoDetectedIncome = {
    primaryIncome: 14000,
    secondaryIncome: 2500,
    additionalIncomes: [2000],
    totalIncome: 18500,
    averageIncome: 16333,
    highestIncome: 18500,
    lowestIncome: 15000,
    lowMonths: 1,
    highMonths: 2,
  };
  
  const [formData, setFormData] = useState({
    primaryIncome: autoDetectedIncome.primaryIncome.toString(),
    secondaryIncome: autoDetectedIncome.secondaryIncome.toString(),
    additionalIncomes: autoDetectedIncome.additionalIncomes.map(i => i.toString()),
    rent: '',
    transport: '',
    groceries: '',
    internet: '',
    subscriptions: '',
    credits: '',
    family: '',
    other: '',
    highestIncome: autoDetectedIncome.highestIncome.toString(),
    lowestIncome: autoDetectedIncome.lowestIncome.toString(),
    lowMonths: autoDetectedIncome.lowMonths.toString(),
    highMonths: autoDetectedIncome.highMonths.toString(),
    savingGoal: '',
    savingAmount: '',
    riskTolerance: 50,
    investmentHorizon: 50,
  });

  const addIncome = () => {
    setFormData({
      ...formData,
      additionalIncomes: [...formData.additionalIncomes, '']
    });
  };

  const removeIncome = (index: number) => {
    setFormData({
      ...formData,
      additionalIncomes: formData.additionalIncomes.filter((_, i) => i !== index)
    });
  };

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    } else {
      onComplete(formData);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <h2 className="text-[#1A1A1A] mb-4">Revenus</h2>
            
            {/* Auto-Detection Banner */}
            <div className="bg-gradient-to-r from-[#009FE3] to-[#0088c7] rounded-xl p-4 mb-4 text-white">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle className="w-5 h-5" />
                <h3 className="text-sm">Détection Automatique Activée</h3>
              </div>
              <p className="text-xs opacity-90">
                Vos revenus sont importés automatiquement depuis votre compte CIH. 
                Aucune saisie manuelle requise.
              </p>
            </div>
            
            {/* Auto-filled Primary Income */}
            <div>
              <label className="block text-[#6F6F6F] text-sm mb-2">Revenu principal (MAD)</label>
              <div className="relative">
                <input
                  type="number"
                  value={formData.primaryIncome}
                  readOnly
                  className="w-full border border-[#009FE3] bg-[#F0F9FF] rounded-lg px-4 py-3 text-[#1A1A1A] cursor-not-allowed"
                  placeholder="Ex: 15000"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#10B981]" />
                  <span className="text-xs text-[#009FE3]">Auto-rempli</span>
                </div>
              </div>
              <p className="text-xs text-[#6F6F6F] mt-1">
                ✓ Salaire mensuel détecté automatiquement
              </p>
            </div>

            {/* Auto-filled Secondary Income */}
            <div>
              <label className="block text-[#6F6F6F] text-sm mb-2">Revenu secondaire (MAD)</label>
              <div className="relative">
                <input
                  type="number"
                  value={formData.secondaryIncome}
                  readOnly
                  className="w-full border border-[#009FE3] bg-[#F0F9FF] rounded-lg px-4 py-3 text-[#1A1A1A] cursor-not-allowed"
                  placeholder="Ex: 5000"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#10B981]" />
                  <span className="text-xs text-[#009FE3]">Auto-rempli</span>
                </div>
              </div>
              <p className="text-xs text-[#6F6F6F] mt-1">
                ✓ Revenus freelance/projets détectés
              </p>
            </div>

            {/* Auto-filled Additional Incomes */}
            {formData.additionalIncomes.map((income, index) => (
              <div key={index}>
                <label className="block text-[#6F6F6F] text-sm mb-2">
                  Revenu additionnel {index + 1} (MAD)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={income}
                    readOnly
                    className="w-full border border-[#009FE3] bg-[#F0F9FF] rounded-lg px-4 py-3 text-[#1A1A1A] cursor-not-allowed"
                    placeholder="Revenu additionnel"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#10B981]" />
                    <span className="text-xs text-[#009FE3]">Auto-rempli</span>
                  </div>
                </div>
                <p className="text-xs text-[#6F6F6F] mt-1">
                  ✓ Bonus/primes détecté(s) automatiquement
                </p>
              </div>
            ))}

            {/* Total Income Summary */}
            <div className="bg-white border-2 border-[#009FE3] rounded-xl p-4 mt-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-[#6F6F6F] mb-1">Revenu Total (ce mois)</div>
                  <div className="text-3xl text-[#009FE3]">
                    {autoDetectedIncome.totalIncome.toLocaleString()} MAD
                  </div>
                </div>
                <TrendingUp className="w-8 h-8 text-[#10B981]" />
              </div>
              <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-[#6F6F6F]">
                Moyenne 6 mois : {autoDetectedIncome.averageIncome.toLocaleString()} MAD
              </div>
            </div>

            {/* View Income Variation Link */}
            <button
              onClick={() => onNavigate('income-variation')}
              className="w-full border-2 border-[#009FE3] text-[#009FE3] rounded-lg py-3 hover:bg-[#009FE3] hover:text-white transition-colors text-sm"
            >
              Voir l'Évolution de Mes Revenus
            </button>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <h2 className="text-[#1A1A1A] mb-4">Dépenses Mensuelles</h2>
            
            {[
              { key: 'rent', label: 'Loyer' },
              { key: 'transport', label: 'Transport' },
              { key: 'groceries', label: 'Courses' },
              { key: 'internet', label: 'Internet' },
              { key: 'subscriptions', label: 'Abonnements' },
              { key: 'credits', label: 'Crédits' },
              { key: 'family', label: 'Famille' },
              { key: 'other', label: 'Autres' },
            ].map((field) => (
              <div key={field.key}>
                <label className="block text-[#6F6F6F] text-sm mb-2">{field.label} (MAD)</label>
                <input
                  type="number"
                  value={formData[field.key as keyof typeof formData]}
                  onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                  className="w-full border border-[#009FE3]/30 rounded-lg px-4 py-3 focus:outline-none focus:border-[#009FE3]"
                  placeholder="0"
                />
              </div>
            ))}
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <h2 className="text-[#1A1A1A] mb-4">Stabilité du Revenu Annuel</h2>
            
            {/* Auto-Detection Banner */}
            <div className="bg-gradient-to-r from-[#009FE3] to-[#0088c7] rounded-xl p-4 mb-4 text-white">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle className="w-5 h-5" />
                <h3 className="text-sm">Analyse Automatique de Stabilité</h3>
              </div>
              <p className="text-xs opacity-90">
                Le système CIH a analysé vos revenus des 12 derniers mois automatiquement.
              </p>
            </div>
            
            <div>
              <label className="block text-[#6F6F6F] text-sm mb-2">Revenu le plus élevé de l'année (MAD)</label>
              <div className="relative">
                <input
                  type="number"
                  value={formData.highestIncome}
                  readOnly
                  className="w-full border border-[#009FE3] bg-[#F0F9FF] rounded-lg px-4 py-3 text-[#1A1A1A] cursor-not-allowed"
                  placeholder="Ex: 20000"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#10B981]" />
                  <span className="text-xs text-[#009FE3]">Auto-rempli</span>
                </div>
              </div>
              <p className="text-xs text-[#6F6F6F] mt-1">
                ✓ Plus haut revenu détecté automatiquement
              </p>
            </div>

            <div>
              <label className="block text-[#6F6F6F] text-sm mb-2">Revenu le plus bas (MAD)</label>
              <div className="relative">
                <input
                  type="number"
                  value={formData.lowestIncome}
                  readOnly
                  className="w-full border border-[#009FE3] bg-[#F0F9FF] rounded-lg px-4 py-3 text-[#1A1A1A] cursor-not-allowed"
                  placeholder="Ex: 12000"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#10B981]" />
                  <span className="text-xs text-[#009FE3]">Auto-rempli</span>
                </div>
              </div>
              <p className="text-xs text-[#6F6F6F] mt-1">
                ✓ Plus bas revenu détecté automatiquement
              </p>
            </div>

            <div>
              <label className="block text-[#6F6F6F] text-sm mb-2">Nombre de mois (revenu bas)</label>
              <div className="relative">
                <input
                  type="number"
                  value={formData.lowMonths}
                  readOnly
                  className="w-full border border-[#009FE3] bg-[#F0F9FF] rounded-lg px-4 py-3 text-[#1A1A1A] cursor-not-allowed"
                  placeholder="Ex: 4"
                  max="12"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#10B981]" />
                  <span className="text-xs text-[#009FE3]">Auto-rempli</span>
                </div>
              </div>
              <p className="text-xs text-[#6F6F6F] mt-1">
                ✓ Calculé automatiquement sur 12 mois
              </p>
            </div>

            <div>
              <label className="block text-[#6F6F6F] text-sm mb-2">Nombre de mois (revenu haut)</label>
              <div className="relative">
                <input
                  type="number"
                  value={formData.highMonths}
                  readOnly
                  className="w-full border border-[#009FE3] bg-[#F0F9FF] rounded-lg px-4 py-3 text-[#1A1A1A] cursor-not-allowed"
                  placeholder="Ex: 8"
                  max="12"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#10B981]" />
                  <span className="text-xs text-[#009FE3]">Auto-rempli</span>
                </div>
              </div>
              <p className="text-xs text-[#6F6F6F] mt-1">
                ✓ Calculé automatiquement sur 12 mois
              </p>
            </div>

            {/* Stability Analysis */}
            <div className="bg-white border-2 border-[#009FE3] rounded-xl p-4 mt-4">
              <div className="text-sm text-[#6F6F6F] mb-2">Analyse de Stabilité</div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#6F6F6F]">Variation:</span>
                  <span className="text-[#1A1A1A]">
                    {((autoDetectedIncome.highestIncome - autoDetectedIncome.lowestIncome) / autoDetectedIncome.lowestIncome * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6F6F6F]">Stabilité:</span>
                  <span className="text-[#10B981]">Bonne</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <h2 className="text-[#1A1A1A] mb-4">Objectifs d'Épargne</h2>
            
            <div>
              <label className="block text-[#6F6F6F] text-sm mb-2">Objectif principal</label>
              <select
                value={formData.savingGoal}
                onChange={(e) => setFormData({ ...formData, savingGoal: e.target.value })}
                className="w-full border border-[#009FE3]/30 rounded-lg px-4 py-3 focus:outline-none focus:border-[#009FE3] bg-white"
              >
                <option value="">Sélectionnez un objectif</option>
                <option value="emergency">Fonds d'urgence</option>
                <option value="house">Achat immobilier</option>
                <option value="retirement">Retraite</option>
                <option value="education">Éducation</option>
                <option value="travel">Voyage</option>
                <option value="other">Autre</option>
              </select>
            </div>

            <div>
              <label className="block text-[#6F6F6F] text-sm mb-2">Montant cible (MAD)</label>
              <input
                type="number"
                value={formData.savingAmount}
                onChange={(e) => setFormData({ ...formData, savingAmount: e.target.value })}
                className="w-full border border-[#009FE3]/30 rounded-lg px-4 py-3 focus:outline-none focus:border-[#009FE3]"
                placeholder="Ex: 100000"
              />
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <h2 className="text-[#1A1A1A] mb-4">Préférences d'Investissement</h2>
            
            <div>
              <label className="block text-[#6F6F6F] text-sm mb-3">Tolérance au risque</label>
              <div className="flex items-center gap-4">
                <span className="text-sm text-[#6F6F6F]">Faible</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={formData.riskTolerance}
                  onChange={(e) => setFormData({ ...formData, riskTolerance: parseInt(e.target.value) })}
                  className="flex-1"
                  style={{
                    accentColor: '#009FE3'
                  }}
                />
                <span className="text-sm text-[#6F6F6F]">Élevée</span>
              </div>
              <div className="text-center mt-2 text-[#009FE3]">{formData.riskTolerance}%</div>
            </div>

            <div>
              <label className="block text-[#6F6F6F] text-sm mb-3">Horizon d'investissement</label>
              <div className="flex items-center gap-4">
                <span className="text-sm text-[#6F6F6F]">Court terme</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={formData.investmentHorizon}
                  onChange={(e) => setFormData({ ...formData, investmentHorizon: parseInt(e.target.value) })}
                  className="flex-1"
                  style={{
                    accentColor: '#009FE3'
                  }}
                />
                <span className="text-sm text-[#6F6F6F]">Long terme</span>
              </div>
              <div className="text-center mt-2 text-[#009FE3]">{formData.investmentHorizon}%</div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-8">
      <div className="bg-white px-4 py-4 mb-6 shadow-sm">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => step === 1 ? onNavigate('dashboard') : setStep(step - 1)}>
            <ArrowLeft className="w-6 h-6 text-[#009FE3]" />
          </button>
          <h1 className="text-[#1A1A1A]">Conseiller Financier</h1>
        </div>
        
        {/* Progress */}
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className={`flex-1 h-1 rounded ${i <= step ? 'bg-[#009FE3]' : 'bg-[#009FE3]/20'}`}
            />
          ))}
        </div>
      </div>

      <div className="px-4">
        {renderStep()}

        <button
          onClick={handleNext}
          className="w-full mt-8 bg-[#F05A28] text-white rounded-lg py-4 hover:bg-[#d94d20] transition-colors"
        >
          {step === 5 ? 'Générer Mes Portefeuilles IA' : 'Suivant'}
        </button>
      </div>
    </div>
  );
}