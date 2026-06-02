import { useState, type FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { expensesApi } from '../../api/expenses';
import type { Expense } from '../../types';
import toast from 'react-hot-toast';

interface Props {
  initial?: Partial<Expense>;
  id?: string;
  onSuccess: () => void;
}

export function ExpenseForm({ initial, id, onSuccess }: Props) {
  const [form, setForm] = useState({
    title: initial?.title ?? '',
    amount: String(initial?.amount ?? ''),
    category: initial?.category ?? '',
    date: initial?.date?.slice(0, 10) ?? new Date().toISOString().slice(0, 10),
    description: initial?.description ?? '',
    status: initial?.status ?? 'pending',
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const mut = useMutation({
    mutationFn: (data: Partial<Expense>) => {
      if (id) return expensesApi.update(id, data);
      const fd = new FormData();
      Object.entries(data).forEach(([k, v]) => { if (v !== undefined) fd.append(k, String(v)); });
      return expensesApi.create(fd);
    },
    onSuccess: () => { toast.success(id ? 'Updated' : 'Expense added'); onSuccess(); },
    onError: () => toast.error('Failed to save'),
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    mut.mutate({ ...form, amount: Number(form.amount) } as Partial<Expense>);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="label">Title *</label>
        <input className="input" value={form.title} onChange={set('title')} required />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Amount (₹) *</label>
          <input type="number" min="0" step="0.01" className="input" value={form.amount} onChange={set('amount')} required />
        </div>
        <div>
          <label className="label">Date *</label>
          <input type="date" className="input" value={form.date} onChange={set('date')} required />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Category</label>
          <input className="input" value={form.category} onChange={set('category')} />
        </div>
        <div>
          <label className="label">Status</label>
          <select className="input" value={form.status} onChange={set('status')}>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>
      <div>
        <label className="label">Description</label>
        <textarea className="input" value={form.description} onChange={set('description')} />
      </div>
      <div className="flex justify-end pt-2">
        <button type="submit" disabled={mut.isPending} className="btn-primary">
          {mut.isPending ? 'Saving…' : id ? 'Update' : 'Add Expense'}
        </button>
      </div>
    </form>
  );
}
