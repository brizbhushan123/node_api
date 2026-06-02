import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';

const TITLES: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/cases': 'Cases',
  '/employees': 'Employees',
  '/expenses': 'Expenses',
  '/mileage': 'Mileage',
  '/todos': 'To-Dos',
  '/catalog': 'Catalog',
  '/notifications': 'Notifications',
  '/profile': 'Profile',
  '/subscription': 'Subscription',
};

export function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();
  const base = '/' + pathname.split('/')[1];
  const title = TITLES[base] ?? '2iAgency';

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(true)} title={title} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
