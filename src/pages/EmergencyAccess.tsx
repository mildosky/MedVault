import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AlertTriangle, Plus, X, Clock, Shield, 
  Timer, UserCheck, Lock, Zap
} from 'lucide-react';
import { EmergencyContact } from '../types';

interface EmergencyAccessProps {
  contacts: EmergencyContact[];
  onAddContact: (contact: Omit<EmergencyContact, 'id' | 'active'>) => void;
}

export default function EmergencyAccess({ contacts, onAddContact }: EmergencyAccessProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [emergencyTriggered, setEmergencyTriggered] = useState(false);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Emergency Access</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Set up time-locked emergency access for trusted contacts
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-white transition-all hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}
        >
          <Plus size={18} />
          Add Contact
        </button>
      </div>

      {/* How It Works */}
      <div className="p-5 rounded-xl" style={{ 
        background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.08), rgba(239, 68, 68, 0.08))',
        border: '1px solid rgba(245, 158, 11, 0.2)'
      }}>
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle size={20} style={{ color: '#f59e0b' }} />
          <h3 className="font-semibold" style={{ color: 'var(--text-primary)' }}>How Emergency Access Works</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold"
                 style={{ backgroundColor: 'rgba(245, 158, 11, 0.2)', color: '#f59e0b' }}>1</div>
            <div>
              <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>Request Initiated</p>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Emergency contact requests access to your records</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold"
                 style={{ backgroundColor: 'rgba(245, 158, 11, 0.2)', color: '#f59e0b' }}>2</div>
            <div>
              <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>Time Lock Active</p>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>You have {contacts[0]?.timeLock || 24}h to cancel before access is granted</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold"
                 style={{ backgroundColor: 'rgba(245, 158, 11, 0.2)', color: '#f59e0b' }}>3</div>
            <div>
              <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>Access Granted</p>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>If not cancelled, temporary access is granted automatically</p>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Trigger */}
      <div className="p-5 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
        <h3 className="font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Quick Emergency Trigger</h3>
        <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
          In a medical emergency, trigger immediate access for emergency services. 
          Critical information (allergies, conditions) will be accessible to first responders.
        </p>
        <button
          onClick={() => setEmergencyTriggered(!emergencyTriggered)}
          className={`w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-white transition-all ${
            emergencyTriggered ? 'animate-pulse-glow' : ''
          }`}
          style={{ 
            background: emergencyTriggered 
              ? 'linear-gradient(135deg, #ef4444, #dc2626)' 
              : 'linear-gradient(135deg, #f59e0b, #d97706)'
          }}
        >
          {emergencyTriggered ? '🚨 EMERGENCY MODE ACTIVE — Cancel' : '🚨 Trigger Emergency Access'}
        </button>
        {emergencyTriggered && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-4 p-3 rounded-lg"
            style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)' }}
          >
            <p className="text-sm font-medium" style={{ color: '#ef4444' }}>
              ⚠️ Emergency mode activated. Critical health information is now accessible to emergency services.
            </p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
              Allergies, conditions, and medications visible. Auto-expires in 24 hours.
            </p>
          </motion.div>
        )}
      </div>

      {/* Emergency Contacts */}
      <div>
        <h3 className="font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Emergency Contacts</h3>
        <div className="space-y-3">
          {contacts.map((contact, i) => (
            <motion.div
              key={contact.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-4 rounded-xl flex items-center gap-4"
              style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
            >
              <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                   style={{ background: contact.timeLock === 0 ? 'linear-gradient(135deg, #ef4444, #dc2626)' : 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
                {contact.timeLock === 0 ? <Zap size={20} className="text-white" /> : <UserCheck size={20} className="text-white" />}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium" style={{ color: 'var(--text-primary)' }}>{contact.name}</h4>
                  <span className="px-2 py-0.5 rounded text-xs font-medium" style={{ 
                    backgroundColor: contact.active ? 'rgba(16, 185, 129, 0.15)' : 'rgba(107, 114, 128, 0.15)',
                    color: contact.active ? '#10b981' : '#6b7280'
                  }}>
                    {contact.active ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{contact.relationship}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                    <Timer size={12} /> Time lock: {contact.timeLock === 0 ? 'Immediate' : `${contact.timeLock} hours`}
                  </span>
                  <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                    {contact.walletAddress}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <Lock size={16} style={{ color: '#10b981' }} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Security Info */}
      <div className="p-4 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
        <div className="flex items-center gap-2 mb-2">
          <Shield size={18} style={{ color: '#2b8fff' }} />
          <h3 className="font-medium" style={{ color: 'var(--text-primary)' }}>Security Features</h3>
        </div>
        <ul className="space-y-2">
          {[
            'Time-locked access prevents unauthorized immediate access',
            'All emergency access events are recorded on-chain',
            'You receive notifications when access is requested',
            'Access automatically expires after the defined period',
            'Only critical health info is shared (allergies, conditions)',
          ].map((item, i) => (
            <li key={i} className="text-sm flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
              <Clock size={14} style={{ color: '#2b8fff' }} />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Add Contact Modal */}
      <AnimatePresence>
        {showAddModal && (
          <AddContactModal onClose={() => setShowAddModal(false)} onAdd={onAddContact} />
        )}
      </AnimatePresence>
    </div>
  );
}

function AddContactModal({ onClose, onAdd }: { onClose: () => void; onAdd: (contact: Omit<EmergencyContact, 'id' | 'active'>) => void }) {
  const [form, setForm] = useState({
    name: '',
    relationship: '',
    walletAddress: '',
    timeLock: 24,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(form);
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
          <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Add Emergency Contact</h2>
          <button onClick={onClose} style={{ color: 'var(--text-muted)' }}><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Contact Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
              style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
              placeholder="e.g., Spouse, Parent, Doctor"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Relationship</label>
            <input
              type="text"
              required
              value={form.relationship}
              onChange={e => setForm({ ...form, relationship: e.target.value })}
              className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
              style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
              placeholder="e.g., Spouse, Parent, Emergency Contact"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Wallet Address</label>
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

          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
              Time Lock (hours before access is granted)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="0"
                max="72"
                step="1"
                value={form.timeLock}
                onChange={e => setForm({ ...form, timeLock: parseInt(e.target.value) })}
                className="flex-1"
              />
              <span className="text-sm font-medium w-20 text-right" style={{ color: 'var(--text-primary)' }}>
                {form.timeLock === 0 ? 'Immediate' : `${form.timeLock}h`}
              </span>
            </div>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
              {form.timeLock === 0 
                ? '⚠️ Immediate access — use only for emergency services' 
                : `You have ${form.timeLock} hours to cancel if the request is unauthorized`}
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
              style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}
            >
              Add Contact
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
