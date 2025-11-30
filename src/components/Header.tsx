import { Menu, Mail, Bell, Settings, LogOut } from 'lucide-react';
import { Screen } from '../App';

interface HeaderProps {
  onNavigate: (screen: Screen) => void;
}

export function Header({ onNavigate }: HeaderProps) {
  return (
    <div className="bg-white">
      <div className="flex items-center justify-between px-4 py-3">
        <button className="p-2">
          <Menu className="w-6 h-6 text-[#009FE3]" />
        </button>
        
        <div className="flex-1 flex justify-center">
          <div className="flex flex-col items-center">
            <div className="text-[#009FE3] tracking-wider">CIH BANK</div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button className="p-2">
            <Mail className="w-5 h-5 text-[#009FE3]" />
          </button>
          <button className="p-2" onClick={() => onNavigate('notifications')}>
            <Bell className="w-5 h-5 text-[#009FE3]" />
          </button>
          <button className="p-2">
            <Settings className="w-5 h-5 text-[#009FE3]" />
          </button>
          <button className="p-2">
            <LogOut className="w-5 h-5 text-[#009FE3]" />
          </button>
        </div>
      </div>
      <div className="h-0.5 bg-gradient-to-r from-[#F05A28] via-[#F05A28] to-transparent"></div>
    </div>
  );
}
