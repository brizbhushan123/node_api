import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, FolderOpen, Users, Receipt,
  Car, CheckSquare, Tag, Bell, User, CreditCard,
  Shield, LogOut, X,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { can, roleLabel, type Role } from '../utils/roles';

interface NavItem {
  to: string;
  icon: React.ElementType;
  label: string;
  show: (role: Role) => boolean;
}

const NAV: NavItem[] = [
  { to: '/dashboard',     icon: LayoutDashboard, label: 'Dashboard',    show: () => true },
  { to: '/cases',         icon: FolderOpen,      label: 'Cases',        show: () => true },
  { to: '/employees',     icon: Users,           label: 'Employees',    show: () => true },
  { to: '/expenses',      icon: Receipt,         label: 'Expenses',     show: () => true },
  { to: '/mileage',       icon: Car,             label: 'Mileage',      show: () => true },
  { to: '/todos',         icon: CheckSquare,     label: 'To-Dos',       show: () => true },
  { to: '/catalog',       icon: Tag,             label: 'Catalog',      show: () => true },
  { to: '/notifications', icon: Bell,            label: 'Notifications',show: () => true },
  { to: '/profile',       icon: User,            label: 'Profile',      show: () => true },
  { to: '/subscription',  icon: CreditCard,      label: 'Subscription', show: (r) => can.viewSubscription(r) },
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: Props) {
  const { logout, user } = useAuth();
  const role = (user?.role ?? 'employee') as Role;
  const visibleNav = NAV.filter(n => n.show(role));

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/40 z-20 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 bg-gray-900 text-white z-30 flex flex-col
          transform transition-transform duration-200
          ${open ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:z-auto
        `}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <div className="flex items-center gap-2">
            <Shield className="h-7 w-7 text-primary-500" />
            <span className="font-bold text-lg">2iAgency</span>
          </div>
          <button onClick={onClose} className="lg:hidden text-gray-400 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Role badge */}
        <div className="px-4 py-2 border-b border-gray-700">
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">
            {roleLabel(role)}
          </span>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
          {visibleNav.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-gray-700">
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </aside>
    </>
  );
}
