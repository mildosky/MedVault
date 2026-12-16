import { motion } from 'framer-motion';
import { 
  LayoutDashboard, FileText, Shield, ScrollText, 
  AlertTriangle, Code, ChevronLeft, ChevronRight, 
  Wallet, Activity
} from 'lucide-react';
import { WalletState } from '../types';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  collapsed: boolean;
  onToggle: () => void;
  wallet: WalletState;
  onConnectClick: () => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'records', label: 'Medical Records', icon: FileText },
  { id: 'access', label: 'Access Control', icon: Shield },
  { id: 'audit', label: 'Audit Log', icon: ScrollText },
  { id: 'emergency', label: 'Emergency', icon: AlertTriangle },
  { id: 'contract', label: 'Smart Contract', icon: Code },
];

export default function Sidebar({ currentPage, onNavigate, collapsed, onToggle, wallet, onConnectClick }: SidebarProps) {
  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ duration: 0.3 }}
      className="h-full flex flex-col relative"
      style={{ 
        backgroundColor: 'var(--bg-secondary)', 
        borderRight: '1px solid var(--border-color)' 
      }}
    >
      {/* Logo */}
      <div className="p-4 flex items-center gap-3" style={{ borderBottom: '1px solid var(--border-color)' }}>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" 
             style={{ background: 'linear-gradient(135deg, #2b8fff, #10b981)' }}>
          <Activity size={22} className="text-white" />
        </div>
        {!collapsed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <h1 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>MedVault</h1>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Decentralized Records</p>
          </motion.div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
                isActive ? 'text-white' : ''
              }`}
              style={{
                backgroundColor: isActive ? 'rgba(43, 143, 255, 0.15)' : 'transparent',
                color: isActive ? '#2b8fff' : 'var(--text-secondary)',
                border: isActive ? '1px solid rgba(43, 143, 255, 0.3)' : '1px solid transparent',
              }}
              title={collapsed ? item.label : undefined}
            >
              <Icon size={20} className="flex-shrink-0" />
              {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Wallet Section */}
      <div className="p-3" style={{ borderTop: '1px solid var(--border-color)' }}>
        {wallet.connected ? (
          <div className="px-3 py-2.5 rounded-lg" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              {!collapsed && <span className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>Connected</span>}
            </div>
            {!collapsed && (
              <>
                <p className="text-xs mt-1 font-mono" style={{ color: 'var(--text-muted)' }}>{wallet.address}</p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{wallet.balance} MATIC</p>
              </>
            )}
          </div>
        ) : (
          <button
            onClick={onConnectClick}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all"
            style={{ 
              background: 'linear-gradient(135deg, #2b8fff, #1470f5)',
              color: 'white'
            }}
            title={collapsed ? 'Connect Wallet' : undefined}
          >
            <Wallet size={20} className="flex-shrink-0" />
            {!collapsed && <span className="text-sm font-medium">Connect Wallet</span>}
          </button>
        )}
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full flex items-center justify-center z-10"
        style={{ 
          backgroundColor: 'var(--bg-card)', 
          border: '1px solid var(--border-color)',
          color: 'var(--text-secondary)'
        }}
      >
        {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>
    </motion.aside>
  );
}
