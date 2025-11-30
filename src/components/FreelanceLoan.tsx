import { useState } from 'react';
import { ArrowLeft, Upload, CheckCircle, AlertCircle, ChevronRight } from 'lucide-react';
import { Screen } from '../App';

interface FreelanceLoanProps {
  onNavigate: (screen: Screen) => void;
}

export function FreelanceLoan({ onNavigate }: FreelanceLoanProps) {
  const [documents, setDocuments] = useState({
    cin: false,
    proofOfAddress: false,
    fiscalId: false,
    taxReturns: false,
    invoices: false,
    portfolio: false,
    cnss: false,
    bankStatements: false,
    certificate: false,
  });

  const requiredDocs = [
    { key: 'cin', label: 'CIN (Recto-Verso)', required: true },
    { key: 'proofOfAddress', label: 'Justificatif de Domicile', required: true },
    { key: 'fiscalId', label: 'Identifiant Fiscal', required: true },
    { key: 'taxReturns', label: 'Déclarations Fiscales (2 ans)', required: true },
    { key: 'invoices', label: 'Factures (6 derniers mois)', required: true },
    { key: 'portfolio', label: 'Portfolio / CV', required: false },
    { key: 'cnss', label: 'Attestation CNSS', required: false },
    { key: 'bankStatements', label: 'Relevés Bancaires (6 mois)', required: true },
    { key: 'certificate', label: 'Certificat Auto-entrepreneur', required: true },
  ];

  const toggleDocument = (key: string) => {
    setDocuments({ ...documents, [key]: !documents[key] });
  };

  const uploadedCount = Object.values(documents).filter(Boolean).length;
  const requiredCount = requiredDocs.filter(d => d.required).length;
  const uploadedRequired = requiredDocs.filter(d => d.required && documents[d.key as keyof typeof documents]).length;
  const isComplete = uploadedRequired === requiredCount;

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-8">
      <div className="bg-white px-4 py-4 mb-6 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('dashboard')}>
            <ArrowLeft className="w-6 h-6 text-[#009FE3]" />
          </button>
          <h1 className="text-[#1A1A1A]">Prêt Freelance</h1>
        </div>
      </div>

      <div className="px-4">
        {/* Progress Card */}
        <div className="bg-gradient-to-r from-[#009FE3] to-[#0088c7] rounded-xl p-5 mb-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <h2>Progression</h2>
            <span className="text-2xl">{uploadedCount}/{requiredDocs.length}</span>
          </div>
          <div className="w-full h-2 bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all"
              style={{ width: `${(uploadedCount / requiredDocs.length) * 100}%` }}
            />
          </div>
          <div className="mt-3 text-sm opacity-90">
            {uploadedRequired}/{requiredCount} documents obligatoires téléchargés
          </div>
        </div>

        {/* Documents List */}
        <div className="space-y-3 mb-6">
          <h2 className="text-[#1A1A1A]">Documents Requis</h2>
          
          {requiredDocs.map((doc) => {
            const isUploaded = documents[doc.key as keyof typeof documents];
            
            return (
              <div
                key={doc.key}
                className={`bg-white rounded-xl p-4 shadow-sm border-2 transition-all ${
                  isUploaded
                    ? 'border-green-500'
                    : doc.required
                    ? 'border-[#F05A28]/20'
                    : 'border-gray-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    isUploaded ? 'bg-green-100' : 'bg-[#F05A28]/10'
                  }`}>
                    {isUploaded ? (
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    ) : (
                      <Upload className="w-6 h-6 text-[#F05A28]" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-[#1A1A1A]">{doc.label}</h3>
                      {doc.required && !isUploaded && (
                        <span className="text-xs bg-[#F05A28]/10 text-[#F05A28] px-2 py-0.5 rounded">
                          Obligatoire
                        </span>
                      )}
                    </div>
                    {isUploaded && (
                      <p className="text-[#10B981] text-sm">Document téléchargé ✓</p>
                    )}
                  </div>

                  <button
                    onClick={() => toggleDocument(doc.key)}
                    className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                      isUploaded
                        ? 'bg-red-50 text-red-600 hover:bg-red-100'
                        : 'bg-[#F05A28] text-white hover:bg-[#d94d20]'
                    }`}
                  >
                    {isUploaded ? 'Supprimer' : 'Ajouter'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Eligibility Check */}
        {isComplete && (
          <div className="bg-green-50 border-2 border-green-500 rounded-xl p-5 mb-6">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-green-600 mt-1" />
              <div className="flex-1">
                <h3 className="text-green-900 mb-2">Dossier Complet !</h3>
                <p className="text-green-700 text-sm mb-4">
                  Tous les documents obligatoires ont été téléchargés. Vous pouvez maintenant simuler votre prêt.
                </p>
                <button
                  onClick={() => onNavigate('loan-simulator')}
                  className="flex items-center gap-2 text-green-700 hover:text-green-900"
                >
                  <span>Simuler mon prêt</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {!isComplete && (
          <div className="bg-orange-50 border-2 border-orange-500 rounded-xl p-5 mb-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-orange-600 mt-1" />
              <div>
                <h3 className="text-orange-900 mb-2">Documents Manquants</h3>
                <p className="text-orange-700 text-sm">
                  Veuillez télécharger tous les documents obligatoires pour continuer.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Info Card */}
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <h3 className="text-[#1A1A1A] mb-3">Avantages Prêt Freelance</h3>
          <ul className="space-y-2 text-sm text-[#6F6F6F]">
            <li className="flex items-start gap-2">
              <span className="text-[#009FE3] mt-0.5">✓</span>
              <span>Taux préférentiel pour freelances et auto-entrepreneurs</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#009FE3] mt-0.5">✓</span>
              <span>Montant jusqu'à 500,000 MAD</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#009FE3] mt-0.5">✓</span>
              <span>Durée flexible de 12 à 84 mois</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#009FE3] mt-0.5">✓</span>
              <span>Pas de frais de dossier</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#009FE3] mt-0.5">✓</span>
              <span>Décision sous 48h avec score crédit ≥ 650</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
