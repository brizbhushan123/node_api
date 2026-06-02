import { useState, type FormEvent } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { profileApi } from '../../api/profile';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { useAuth } from '../../contexts/AuthContext';
import { initials } from '../../utils/formatters';
import toast from 'react-hot-toast';

export function Profile() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [pwForm, setPwForm] = useState({ oldPassword: '', newPassword: '', confirm: '' });
  const [tab, setTab] = useState<'profile' | 'security'>('profile');

  const { data: profile, isLoading } = useQuery({
    queryKey: ['profile'],
    queryFn: () => profileApi.get().then(r => r.data.data as Record<string, string>),
  });

  const [profileForm, setProfileForm] = useState({
    bio: '', address: '', city: '', state: '', country: '', zipCode: '',
  });

  const updateMut = useMutation({
    mutationFn: profileApi.update,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['profile'] }); toast.success('Profile updated'); },
    onError: () => toast.error('Update failed'),
  });

  const pwMut = useMutation({
    mutationFn: ({ old: o, nw }: { old: string; nw: string }) => profileApi.changePassword(o, nw),
    onSuccess: () => { toast.success('Password changed'); setPwForm({ oldPassword: '', newPassword: '', confirm: '' }); },
    onError: (err: unknown) => {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Password change failed';
      toast.error(msg);
    },
  });

  if (isLoading) return <LoadingSpinner />;

  const name = [user?.firstName, user?.lastName].filter(Boolean).join(' ') || user?.authId || '';

  const handleProfileSubmit = (e: FormEvent) => {
    e.preventDefault();
    updateMut.mutate(profileForm);
  };

  const handlePwSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirm) { toast.error('Passwords do not match'); return; }
    pwMut.mutate({ old: pwForm.oldPassword, nw: pwForm.newPassword });
  };

  const p = profile ?? {};

  return (
    <div className="max-w-2xl space-y-6">
      <div className="card flex items-center gap-5">
        <div className="h-20 w-20 rounded-full bg-primary-600 flex items-center justify-center text-white text-2xl font-bold">
          {initials(name)}
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-900">{name}</h2>
          <p className="text-sm text-gray-500">{p.email}</p>
          <p className="text-xs text-gray-400 capitalize mt-0.5">{user?.role?.replace('_', ' ')}</p>
          {user?.organizationName && (
            <p className="text-xs text-gray-400">{user.organizationName}</p>
          )}
        </div>
      </div>

      <div className="flex gap-1 border-b border-gray-200">
        {(['profile', 'security'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium capitalize ${tab === t ? 'border-b-2 border-primary-600 text-primary-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'profile' && (
        <form onSubmit={handleProfileSubmit} className="card space-y-4">
          <h3 className="font-semibold text-gray-900">Profile Information</h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">First Name</label>
              <input className="input" defaultValue={p.firstName ?? ''} onChange={e => setProfileForm(f => ({ ...f, firstName: e.target.value }))} />
            </div>
            <div>
              <label className="label">Last Name</label>
              <input className="input" defaultValue={p.lastName ?? ''} onChange={e => setProfileForm(f => ({ ...f, lastName: e.target.value }))} />
            </div>
          </div>
          <div>
            <label className="label">Phone</label>
            <input className="input" defaultValue={p.phoneNumber ?? ''} onChange={e => setProfileForm(f => ({ ...f, phoneNumber: e.target.value }))} />
          </div>
          <div>
            <label className="label">Address</label>
            <input className="input" defaultValue={p.address ?? ''} onChange={e => setProfileForm(f => ({ ...f, address: e.target.value }))} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">City</label>
              <input className="input" defaultValue={p.city ?? ''} onChange={e => setProfileForm(f => ({ ...f, city: e.target.value }))} />
            </div>
            <div>
              <label className="label">State</label>
              <input className="input" defaultValue={p.state ?? ''} onChange={e => setProfileForm(f => ({ ...f, state: e.target.value }))} />
            </div>
            <div>
              <label className="label">Country</label>
              <input className="input" defaultValue={p.country ?? ''} onChange={e => setProfileForm(f => ({ ...f, country: e.target.value }))} />
            </div>
            <div>
              <label className="label">Postal Code</label>
              <input className="input" defaultValue={p.postalCode ?? ''} onChange={e => setProfileForm(f => ({ ...f, postalCode: e.target.value }))} />
            </div>
          </div>
          <div className="flex justify-end">
            <button type="submit" disabled={updateMut.isPending} className="btn-primary">
              {updateMut.isPending ? 'Saving…' : 'Save Changes'}
            </button>
          </div>
        </form>
      )}

      {tab === 'security' && (
        <form onSubmit={handlePwSubmit} className="card space-y-4">
          <h3 className="font-semibold text-gray-900">Change Password</h3>
          <div>
            <label className="label">Current Password</label>
            <input type="password" className="input" value={pwForm.oldPassword} onChange={e => setPwForm(f => ({ ...f, oldPassword: e.target.value }))} required />
          </div>
          <div>
            <label className="label">New Password</label>
            <input type="password" className="input" value={pwForm.newPassword} onChange={e => setPwForm(f => ({ ...f, newPassword: e.target.value }))} required minLength={8} />
          </div>
          <div>
            <label className="label">Confirm New Password</label>
            <input type="password" className="input" value={pwForm.confirm} onChange={e => setPwForm(f => ({ ...f, confirm: e.target.value }))} required />
          </div>
          <div className="flex justify-end">
            <button type="submit" disabled={pwMut.isPending} className="btn-primary">
              {pwMut.isPending ? 'Updating…' : 'Change Password'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
