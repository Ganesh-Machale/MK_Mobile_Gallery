import { useState } from 'react';
import GlassCard from '../../components/common/GlassCard';
import GlassButton from '../../components/common/GlassButton';
import ErrorMessage from '../../components/common/ErrorMessage';
import ToastNotification from '../../components/common/ToastNotification';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

export default function Settings() {
  const { admin } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await api.post('/api/auth/change-password', { currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      setToast({ type: 'success', message: 'Admin password updated successfully.' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1730]">
          Admin <span className="text-gradient-blue">Settings</span>
        </h1>
        <p className="text-sm text-[#475569]">Manage your administrator account security.</p>
      </div>

      <GlassCard className="p-6 space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-[#168BFF]">Account</p>
        <p className="text-base font-bold text-[#0B1730]">{admin?.name}</p>
        <p className="text-sm text-[#475569]">{admin?.email}</p>
      </GlassCard>

      <GlassCard className="p-6 space-y-4">
        <h2 className="text-base font-bold text-[#0B1730]">Change Password</h2>
        <form onSubmit={handleChangePassword} className="space-y-4">
          <ErrorMessage message={error} />
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Current Password
            </label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              New Password (minimum 8 characters)
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730]"
            />
          </div>
          <GlassButton type="submit" variant="primary" disabled={submitting}>
            {submitting ? 'Updating...' : 'Update Password'}
          </GlassButton>
        </form>
      </GlassCard>

      <ToastNotification toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
