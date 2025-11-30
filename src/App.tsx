import { useState } from "react";
import { Header } from "./components/Header";
import { Dashboard } from "./components/Dashboard";
import { FinancialAdvisor } from "./components/FinancialAdvisor";
import { SmartWallets } from "./components/SmartWallets";
import { ModifyPercentages } from "./components/ModifyPercentages";
import { WalletHistory } from "./components/WalletHistory";
import { IncomeVariation } from "./components/IncomeVariation";
import { StabilityScore } from "./components/StabilityScore";
import { CreditScore } from "./components/CreditScore";
import { CreditScoreHistory } from "./components/CreditScoreHistory";
import { FreelanceLoan } from "./components/FreelanceLoan";
import { LoanSimulator } from "./components/LoanSimulator";
import { Insights } from "./components/Insights";
import { Chatbot } from "./components/Chatbot";
import { Notifications } from "./components/Notifications";
import { WalletDistribution } from "./components/WalletDistribution";

export type Screen =
  | "dashboard"
  | "financial-advisor"
  | "wallet-distribution"
  | "smart-wallets"
  | "modify-percentages"
  | "wallet-history"
  | "income-variation"
  | "stability-score"
  | "credit-score"
  | "credit-score-history"
  | "freelance-loan"
  | "loan-simulator"
  | "insights"
  | "chatbot"
  | "notifications";

export default function App() {
  const [currentScreen, setCurrentScreen] =
    useState<Screen>("dashboard");
  const [walletData, setWalletData] = useState<any>(null);

  const renderScreen = () => {
    switch (currentScreen) {
      case "dashboard":
        return <Dashboard onNavigate={setCurrentScreen} />;
      case "financial-advisor":
        return (
          <FinancialAdvisor
            onNavigate={setCurrentScreen}
            onComplete={(data) => {
              setWalletData(data);
              setCurrentScreen("wallet-distribution");
            }}
          />
        );
      case "wallet-distribution":
        return (
          <WalletDistribution
            data={walletData}
            onNavigate={setCurrentScreen}
          />
        );
      case "smart-wallets":
        return <SmartWallets onNavigate={setCurrentScreen} />;
      case "modify-percentages":
        return (
          <ModifyPercentages onNavigate={setCurrentScreen} />
        );
      case "wallet-history":
        return <WalletHistory onNavigate={setCurrentScreen} />;
      case "income-variation":
        return (
          <IncomeVariation onNavigate={setCurrentScreen} />
        );
      case "stability-score":
        return <StabilityScore onNavigate={setCurrentScreen} />;
      case "credit-score":
        return <CreditScore onNavigate={setCurrentScreen} />;
      case "credit-score-history":
        return (
          <CreditScoreHistory onNavigate={setCurrentScreen} />
        );
      case "freelance-loan":
        return <FreelanceLoan onNavigate={setCurrentScreen} />;
      case "loan-simulator":
        return <LoanSimulator onNavigate={setCurrentScreen} />;
      case "insights":
        return <Insights onNavigate={setCurrentScreen} />;
      case "chatbot":
        return <Chatbot onNavigate={setCurrentScreen} />;
      case "notifications":
        return <Notifications onNavigate={setCurrentScreen} />;
      default:
        return <Dashboard onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <Header onNavigate={setCurrentScreen} />
      {renderScreen()}
    </div>
  );
}