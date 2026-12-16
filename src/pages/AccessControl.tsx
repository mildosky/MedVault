import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, Plus, X, Clock, CheckCircle2, XCircle, 
  UserPlus, Key, Calendar
} from 'lucide-react';
import { Doctor } from '../types';

interface AccessControlProps {
  doctors: Doctor[];
  onGrantAccess: (doctor: Omit<Doctor, 'id' | 'grantedDate' | 'active'>) => void;
  onRevokeAccess: (doctorId: string) => void;
}

export default function AccessControl({ doctors, onGrantAccess, onRevokeAccess }: AccessControlProps) {
  const [showGrantModal, setShowGrantModal] = useState(false);
  const [filter, setFilter] = useState<'all' | 'active' | 'expired'>('all');

  const filteredDoctors = doctors.filter(d => {
    if (filter === 'active') return d.active;
    if (filter === 'expired') return !d.active;
    return true;
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Access Control</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Manage who can access your medical records via smart contract permissions
          </p>
        </div>
        <button
          onClick={() => setShowGrantModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-white transition-all hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}
        >
          <UserPlus size={18} />
          Grant Access
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
          <div className="flex items-center gap-2 mb-2">
            <Shield size={18} style={{ color: '#2b8fff' }} />
            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Total Grants</span>
          </div>
          <p className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{doctors.length}</p>
        </div>
        <div className="p-4 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 size={18} style={{ color: '#10b981' }} />
            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Active</span>
          </div>
          <p className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{doctors.filter(d => d.active).length}</p>
        </div>
        <div className="p-4 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
          <div className="flex items-center gap-2 mb-2">
            <XCircle size={18} style={{ color: '#ef4444' }} />
            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Expired/Revoked</span>
          </div>
          <p className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{doctors.filter(d => !d.active).length}</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {(['all', 'active', 'expired'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize"
            style={{
              backgroundColor: filter === f ? 'rgba(43, 143, 255, 0.15)' : 'var(--bg-card)',
              color: filter === f ? '#2b8fff' : 'var(--text-secondary)',
              border: filter === f ? '1px solid rgba(43, 143, 255, 0.3)' : '1px solid var(--border-color)',
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Doctors List */}
      <div className="space-y-3">
        {filteredDoctors.map((doctor, i) => (
          <motion.div
            key={doctor.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="p-4 rounded-xl flex items-center gap-4"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
          >
            <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                 style={{ background: doctor.active ? 'linear-gradient(135deg, #2b8fff, #10b981)' : 'var(--bg-secondary)' }}>
              <span className="text-lg font-bold text-white">{doctor.name.charAt(4)}</span>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-medium" style={{ color: 'var(--text-primary)' }}>{doctor.name}</h3>
                {doctor.active ? (
                  <span className="px-2 py-0.5 rounded text-xs font-medium" style={{ backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
                    Active
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded text-xs font-medium" style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', color: '#ef4444' }}>
                    Expired
                  </span>
                )}
              </div>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{doctor.specialty} • {doctor.hospital}</p>
              <div className="flex items-center gap-4 mt-1">
                <span className="text-xs flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                  <Key size={12} /> {doctor.accessLevel === 'read_write' ? 'Read & Write' : 'Read Only'}
                </span>
                <span className="text-xs flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                  <Calendar size={12} /> Granted: {doctor.grantedDate}
                </span>
                <span className="text-xs flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                  <Clock size={12} /> Expires: {doctor.expiresAt}
                </span>
              </div>
              <p className="text-xs font-mono mt-1" style={{ color: 'var(--text-muted)' }}>Wallet: {doctor.walletAddress}</p>
            </div>

            <div className="flex gap-2 flex-shrink-0">
              {doctor.active ? (
                <button
                  onClick={() => onRevokeAccess(doctor.id)}
                  className="px-3 py-2 rounded-lg text-sm font-medium transition-all"
                  style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.3)' }}
                >
                  Revoke
                </button>
              ) : (
                <button
                  className="px-3 py-2 rounded-lg text-sm font-medium transition-all"
                  style={{ backgroundColor: 'rgba(43, 143, 255, 0.1)', color: '#2b8fff', border: '1px solid rgba(43, 143, 255, 0.3)' }}
                >
                  Renew
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Grant Access Modal */}
      <AnimatePresence>
        {showGrantModal && (
          <GrantAccessModal onClose={() => setShowGrantModal(false)} onGrant={onGrantAccess} />
        )}
      </AnimatePresence>
    </div>
  );
}

function GrantAccessModal({ onClose, onGrant }: { onClose: () => void; onGrant: (doctor: Omit<Doctor, 'id' | 'grantedDate' | 'active'>) => void }) {
  const [form, setForm] = useState({
    name: '',
    specialty: '',
    hospital: '',
    walletAddress: '',
    accessLevel: 'read' as 'read' | 'read_write',
    expiresAt: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGrant(form);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl p-6"
        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Grant Access</h2>
          <button onClick={onClose} style={{ color: 'var(--text-muted)' }}><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Doctor Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
              style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
              placeholder="Dr. John Smith"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Specialty</label>
              <input
                type="text"
                required
                value={form.specialty}
                onChange={e => setForm({ ...form, specialty: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                placeholder="Cardiology"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Hospital</label>
              <input
                type="text"
                required
                value={form.hospital}
                onChange={e => setForm({ ...form, hospital: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                placeholder="City Hospital"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Doctor's Wallet Address</label>
            <input
              type="text"
              required
              value={form.walletAddress}
              onChange={e => setForm({ ...form, walletAddress: e.target.value })}
              className="w-full px-3 py-2.5 rounded-lg text-sm font-mono outline-none"
              style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
              placeholder="0x..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Access Level</label>
              <select
                value={form.accessLevel}
                onChange={e => setForm({ ...form, accessLevel: e.target.value as 'read' | 'read_write' })}
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
              >
                <option value="read">Read Only</option>
                <option value="read_write">Read & Write</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Expires</label>
              <input
                type="date"
                required
                value={form.expiresAt}
                onChange={e => setForm({ ...form, expiresAt: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
              />
            </div>
          </div>

          <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              🔐 This will create a new access grant on the smart contract. The doctor will be able to decrypt and view your records using their wallet key. Access will automatically expire on the date specified.
            </p>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-lg font-medium transition-all"
              style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-lg font-medium text-white transition-all hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}
            >
              Grant Access
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
