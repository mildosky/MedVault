import { motion } from 'framer-motion';
import { 
  FileText, Shield, ScrollText, AlertTriangle, 
  TrendingUp, Lock, Globe, Clock, ArrowRight,
  Activity, CheckCircle2
} from 'lucide-react';
import { MedicalRecord, Doctor, AuditEntry, WalletState } from '../types';
import { getCategoryIcon, getCategoryLabel, getCategoryColor } from '../store/appStore';

interface DashboardProps {
  records: MedicalRecord[];
  doctors: Doctor[];
  auditLog: AuditEntry[];
  wallet: WalletState;
  onNavigate: (page: string) => void;
}

export default function Dashboard({ records, doctors, auditLog, wallet, onNavigate }: DashboardProps) {
  const activeDoctors = doctors.filter(d => d.active).length;
  const recentAudits = auditLog.slice(0, 5);

  const stats = [
    { label: 'Medical Records', value: records.length, icon: FileText, color: '#2b8fff', page: 'records' },
    { label: 'Active Access Grants', value: activeDoctors, icon: Shield, color: '#10b981', page: 'access' },
    { label: 'Audit Events', value: auditLog.length, icon: ScrollText, color: '#8b5cf6', page: 'audit' },
    { label: 'Emergency Contacts', value: 3, icon: AlertTriangle, color: '#f59e0b', page: 'emergency' },
  ];

  if (!wallet.connected) {
    return (
      <div className="h-full flex flex-col">
        {/* Hero Section */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-sm"
                   style={{ backgroundColor: 'rgba(43, 143, 255, 0.1)', color: '#2b8fff', border: '1px solid rgba(43, 143, 255, 0.3)' }}>
                <Activity size={14} />
                Powered by Polygon Blockchain
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight" style={{ color: 'var(--text-primary)' }}>
                Your Medical Records,<br />
                <span style={{ background: 'linear-gradient(135deg, #2b8fff, #10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  Truly Yours
                </span>
              </h1>
              <p className="text-lg mb-8 max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
                Store, manage, and share your medical records with end-to-end encryption. 
                You control who sees your data, when, and for how long.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
            >
              {[
                { icon: Lock, title: 'Encrypted Storage', desc: 'AES-256 encryption on IPFS' },
                { icon: Shield, title: 'Access Control', desc: 'Smart contract permissions' },
                { icon: Globe, title: 'Decentralized', desc: 'No single point of failure' },
              ].map((feature, i) => (
                <div key={i} className="p-4 rounded-xl text-center" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                  <feature.icon size={24} className="mx-auto mb-2" style={{ color: '#2b8fff' }} />
                  <h3 className="font-medium text-sm mb-1" style={{ color: 'var(--text-primary)' }}>{feature.title}</h3>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{feature.desc}</p>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
                Connect your wallet to get started — it's free on Polygon
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Dashboard</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Welcome back. Here's your health data overview.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>Polygon Mainnet</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.button
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => onNavigate(stat.page)}
            className="p-4 rounded-xl text-left transition-all hover:scale-[1.02] group"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${stat.color}15` }}>
                <stat.icon size={20} style={{ color: stat.color }} />
              </div>
              <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: 'var(--text-muted)' }} />
            </div>
            <p className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{stat.value}</p>
            <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>{stat.label}</p>
          </motion.button>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Records */}
        <div className="lg:col-span-2 p-5 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold" style={{ color: 'var(--text-primary)' }}>Recent Records</h2>
            <button onClick={() => onNavigate('records')} className="text-sm flex items-center gap-1" style={{ color: '#2b8fff' }}>
              View all <ArrowRight size={14} />
            </button>
          </div>
          <div className="space-y-3">
            {records.slice(0, 4).map(record => (
              <div key={record.id} className="flex items-center gap-3 p-3 rounded-lg transition-all hover:bg-white/5" style={{ border: '1px solid var(--border-color)' }}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
                     style={{ backgroundColor: `${getCategoryColor(record.category)}15` }}>
                  {getCategoryIcon(record.category)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate" style={{ color: 'var(--text-primary)' }}>{record.title}</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{record.doctor} • {record.date}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-xs font-medium" style={{ backgroundColor: `${getCategoryColor(record.category)}15`, color: getCategoryColor(record.category) }}>
                    {getCategoryLabel(record.category)}
                  </span>
                  <Lock size={14} style={{ color: '#10b981' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="p-5 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold" style={{ color: 'var(--text-primary)' }}>Activity</h2>
            <button onClick={() => onNavigate('audit')} className="text-sm flex items-center gap-1" style={{ color: '#2b8fff' }}>
              View all <ArrowRight size={14} />
            </button>
          </div>
          <div className="space-y-3">
            {recentAudits.map(entry => (
              <div key={entry.id} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-2 h-2 rounded-full mt-1.5" style={{ 
                    backgroundColor: entry.action === 'record_created' ? '#10b981' :
                                     entry.action === 'access_granted' ? '#2b8fff' :
                                     entry.action === 'access_revoked' ? '#ef4444' :
                                     entry.action === 'emergency_access' ? '#f59e0b' : '#8b5cf6'
                  }} />
                  <div className="w-px flex-1 mt-1" style={{ backgroundColor: 'var(--border-color)' }} />
                </div>
                <div className="pb-3">
                  <p className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
                    {entry.action.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    {new Date(entry.timestamp).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Security Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="p-5 rounded-xl"
        style={{ 
          background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.08), rgba(43, 143, 255, 0.08))',
          border: '1px solid rgba(16, 185, 129, 0.2)'
        }}
      >
        <div className="flex items-center gap-3 mb-3">
          <CheckCircle2 size={20} style={{ color: '#10b981' }} />
          <h3 className="font-semibold" style={{ color: 'var(--text-primary)' }}>Security Status: All Systems Protected</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex items-center gap-2">
            <Clock size={14} style={{ color: 'var(--text-muted)' }} />
            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Last backup: 2 hours ago</span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp size={14} style={{ color: 'var(--text-muted)' }} />
            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Contract: v2.4.1 active</span>
          </div>
          <div className="flex items-center gap-2">
            <Lock size={14} style={{ color: 'var(--text-muted)' }} />
            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Encryption: AES-256-GCM</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
