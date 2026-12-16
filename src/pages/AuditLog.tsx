import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ScrollText, ExternalLink, Search, Filter,
  FileText, Shield, ShieldOff, AlertTriangle, RefreshCw
} from 'lucide-react';
import { AuditEntry, AuditAction } from '../types';

interface AuditLogProps {
  auditLog: AuditEntry[];
}

const actionConfig: Record<AuditAction, { icon: typeof FileText; color: string; label: string }> = {
  record_created: { icon: FileText, color: '#10b981', label: 'Record Created' },
  record_accessed: { icon: FileText, color: '#2b8fff', label: 'Record Accessed' },
  access_granted: { icon: Shield, color: '#2b8fff', label: 'Access Granted' },
  access_revoked: { icon: ShieldOff, color: '#ef4444', label: 'Access Revoked' },
  emergency_access: { icon: AlertTriangle, color: '#f59e0b', label: 'Emergency Access' },
  record_updated: { icon: RefreshCw, color: '#8b5cf6', label: 'Record Updated' },
  record_shared: { icon: FileText, color: '#06b6d4', label: 'Record Shared' },
};

export default function AuditLog({ auditLog }: AuditLogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [actionFilter, setActionFilter] = useState<string>('all');

  const filteredLog = auditLog.filter(entry => {
    const matchesSearch = entry.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          entry.actor.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (entry.recordTitle?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);
    const matchesAction = actionFilter === 'all' || entry.action === actionFilter;
    return matchesSearch && matchesAction;
  });

  const actions = Object.entries(actionConfig).map(([key, config]) => ({
    value: key,
    label: config.label,
    color: config.color,
  }));

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Audit Log</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
          Complete on-chain history of all record access and permission changes
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-3 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Total Events</p>
          <p className="text-xl font-bold mt-1" style={{ color: 'var(--text-primary)' }}>{auditLog.length}</p>
        </div>
        <div className="p-3 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Access Events</p>
          <p className="text-xl font-bold mt-1" style={{ color: 'var(--text-primary)' }}>
            {auditLog.filter(e => e.action === 'record_accessed').length}
          </p>
        </div>
        <div className="p-3 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Permission Changes</p>
          <p className="text-xl font-bold mt-1" style={{ color: 'var(--text-primary)' }}>
            {auditLog.filter(e => e.action === 'access_granted' || e.action === 'access_revoked').length}
          </p>
        </div>
        <div className="p-3 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Emergency Events</p>
          <p className="text-xl font-bold mt-1" style={{ color: 'var(--text-primary)' }}>
            {auditLog.filter(e => e.action === 'emergency_access').length}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            placeholder="Search audit log..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm outline-none"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
          />
        </div>
        <div className="relative">
          <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
          <select
            value={actionFilter}
            onChange={e => setActionFilter(e.target.value)}
            className="pl-9 pr-8 py-2.5 rounded-lg text-sm outline-none appearance-none cursor-pointer"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
          >
            <option value="all">All Actions</option>
            {actions.map(action => (
              <option key={action.value} value={action.value}>{action.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Timeline */}
      <div className="space-y-3">
        {filteredLog.map((entry, i) => {
          const config = actionConfig[entry.action];
          const Icon = config.icon;
          return (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="p-4 rounded-xl flex gap-4"
              style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                   style={{ backgroundColor: `${config.color}15` }}>
                <Icon size={18} style={{ color: config.color }} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 rounded text-xs font-medium" 
                        style={{ backgroundColor: `${config.color}15`, color: config.color }}>
                    {config.label}
                  </span>
                  {entry.recordTitle && (
                    <span className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                      — {entry.recordTitle}
                    </span>
                  )}
                </div>
                <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{entry.details}</p>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    By: <span style={{ color: 'var(--text-secondary)' }}>{entry.actor}</span>
                  </span>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {new Date(entry.timestamp).toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="text-right flex-shrink-0">
                <p className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                  Block #{entry.blockNumber.toLocaleString()}
                </p>
                <button className="text-xs flex items-center gap-1 mt-1 hover:underline" style={{ color: '#2b8fff' }}>
                  <ExternalLink size={12} />
                  Tx
                </button>
                <p className="text-xs font-mono mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {entry.txHash.substring(0, 10)}...
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filteredLog.length === 0 && (
        <div className="text-center py-12">
          <ScrollText size={48} className="mx-auto mb-4" style={{ color: 'var(--text-muted)' }} />
          <p className="font-medium" style={{ color: 'var(--text-secondary)' }}>No audit entries found</p>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Try adjusting your search or filters</p>
        </div>
      )}

      {/* Info Banner */}
      <div className="p-4 rounded-xl" style={{ backgroundColor: 'rgba(43, 143, 255, 0.08)', border: '1px solid rgba(43, 143, 255, 0.2)' }}>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          🔗 All events are recorded on the Polygon blockchain and are permanently immutable. 
          Every access, permission change, and emergency event is cryptographically verifiable.
        </p>
      </div>
    </div>
  );
}
