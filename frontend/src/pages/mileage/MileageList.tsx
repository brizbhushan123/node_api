import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2, Edit } from 'lucide-react';
import { mileageApi } from '../../api/mileage';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { Pagination } from '../../components/Pagination';
import { Modal } from '../../components/Modal';
import { MileageForm } from './MileageForm';
import { formatDate, formatDistance, formatCurrency } from '../../utils/formatters';
import type { Mileage } from '../../types';
import toast from 'react-hot-toast';

export function MileageList() {
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Mileage | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['mileage', page],
    queryFn: () => mileageApi.list({ page, limit: 10 })
      .then(r => ({ data: (r.data.data ?? []) as Mileage[], totalPages: r.data.meta?.totalPages ?? 1 })),
  });

  const deleteMut = useMutation({
    mutationFn: mileageApi.delete,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['mileage'] }); toast.success('Entry deleted'); },
    onError: () => toast.error('Failed to delete'),
  });

  const entries: Mileage[] = data?.data ?? [];
  const closeForm = () => { setShowForm(false); setEditing(null); };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button onClick={() => setShowForm(true)} className="btn-primary">
          <Plus className="h-4 w-4" /> Log Mileage
        </button>
      </div>

      <div className="card p-0 overflow-hidden">
        {isLoading ? <LoadingSpinner /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {['Date', 'From', 'To', 'Distance', 'Purpose', 'Total', ''].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {entries.length === 0 ? (
                  <tr><td colSpan={7} className="text-center py-10 text-gray-400">No mileage entries yet</td></tr>
                ) : entries.map(m => (
                  <tr key={m._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-500">{formatDate(m.date)}</td>
                    <td className="px-4 py-3 text-gray-700">{m.startLocation}</td>
                    <td className="px-4 py-3 text-gray-700">{m.endLocation}</td>
                    <td className="px-4 py-3 text-gray-700">{formatDistance(m.distance)}</td>
                    <td className="px-4 py-3 text-gray-600 max-w-xs truncate">{m.purpose}</td>
                    <td className="px-4 py-3 font-semibold text-gray-900">{m.total ? formatCurrency(m.total) : '—'}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => { setEditing(m); setShowForm(true); }} className="p-1.5 rounded hover:bg-gray-100 text-gray-500 hover:text-primary-600">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => { if (confirm('Delete?')) deleteMut.mutate(m._id); }}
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

      <Modal open={showForm} onClose={closeForm} title={editing ? 'Edit Mileage' : 'Log Mileage'}>
        <MileageForm
          initial={editing ?? undefined}
          id={editing?._id}
          onSuccess={() => { closeForm(); qc.invalidateQueries({ queryKey: ['mileage'] }); }}
        />
      </Modal>
    </div>
  );
}
