import { useState } from 'react';
import { ArrowLeft, Send, Bot, User } from 'lucide-react';
import { Screen } from '../App';

interface ChatbotProps {
  onNavigate: (screen: Screen) => void;
}

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  time: string;
}

export function Chatbot({ onNavigate }: ChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Bonjour ! Je suis votre assistant Smart360. Comment puis-je vous aider aujourd\'hui ?',
      sender: 'bot',
      time: '10:30',
    },
    {
      id: 2,
      text: 'Voici ce que je peux faire pour vous :',
      sender: 'bot',
      time: '10:30',
    },
  ]);
  const [inputText, setInputText] = useState('');

  const quickActions = [
    'Mon score de crédit',
    'Mes dépenses du mois',
    'Conseils d\'épargne',
    'Opportunités d\'investissement',
    'État de mes wallets',
    'Améliorer mon score',
  ];

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputText,
      sender: 'user',
      time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, userMessage]);
    setInputText('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse = getBotResponse(inputText);
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        text: botResponse,
        sender: 'bot',
        time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      }]);
    }, 1000);
  };

  const getBotResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('score') || lowerInput.includes('crédit')) {
      return 'Votre score de crédit actuel est de 720/1000. C\'est un bon score ! Pour l\'améliorer, continuez à payer vos factures à temps et maintenez un faible taux d\'utilisation de crédit.';
    }
    
    if (lowerInput.includes('dépense') || lowerInput.includes('budget')) {
      return 'Ce mois-ci, vous avez dépensé 7,850 MAD sur un budget de 10,000 MAD pour les dépenses quotidiennes. Vous êtes dans les clous ! Continuez comme ça.';
    }
    
    if (lowerInput.includes('épargne') || lowerInput.includes('économ')) {
      return 'Excellente question ! Basé sur vos revenus et dépenses, je vous recommande d\'épargner 20% de votre revenu mensuel, soit environ 4,000 MAD. Vous pourriez atteindre votre objectif de 100,000 MAD en 18 mois.';
    }
    
    if (lowerInput.includes('investissement') || lowerInput.includes('investir')) {
      return 'Avec votre profil de risque moyen, je vous recommande une diversification : 40% en actions BMCE/Attijariwafa, 30% en obligations, 20% en fonds indiciels, et 10% en liquidités. Rendement potentiel : 6-8% par an.';
    }
    
    if (lowerInput.includes('wallet') || lowerInput.includes('portefeuille')) {
      return 'Vos 4 wallets IA sont actifs :\n• Dépenses quotidiennes : 78.5% utilisé\n• Épargne : 100% (objectif atteint !)\n• Investissement : 87.5%\n• Fonds d\'urgence : 0% (À alimenter)';
    }
    
    return 'Je comprends votre question. Pour une assistance personnalisée, puis-je vous suggérer de consulter votre conseiller financier ou de visiter l\'une de nos sections Smart360 ?';
  };

  const handleQuickAction = (action: string) => {
    setInputText(action);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col">
      <div className="bg-white px-4 py-4 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('dashboard')}>
            <ArrowLeft className="w-6 h-6 text-[#009FE3]" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-[#009FE3] to-[#0088c7] rounded-full flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-[#1A1A1A]">Smart360 Assistant</h1>
              <p className="text-xs text-green-600">● En ligne</p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.sender === 'bot'
                  ? 'bg-gradient-to-r from-[#009FE3] to-[#0088c7]'
                  : 'bg-[#F05A28]'
              }`}
            >
              {message.sender === 'bot' ? (
                <Bot className="w-5 h-5 text-white" />
              ) : (
                <User className="w-5 h-5 text-white" />
              )}
            </div>
            
            <div className={`flex flex-col ${message.sender === 'user' ? 'items-end' : 'items-start'}`}>
              <div
                className={`rounded-2xl px-4 py-3 max-w-[75%] ${
                  message.sender === 'bot'
                    ? 'bg-white text-[#1A1A1A] shadow-sm'
                    : 'bg-[#009FE3] text-white'
                }`}
              >
                <p className="text-sm whitespace-pre-line">{message.text}</p>
              </div>
              <span className="text-xs text-[#6F6F6F] mt-1">{message.time}</span>
            </div>
          </div>
        ))}

        {/* Quick Actions */}
        {messages.length <= 2 && (
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <p className="text-[#6F6F6F] text-sm mb-3">Actions rapides :</p>
            <div className="grid grid-cols-2 gap-2">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickAction(action)}
                  className="text-left text-sm bg-[#F5F7FA] hover:bg-[#009FE3]/10 text-[#009FE3] px-3 py-2 rounded-lg transition-colors"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-200 px-4 py-4">
        <div className="flex gap-3">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Posez votre question..."
            className="flex-1 border border-[#009FE3]/30 rounded-full px-4 py-3 focus:outline-none focus:border-[#009FE3]"
          />
          <button
            onClick={handleSend}
            className="w-12 h-12 bg-[#009FE3] rounded-full flex items-center justify-center hover:bg-[#0088c7] transition-colors disabled:opacity-50"
            disabled={!inputText.trim()}
          >
            <Send className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
