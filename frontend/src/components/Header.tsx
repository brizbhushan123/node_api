import { Menu, Bell } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { initials } from '../utils/formatters';

interface Props {
  onMenuClick: () => void;
  title: string;
}

export function Header({ onMenuClick, title }: Props) {
  const { user } = useAuth();
  const name = [user?.firstName, user?.lastName].filter(Boolean).join(' ') || user?.role || '';

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-1.5 rounded-lg text-gray-500 hover:bg-gray-100"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative p-1.5 rounded-lg text-gray-500 hover:bg-gray-100">
          <Bell className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-primary-600 flex items-center justify-center text-white text-xs font-semibold">
            {initials(name)}
          </div>
          <span className="hidden sm:block text-sm font-medium text-gray-700">{name}</span>
        </div>
      </div>
    </header>
  );
}
