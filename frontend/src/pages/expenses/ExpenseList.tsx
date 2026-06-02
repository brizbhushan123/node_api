import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2, Edit } from 'lucide-react';
import { expensesApi } from '../../api/expenses';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { Pagination } from '../../components/Pagination';
import { Modal } from '../../components/Modal';
import { ExpenseForm } from './ExpenseForm';
import { formatDate, formatCurrency, statusColor } from '../../utils/formatters';
import type { Expense } from '../../types';
import toast from 'react-hot-toast';

export function ExpenseList() {
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Expense | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['expenses', page, status],
    queryFn: () => expensesApi.list({ page, limit: 10, status: status || undefined })
      .then(r => ({ data: (r.data.data ?? []) as Expense[], totalPages: r.data.meta?.totalPages ?? 1 })),
  });

  const deleteMut = useMutation({
    mutationFn: expensesApi.delete,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['expenses'] }); toast.success('Expense deleted'); },
    onError: () => toast.error('Failed to delete'),
  });

  const expenses: Expense[] = data?.data ?? [];

  const closeForm = () => { setShowForm(false); setEditing(null); };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <select className="input w-40" value={status} onChange={e => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All status</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          <Plus className="h-4 w-4" /> Add Expense
        </button>
      </div>

      <div className="card p-0 overflow-hidden">
        {isLoading ? <LoadingSpinner /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {['Title', 'Category', 'Amount', 'Date', 'Status', ''].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {expenses.length === 0 ? (
                  <tr><td colSpan={6} className="text-center py-10 text-gray-400">No expenses found</td></tr>
                ) : expenses.map(exp => (
                  <tr key={exp._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{exp.title}</td>
                    <td className="px-4 py-3 text-gray-600">{exp.category}</td>
                    <td className="px-4 py-3 font-semibold text-gray-900">{formatCurrency(exp.amount)}</td>
                    <td className="px-4 py-3 text-gray-500">{formatDate(exp.date)}</td>
                    <td className="px-4 py-3">
                      <span className={`badge ${statusColor(exp.status)}`}>{exp.status}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => { setEditing(exp); setShowForm(true); }} className="p-1.5 rounded hover:bg-gray-100 text-gray-500 hover:text-primary-600">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => { if (confirm('Delete?')) deleteMut.mutate(exp._id); }}
                          className="p-1.5 rounded hover:bg-red-50 text-gray-500 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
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

      <Modal open={showForm} onClose={closeForm} title={editing ? 'Edit Expense' : 'Add Expense'}>
        <ExpenseForm
          initial={editing ?? undefined}
          id={editing?._id}
          onSuccess={() => { closeForm(); qc.invalidateQueries({ queryKey: ['expenses'] }); }}
        />
      </Modal>
    </div>
  );
}
