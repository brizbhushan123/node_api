import { useState, type FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { todosApi } from '../../api/todos';
import type { Todo } from '../../types';
import toast from 'react-hot-toast';

interface Props {
  initial?: Partial<Todo>;
  id?: string;
  onSuccess: () => void;
}

export function TodoForm({ initial, id, onSuccess }: Props) {
  const [form, setForm] = useState({
    title: initial?.title ?? '',
    description: initial?.description ?? '',
    priority: initial?.priority ?? 'medium',
    status: initial?.status ?? 'pending',
    dueDate: initial?.dueDate?.slice(0, 10) ?? '',
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const mut = useMutation({
    mutationFn: (data: Partial<Todo>) => id ? todosApi.update(id, data) : todosApi.create(data),
    onSuccess: () => { toast.success(id ? 'Updated' : 'To-do created'); onSuccess(); },
    onError: () => toast.error('Failed to save'),
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    mut.mutate({ ...form, dueDate: form.dueDate || undefined } as Partial<Todo>);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="label">Title *</label>
        <input className="input" value={form.title} onChange={set('title')} required />
      </div>
      <div>
        <label className="label">Description</label>
        <textarea className="input" value={form.description} onChange={set('description')} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Priority</label>
          <select className="input" value={form.priority} onChange={set('priority')}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div>
          <label className="label">Status</label>
          <select className="input" value={form.status} onChange={set('status')}>
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>
      <div>
        <label className="label">Due Date</label>
        <input type="date" className="input" value={form.dueDate} onChange={set('dueDate')} />
      </div>
      <div className="flex justify-end pt-2">
        <button type="submit" disabled={mut.isPending} className="btn-primary">
          {mut.isPending ? 'Saving…' : id ? 'Update' : 'Create To-Do'}
        </button>
      </div>
    </form>
  );
}
