import { useState, type FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { casesApi } from '../../api/cases';
import type { Case } from '../../types';
import toast from 'react-hot-toast';

interface Props {
  initial?: Partial<Case>;
  id?: string;
  onSuccess: () => void;
}

export function CaseForm({ initial, id, onSuccess }: Props) {
  const [form, setForm] = useState({
    title: initial?.title ?? '',
    description: initial?.description ?? '',
    priority: initial?.priority ?? 'medium',
    status: initial?.status ?? 'open',
    location: initial?.location ?? '',
    reportedBy: initial?.reportedBy ?? '',
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const mut = useMutation({
    mutationFn: (data: Partial<Case>) => id ? casesApi.update(id, data) : casesApi.create(data),
    onSuccess: () => { toast.success(id ? 'Case updated' : 'Case created'); onSuccess(); },
    onError: () => toast.error('Failed to save case'),
  });

  const handleSubmit = (e: FormEvent) => { e.preventDefault(); mut.mutate(form); };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="label">Title *</label>
        <input className="input" value={form.title} onChange={set('title')} required />
      </div>
      <div>
        <label className="label">Description</label>
        <textarea className="input min-h-[80px]" value={form.description} onChange={set('description')} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Priority</label>
          <select className="input" value={form.priority} onChange={set('priority')}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </div>
        <div>
          <label className="label">Status</label>
          <select className="input" value={form.status} onChange={set('status')}>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="pending">Pending</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>
      <div>
        <label className="label">Location</label>
        <input className="input" value={form.location} onChange={set('location')} />
      </div>
      <div>
        <label className="label">Reported By</label>
        <input className="input" value={form.reportedBy} onChange={set('reportedBy')} />
      </div>
      <div className="flex gap-3 justify-end pt-2">
        <button type="submit" disabled={mut.isPending} className="btn-primary">
          {mut.isPending ? 'Saving…' : id ? 'Update Case' : 'Create Case'}
        </button>
      </div>
    </form>
  );
}
