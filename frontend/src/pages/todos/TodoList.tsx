import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2, CheckCircle, Circle, Edit } from 'lucide-react';
import { todosApi } from '../../api/todos';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { Pagination } from '../../components/Pagination';
import { Modal } from '../../components/Modal';
import { formatDate, statusColor } from '../../utils/formatters';
import type { Todo } from '../../types';
import toast from 'react-hot-toast';
import { TodoForm } from './TodoForm';

export function TodoList() {
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Todo | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['todos', page, status],
    queryFn: () => todosApi.list({ page, limit: 10, status: status || undefined })
      .then(r => ({ data: (r.data.data ?? []) as Todo[], totalPages: r.data.meta?.totalPages ?? 1 })),
  });

  const deleteMut = useMutation({
    mutationFn: todosApi.delete,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['todos'] }); toast.success('Deleted'); },
  });

  const toggleMut = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => todosApi.update(id, { status } as Partial<Todo>),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['todos'] }),
  });

  const todos: Todo[] = data?.data ?? [];
  const closeForm = () => { setShowForm(false); setEditing(null); };

  return (
    <div className="space-y-4">
      <div className="flex gap-3 justify-between">
        <select className="input w-40" value={status} onChange={e => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          <Plus className="h-4 w-4" /> New To-Do
        </button>
      </div>

      {isLoading ? <LoadingSpinner /> : (
        <div className="space-y-2">
          {todos.length === 0 ? (
            <div className="card text-center text-gray-400 py-10">No to-dos yet</div>
          ) : todos.map(todo => (
            <div key={todo._id} className="card flex items-start gap-3 py-3 px-4">
              <button
                onClick={() => toggleMut.mutate({
                  id: todo._id,
                  status: todo.status === 'completed' ? 'pending' : 'completed',
                })}
                className="mt-0.5 text-gray-400 hover:text-green-600 shrink-0"
              >
                {todo.status === 'completed'
                  ? <CheckCircle className="h-5 w-5 text-green-500" />
                  : <Circle className="h-5 w-5" />
                }
              </button>
              <div className="flex-1 min-w-0">
                <p className={`font-medium text-gray-900 ${todo.status === 'completed' ? 'line-through text-gray-400' : ''}`}>
                  {todo.title}
                </p>
                {todo.description && <p className="text-sm text-gray-500 mt-0.5">{todo.description}</p>}
                <div className="flex items-center gap-2 mt-1">
                  <span className={`badge ${statusColor(todo.priority)}`}>{todo.priority}</span>
                  <span className={`badge ${statusColor(todo.status)}`}>{todo.status.replace('_', ' ')}</span>
                  {todo.dueDate && <span className="text-xs text-gray-400">Due {formatDate(todo.dueDate)}</span>}
                </div>
              </div>
              <div className="flex gap-1 shrink-0">
                <button onClick={() => { setEditing(todo); setShowForm(true); }} className="p-1.5 rounded hover:bg-gray-100 text-gray-400 hover:text-primary-600">
                  <Edit className="h-4 w-4" />
                </button>
                <button onClick={() => { if (confirm('Delete?')) deleteMut.mutate(todo._id); }} className="p-1.5 rounded hover:bg-red-50 text-gray-400 hover:text-red-600">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={data?.totalPages ?? 1} onChange={setPage} />

      <Modal open={showForm} onClose={closeForm} title={editing ? 'Edit To-Do' : 'New To-Do'}>
        <TodoForm
          initial={editing ?? undefined}
          id={editing?._id}
          onSuccess={() => { closeForm(); qc.invalidateQueries({ queryKey: ['todos'] }); }}
        />
      </Modal>
    </div>
  );
}
