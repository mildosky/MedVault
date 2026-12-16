import { motion } from 'framer-motion';
import { X, Wallet, Shield, Zap } from 'lucide-react';
import { WalletState } from '../types';

interface ConnectWalletProps {
  onConnect: () => void;
  onDisconnect: () => void;
  onClose: () => void;
  wallet: WalletState;
}

export default function ConnectWallet({ onConnect, onDisconnect, onClose, wallet }: ConnectWalletProps) {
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
          <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
            {wallet.connected ? 'Wallet Connected' : 'Connect Wallet'}
          </h2>
          <button onClick={onClose} style={{ color: 'var(--text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        {wallet.connected ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl" style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
                  <Shield size={18} className="text-white" />
                </div>
                <div>
                  <p className="font-medium" style={{ color: 'var(--text-primary)' }}>Polygon Mainnet</p>
                  <p className="text-sm font-mono" style={{ color: 'var(--text-muted)' }}>{wallet.address}</p>
                </div>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: 'var(--text-secondary)' }}>Balance</span>
                <span style={{ color: 'var(--text-primary)' }}>{wallet.balance} MATIC</span>
              </div>
            </div>
            <button
              onClick={onDisconnect}
              className="w-full py-2.5 rounded-lg font-medium transition-all"
              style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.3)' }}
            >
              Disconnect
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
              Connect your wallet to securely manage your medical records on the blockchain.
            </p>
            
            <button
              onClick={onConnect}
              className="w-full flex items-center gap-3 p-4 rounded-xl transition-all hover:opacity-90"
              style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #8247e5, #6b35c9)' }}>
                <Wallet size={20} className="text-white" />
              </div>
              <div className="text-left">
                <p className="font-medium" style={{ color: 'var(--text-primary)' }}>MetaMask</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Connect with browser wallet</p>
              </div>
              <Zap size={16} style={{ color: 'var(--text-muted)', marginLeft: 'auto' }} />
            </button>

            <button
              onClick={onConnect}
              className="w-full flex items-center gap-3 p-4 rounded-xl transition-all hover:opacity-90"
              style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #2b8fff, #1470f5)' }}>
                <Wallet size={20} className="text-white" />
              </div>
              <div className="text-left">
                <p className="font-medium" style={{ color: 'var(--text-primary)' }}>WalletConnect</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Scan with mobile wallet</p>
              </div>
            </button>

            <button
              onClick={onConnect}
              className="w-full flex items-center gap-3 p-4 rounded-xl transition-all hover:opacity-90"
              style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #0052ff, #003ecb)' }}>
                <Wallet size={20} className="text-white" />
              </div>
              <div className="text-left">
                <p className="font-medium" style={{ color: 'var(--text-primary)' }}>Coinbase Wallet</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Connect with Coinbase</p>
              </div>
            </button>

            <div className="mt-4 p-3 rounded-lg" style={{ backgroundColor: 'rgba(43, 143, 255, 0.08)', border: '1px solid rgba(43, 143, 255, 0.2)' }}>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                🔒 Your private keys never leave your device. MedVault uses end-to-end encryption for all medical data.
              </p>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
