import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Edit, Trash2, MessageSquare } from 'lucide-react';
import { casesApi } from '../../api/cases';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { Modal } from '../../components/Modal';
import { CaseForm } from './CaseForm';
import { formatDate, statusColor } from '../../utils/formatters';
import { useAuth } from '../../contexts/AuthContext';
import { can, type Role } from '../../utils/roles';
import toast from 'react-hot-toast';

export function CaseDetail() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const canDelete = can.deleteCase((user?.role ?? 'employee') as Role);
  const canManage = can.manageCases((user?.role ?? 'employee') as Role);
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [showEdit, setShowEdit] = useState(false);
  const [note, setNote] = useState('');

  const { data: caseData, isLoading } = useQuery({
    queryKey: ['case', id],
    queryFn: () => casesApi.get(id!).then(r => r.data.data),
    enabled: !!id,
  });

  const deleteMut = useMutation({
    mutationFn: () => casesApi.delete(id!),
    onSuccess: () => { navigate('/cases'); toast.success('Case deleted'); },
    onError: () => toast.error('Failed to delete case'),
  });

  const noteMut = useMutation({
    mutationFn: () => casesApi.addNote(id!, note),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['case', id] }); setNote(''); toast.success('Note added'); },
    onError: () => toast.error('Failed to add note'),
  });

  if (isLoading) return <LoadingSpinner />;
  if (!caseData) return <div className="card text-center text-gray-500">Case not found</div>;

  const c = caseData;

  return (
    <div className="space-y-4 max-w-4xl">
      <div className="flex items-center gap-3">
        <Link to="/cases" className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100"><ArrowLeft className="h-5 w-5" /></Link>
        <div className="flex-1">
          <h2 className="text-xl font-semibold text-gray-900">{c.title}</h2>
          <p className="text-sm text-gray-500">{c.caseNumber}</p>
        </div>
        <div className="flex gap-2">
          {canManage && <button onClick={() => setShowEdit(true)} className="btn-secondary"><Edit className="h-4 w-4" /> Edit</button>}
          {canDelete && <button onClick={() => { if (confirm('Delete?')) deleteMut.mutate(); }} className="btn-danger"><Trash2 className="h-4 w-4" /></button>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card space-y-3">
          <h3 className="font-semibold text-gray-900">Case Details</h3>
          <div className="grid grid-cols-2 gap-y-2 text-sm">
            <span className="text-gray-500">Status</span>
            <span className={`badge ${statusColor(c.status)} w-fit`}>{c.status.replace('_', ' ')}</span>
            <span className="text-gray-500">Priority</span>
            <span className={`badge ${statusColor(c.priority)} w-fit`}>{c.priority}</span>
            <span className="text-gray-500">Location</span>
            <span className="text-gray-800">{c.location || '—'}</span>
            <span className="text-gray-500">Reported By</span>
            <span className="text-gray-800">{c.reportedBy || '—'}</span>
            <span className="text-gray-500">Created</span>
            <span className="text-gray-800">{formatDate(c.createdAt)}</span>
          </div>
          {c.description && (
            <div className="pt-2 border-t border-gray-100">
              <p className="text-xs text-gray-500 mb-1">Description</p>
              <p className="text-sm text-gray-800 whitespace-pre-wrap">{c.description}</p>
            </div>
          )}
        </div>

        <div className="card space-y-3">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
            <MessageSquare className="h-4 w-4" /> Notes ({c.notes?.length ?? 0})
          </h3>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {(!c.notes || c.notes.length === 0) ? (
              <p className="text-sm text-gray-400">No notes yet</p>
            ) : c.notes.map(n => (
              <div key={n._id} className="bg-gray-50 rounded-lg p-3">
                <p className="text-sm text-gray-800">{n.content}</p>
                <p className="text-xs text-gray-400 mt-1">{formatDate(n.createdAt)}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-2 pt-2 border-t border-gray-100">
            <input
              className="input flex-1 text-sm"
              placeholder="Add a note…"
              value={note}
              onChange={e => setNote(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && note.trim()) noteMut.mutate(); }}
            />
            <button
              onClick={() => note.trim() && noteMut.mutate()}
              disabled={!note.trim() || noteMut.isPending}
              className="btn-primary"
            >Add</button>
          </div>
        </div>
      </div>

      <Modal open={showEdit} onClose={() => setShowEdit(false)} title="Edit Case" size="lg">
        <CaseForm
          initial={c}
          id={c._id}
          onSuccess={() => { setShowEdit(false); qc.invalidateQueries({ queryKey: ['case', id] }); }}
        />
      </Modal>
    </div>
  );
}
