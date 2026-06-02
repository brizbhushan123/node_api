import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Plus, Search, Trash2, Eye } from 'lucide-react';
import { casesApi } from '../../api/cases';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { Pagination } from '../../components/Pagination';
import { Modal } from '../../components/Modal';
import { formatDate, statusColor } from '../../utils/formatters';
import type { Case } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { can, type Role } from '../../utils/roles';
import toast from 'react-hot-toast';
import { CaseForm } from './CaseForm';

export function CaseList() {
  const { user } = useAuth();
  const role = (user?.role ?? 'employee') as Role;
  const canCreate = can.manageCases(role);
  const canDelete = can.deleteCase(role);
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [showForm, setShowForm] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ['cases', page, search, status],
    queryFn: () => casesApi.list({ page, limit: 10, search: search || undefined, status: status || undefined })
      .then(r => ({ data: (r.data.data ?? []) as Case[], totalPages: r.data.meta?.totalPages ?? 1 })),
  });

  const deleteMut = useMutation({
    mutationFn: casesApi.delete,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['cases'] }); toast.success('Case deleted'); },
    onError: () => toast.error('Failed to delete case'),
  });

  const cases: Case[] = data?.data ?? [];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex gap-2 flex-1 max-w-xl">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              className="input pl-9"
              placeholder="Search cases…"
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
            />
          </div>
          <select className="input w-36" value={status} onChange={e => { setStatus(e.target.value); setPage(1); }}>
            <option value="">All status</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="pending">Pending</option>
            <option value="closed">Closed</option>
          </select>
        </div>
        {canCreate && (
          <button onClick={() => setShowForm(true)} className="btn-primary">
            <Plus className="h-4 w-4" /> New Case
          </button>
        )}
      </div>

      <div className="card p-0 overflow-hidden">
        {isLoading ? <LoadingSpinner /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {['Case #', 'Title', 'Priority', 'Status', 'Created', ''].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {cases.length === 0 ? (
                  <tr><td colSpan={6} className="text-center py-10 text-gray-400">No cases found</td></tr>
                ) : cases.map(c => (
                  <tr key={c._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-xs text-gray-500">{c.caseNumber}</td>
                    <td className="px-4 py-3 font-medium text-gray-900 max-w-xs truncate">{c.title}</td>
                    <td className="px-4 py-3">
                      <span className={`badge ${statusColor(c.priority)}`}>{c.priority}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`badge ${statusColor(c.status)}`}>{c.status.replace('_', ' ')}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-500">{formatDate(c.createdAt)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Link to={`/cases/${c._id}`} className="p-1.5 rounded hover:bg-gray-100 text-gray-500 hover:text-primary-600">
                          <Eye className="h-4 w-4" />
                        </Link>
                        {canDelete && (
                          <button
                            onClick={() => { if (confirm('Delete this case?')) deleteMut.mutate(c._id); }}
                            className="p-1.5 rounded hover:bg-red-50 text-gray-500 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Pagination page={page} totalPages={data?.totalPages ?? 1} onChange={setPage} />

      <Modal open={showForm} onClose={() => setShowForm(false)} title="New Case" size="lg">
        <CaseForm onSuccess={() => { setShowForm(false); qc.invalidateQueries({ queryKey: ['cases'] }); }} />
      </Modal>
    </div>
  );
}
