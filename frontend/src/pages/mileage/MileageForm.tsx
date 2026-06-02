import { useState, type FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { mileageApi } from '../../api/mileage';
import type { Mileage } from '../../types';
import toast from 'react-hot-toast';

interface Props {
  initial?: Partial<Mileage>;
  id?: string;
  onSuccess: () => void;
}

export function MileageForm({ initial, id, onSuccess }: Props) {
  const [form, setForm] = useState({
    date: initial?.date?.slice(0, 10) ?? new Date().toISOString().slice(0, 10),
    startLocation: initial?.startLocation ?? '',
    endLocation: initial?.endLocation ?? '',
    distance: String(initial?.distance ?? ''),
    purpose: initial?.purpose ?? '',
    rate: String(initial?.rate ?? ''),
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const mut = useMutation({
    mutationFn: (data: Partial<Mileage>) => id ? mileageApi.update(id, data) : mileageApi.create(data),
    onSuccess: () => { toast.success(id ? 'Updated' : 'Mileage logged'); onSuccess(); },
    onError: () => toast.error('Failed to save'),
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    mut.mutate({
      ...form,
      distance: Number(form.distance),
      rate: form.rate ? Number(form.rate) : undefined,
    } as Partial<Mileage>);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="label">Date *</label>
        <input type="date" className="input" value={form.date} onChange={set('date')} required />
      </div>
      <div>
        <label className="label">Start Location *</label>
        <input className="input" value={form.startLocation} onChange={set('startLocation')} required />
      </div>
      <div>
        <label className="label">End Location *</label>
        <input className="input" value={form.endLocation} onChange={set('endLocation')} required />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Distance (km) *</label>
          <input type="number" min="0" step="0.1" className="input" value={form.distance} onChange={set('distance')} required />
        </div>
        <div>
          <label className="label">Rate per km (₹)</label>
          <input type="number" min="0" step="0.01" className="input" value={form.rate} onChange={set('rate')} />
        </div>
      </div>
      <div>
        <label className="label">Purpose *</label>
        <input className="input" value={form.purpose} onChange={set('purpose')} required />
      </div>
      <div className="flex justify-end pt-2">
        <button type="submit" disabled={mut.isPending} className="btn-primary">
          {mut.isPending ? 'Saving…' : id ? 'Update' : 'Log Mileage'}
        </button>
      </div>
    </form>
  );
}
