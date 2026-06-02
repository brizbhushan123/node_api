import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Search, Trash2, Edit, UserCheck, UserX } from 'lucide-react';
import { employeesApi } from '../../api/employees';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { Pagination } from '../../components/Pagination';
import { Modal } from '../../components/Modal';
import { EmployeeForm } from './EmployeeForm';
import { formatDate, initials } from '../../utils/formatters';
import type { Employee } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { can, type Role } from '../../utils/roles';
import toast from 'react-hot-toast';

export function EmployeeList() {
  const { user } = useAuth();
  const canManage = can.manageEmployees((user?.role ?? 'employee') as Role);
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Employee | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['employees', page, search],
    queryFn: () => employeesApi.list({ page, limit: 10, search: search || undefined })
      .then(r => ({ data: (r.data.data ?? []) as Employee[], totalPages: r.data.meta?.totalPages ?? 1 })),
  });

  const deleteMut = useMutation({
    mutationFn: employeesApi.delete,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['employees'] }); toast.success('Employee removed'); },
    onError: () => toast.error('Failed to delete employee'),
  });

  const employees: Employee[] = data?.data ?? [];

  const openEdit = (e: Employee) => { setEditing(e); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditing(null); };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            className="input pl-9"
            placeholder="Search employees…"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
          />
        </div>
        {canManage && (
          <button onClick={() => setShowForm(true)} className="btn-primary">
            <Plus className="h-4 w-4" /> Add Employee
          </button>
        )}
      </div>

      <div className="card p-0 overflow-hidden">
        {isLoading ? <LoadingSpinner /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {['Employee', 'Email', 'Role', 'Department', 'Status', 'Joined', ''].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {employees.length === 0 ? (
                  <tr><td colSpan={7} className="text-center py-10 text-gray-400">No employees found</td></tr>
                ) : employees.map(emp => (
                  <tr key={emp._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-semibold">
                          {initials(`${emp.firstName} ${emp.lastName}`)}
                        </div>
                        <span className="font-medium text-gray-900">{emp.firstName} {emp.lastName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{emp.email}</td>
                    <td className="px-4 py-3 text-gray-600">{emp.role}</td>
                    <td className="px-4 py-3 text-gray-600">{emp.department || '—'}</td>
                    <td className="px-4 py-3">
                      {emp.isActive
                        ? <span className="badge bg-green-100 text-green-800 flex items-center gap-1 w-fit"><UserCheck className="h-3 w-3" />Active</span>
                        : <span className="badge bg-gray-100 text-gray-600 flex items-center gap-1 w-fit"><UserX className="h-3 w-3" />Inactive</span>
                      }
                    </td>
                    <td className="px-4 py-3 text-gray-500">{formatDate(emp.createdAt)}</td>
                    <td className="px-4 py-3">
                      {canManage && (
                        <div className="flex gap-2">
                          <button onClick={() => openEdit(emp)} className="p-1.5 rounded hover:bg-gray-100 text-gray-500 hover:text-primary-600">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => { if (confirm('Remove employee?')) deleteMut.mutate(emp._id); }}
                            className="p-1.5 rounded hover:bg-red-50 text-gray-500 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Pagination page={page} totalPages={data?.totalPages ?? 1} onChange={setPage} />

      <Modal open={showForm} onClose={closeForm} title={editing ? 'Edit Employee' : 'Add Employee'}>
        <EmployeeForm
          initial={editing ?? undefined}
          id={editing?._id}
          onSuccess={() => { closeForm(); qc.invalidateQueries({ queryKey: ['employees'] }); }}
        />
      </Modal>
    </div>
  );
}
