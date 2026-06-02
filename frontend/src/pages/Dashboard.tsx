import { useQuery } from '@tanstack/react-query';
import { FolderOpen, Users, Receipt, CheckSquare, AlertTriangle, CheckCircle, TrendingUp, ShieldAlert } from 'lucide-react';
import { dashboardApi } from '../api/dashboard';
import { StatCard } from '../components/StatCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { statusColor } from '../utils/formatters';
import { useAuth } from '../contexts/AuthContext';
import { can, type Role } from '../utils/roles';

export function Dashboard() {
  const { user } = useAuth();
  const role = (user?.role ?? 'employee') as Role;
  const isAdmin = can.viewAdminStats(role);

  const { data: userStats, isLoading: userLoading } = useQuery({
    queryKey: ['dashboard-user'],
    queryFn: () => dashboardApi.userStats().then(r => r.data.data as Record<string, number>),
    enabled: !isAdmin,
  });

  const { data: adminStats, isLoading: adminLoading } = useQuery({
    queryKey: ['dashboard-admin'],
    queryFn: () => dashboardApi.adminStats().then(r => r.data.data as Record<string, number>),
    enabled: isAdmin,
  });

  const { data: caseStats, isLoading: caseLoading } = useQuery({
    queryKey: ['dashboard-cases'],
    queryFn: () => dashboardApi.caseStats().then(r => r.data.data as Record<string, unknown>),
  });

  if (userLoading || adminLoading || caseLoading) return <LoadingSpinner />;

  const stats = isAdmin ? adminStats : userStats;

  return (
    <div className="space-y-6">
      {/* Role context banner */}
      <div className={`rounded-xl px-4 py-3 text-sm font-medium flex items-center gap-2 ${
        isAdmin ? 'bg-red-50 text-red-700 border border-red-200' :
        role === 'organization' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
        'bg-green-50 text-green-700 border border-green-200'
      }`}>
        <ShieldAlert className="h-4 w-4" />
        {isAdmin ? 'Viewing platform-wide admin statistics' :
         role === 'organization' ? 'Viewing your organisation\'s statistics' :
         'Viewing your personal statistics'}
      </div>

      {/* Admin stats */}
      {isAdmin && stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard label="Total Organisations" value={stats.totalOrganizations ?? 0} icon={Users} color="text-purple-600" />
          <StatCard label="Total Users" value={stats.totalUsers ?? 0} icon={Users} color="text-blue-600" />
          <StatCard label="Total Cases" value={stats.totalCases ?? 0} icon={FolderOpen} color="text-orange-600" />
          <StatCard label="Total Subscriptions" value={stats.totalSubscriptions ?? 0} icon={TrendingUp} color="text-green-600" />
          <StatCard label="Active Subscriptions" value={stats.activeSubscriptions ?? 0} icon={CheckCircle} color="text-green-600" />
          <StatCard label="Total Revenue" value={`$${(stats.totalRevenue ?? 0).toFixed(2)}`} icon={Receipt} color="text-primary-600" />
        </div>
      )}

      {/* Org / user stats */}
      {!isAdmin && stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard label="Total Cases" value={stats.totalCases ?? 0} icon={FolderOpen} color="text-blue-600" />
          <StatCard label="New Cases" value={stats.newCases ?? 0} icon={AlertTriangle} color="text-orange-600" />
          <StatCard label="Pending Cases" value={stats.pendingCases ?? 0} icon={AlertTriangle} color="text-yellow-600" />
          <StatCard label="Completed Cases" value={stats.completedCases ?? 0} icon={CheckCircle} color="text-green-600" />
          <StatCard label="Total Employees" value={stats.totalEmployees ?? 0} icon={Users} color="text-purple-600" />
          <StatCard label="Total Expenses" value={stats.totalExpenses ?? 0} icon={Receipt} color="text-red-600" />
          <StatCard label="Total Mileage (km)" value={stats.totalMileage ?? 0} icon={TrendingUp} color="text-indigo-600" />
          <StatCard label="Pending To-Dos" value={stats.totalTodo ?? 0} icon={CheckSquare} color="text-yellow-600" />
        </div>
      )}

      {/* Case stats */}
      {caseStats && (
        <div className="card">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Case Breakdown</h2>
          {Array.isArray((caseStats as { cases?: unknown[] }).cases) && (caseStats as { cases: Array<{ _id: string; count: number }> }).cases.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {(caseStats as { cases: Array<{ _id: string; count: number }> }).cases.map((c) => (
                <div key={c._id} className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-gray-900">{c.count}</p>
                  <span className={`badge mt-1 ${statusColor(c._id)}`}>{c._id?.replace('_', ' ') || 'Unknown'}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400">No case data yet</p>
          )}
        </div>
      )}
    </div>
  );
}
