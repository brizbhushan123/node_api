import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2, Edit } from 'lucide-react';
import { categoriesApi, type Category } from '../../api/categories';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { Modal } from '../../components/Modal';
import { formatDate } from '../../utils/formatters';
import { useAuth } from '../../contexts/AuthContext';
import { can, type Role } from '../../utils/roles';
import toast from 'react-hot-toast';

export function CategoryList() {
  const { user } = useAuth();
  const canManage = can.manageCatalog((user?.role ?? 'employee') as Role);
  const qc = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [form, setForm] = useState({ name: '', remark: '' });

  const { data: categories, isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoriesApi.list().then(r => (r.data.data ?? []) as Category[]),
  });

  const saveMut = useMutation({
    mutationFn: (d: { name: string; remark?: string }) =>
      editing ? categoriesApi.update({ ...editing, ...d }) : categoriesApi.create(d),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['categories'] });
      toast.success(editing ? 'Updated' : 'Category created');
      setShowForm(false); setEditing(null);
    },
    onError: () => toast.error('Failed to save'),
  });

  const deleteMut = useMutation({
    mutationFn: categoriesApi.delete,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['categories'] }); toast.success('Deleted'); },
    onError: () => toast.error('Failed to delete'),
  });

  const openEdit = (c: Category) => {
    setEditing(c);
    setForm({ name: c.name, remark: c.remark ?? '' });
    setShowForm(true);
  };

  return (
    <div className="space-y-4">
      {canManage && (
        <div className="flex justify-end">
          <button
            onClick={() => { setEditing(null); setForm({ name: '', remark: '' }); setShowForm(true); }}
            className="btn-primary"
          >
            <Plus className="h-4 w-4" /> Add Category
          </button>
        </div>
      )}

      <div className="card p-0 overflow-hidden">
        {isLoading ? <LoadingSpinner /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {['Name', 'Slug', 'Remark', 'Created', ...(canManage ? [''] : [])].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {!categories || categories.length === 0 ? (
                  <tr><td colSpan={5} className="text-center py-10 text-gray-400">No categories yet</td></tr>
                ) : categories.map(c => (
                  <tr key={c._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{c.name}</td>
                    <td className="px-4 py-3 text-gray-500 font-mono text-xs">{c.slug}</td>
                    <td className="px-4 py-3 text-gray-500 max-w-xs truncate">{c.remark || '—'}</td>
                    <td className="px-4 py-3 text-gray-500">{formatDate(c.createdAt)}</td>
                    {canManage && (
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button onClick={() => openEdit(c)} className="p-1.5 rounded hover:bg-gray-100 text-gray-500 hover:text-primary-600">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button onClick={() => { if (confirm('Delete?')) deleteMut.mutate(c._id); }} className="p-1.5 rounded hover:bg-red-50 text-gray-500 hover:text-red-600">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal open={showForm} onClose={() => { setShowForm(false); setEditing(null); }} title={editing ? 'Edit Category' : 'Add Category'}>
        <form onSubmit={e => { e.preventDefault(); saveMut.mutate(form); }} className="space-y-4">
          <div>
            <label className="label">Name *</label>
            <input className="input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
          </div>
          <div>
            <label className="label">Remark</label>
            <textarea className="input" value={form.remark} onChange={e => setForm(f => ({ ...f, remark: e.target.value }))} />
          </div>
          <div className="flex justify-end pt-2">
            <button type="submit" disabled={saveMut.isPending} className="btn-primary">
              {saveMut.isPending ? 'Saving…' : editing ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
