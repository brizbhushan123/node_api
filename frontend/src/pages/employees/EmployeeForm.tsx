import { useState, type FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { employeesApi } from '../../api/employees';
import type { Employee } from '../../types';
import toast from 'react-hot-toast';

interface Props {
  initial?: Partial<Employee>;
  id?: string;
  onSuccess: () => void;
}

export function EmployeeForm({ initial, id, onSuccess }: Props) {
  const [form, setForm] = useState({
    firstName: initial?.firstName ?? '',
    lastName: initial?.lastName ?? '',
    email: initial?.email ?? '',
    phone: initial?.phone ?? '',
    role: initial?.role ?? 'employee',
    department: initial?.department ?? '',
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const mut = useMutation({
    mutationFn: (data: Partial<Employee>) => id ? employeesApi.update(id, data) : employeesApi.create(data),
    onSuccess: () => { toast.success(id ? 'Employee updated' : 'Employee added'); onSuccess(); },
    onError: () => toast.error('Failed to save employee'),
  });

  const handleSubmit = (e: FormEvent) => { e.preventDefault(); mut.mutate(form); };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">First name *</label>
          <input className="input" value={form.firstName} onChange={set('firstName')} required />
        </div>
        <div>
          <label className="label">Last name *</label>
          <input className="input" value={form.lastName} onChange={set('lastName')} required />
        </div>
      </div>
      <div>
        <label className="label">Email *</label>
        <input type="email" className="input" value={form.email} onChange={set('email')} required disabled={!!id} />
      </div>
      <div>
        <label className="label">Phone</label>
        <input type="tel" className="input" value={form.phone} onChange={set('phone')} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Role</label>
          <select className="input" value={form.role} onChange={set('role')}>
            <option value="employee">Employee</option>
            <option value="manager">Manager</option>
            <option value="admin">Admin</option>
            <option value="investigator">Investigator</option>
          </select>
        </div>
        <div>
          <label className="label">Department</label>
          <input className="input" value={form.department} onChange={set('department')} />
        </div>
      </div>
      <div className="flex justify-end pt-2">
        <button type="submit" disabled={mut.isPending} className="btn-primary">
          {mut.isPending ? 'Saving…' : id ? 'Update' : 'Add Employee'}
        </button>
      </div>
    </form>
  );
}
