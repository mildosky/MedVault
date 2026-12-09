import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Records from './pages/Records';
import AccessControl from './pages/AccessControl';
import AuditLog from './pages/AuditLog';
import EmergencyAccess from './pages/EmergencyAccess';
import SmartContract from './pages/SmartContract';
import ConnectWallet from './components/ConnectWallet';
import { WalletState, MedicalRecord, Doctor, AuditEntry, EmergencyContact } from './types';
import { 
  sampleRecords, sampleDoctors, sampleAuditLog, sampleEmergencyContacts,
  generateTxHash, generateIPFSHash, generateBlockNumber
} from './store/appStore';

function App() {
  const [wallet, setWallet] = useState<WalletState>({
    connected: false,
    address: '',
    balance: '0',
    network: 'Polygon Mainnet',
  });
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [records, setRecords] = useState<MedicalRecord[]>(sampleRecords);
  const [doctors, setDoctors] = useState<Doctor[]>(sampleDoctors);
  const [auditLog, setAuditLog] = useState<AuditEntry[]>(sampleAuditLog);
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>(sampleEmergencyContacts);
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const connectWallet = useCallback(() => {
    // Simulate wallet connection
    setWallet({
      connected: true,
      address: '0x1a2b...3c4d',
      balance: '2.45',
      network: 'Polygon Mainnet',
    });
    setShowConnectModal(false);
  }, []);

  const disconnectWallet = useCallback(() => {
    setWallet({ connected: false, address: '', balance: '0', network: 'Polygon Mainnet' });
  }, []);

  const addRecord = useCallback((record: Omit<MedicalRecord, 'id' | 'ipfsHash' | 'encrypted' | 'createdAt'>) => {
    const newRecord: MedicalRecord = {
      ...record,
      id: `rec-${Date.now()}`,
      ipfsHash: generateIPFSHash(),
      encrypted: true,
      createdAt: new Date().toISOString(),
    };
    setRecords(prev => [newRecord, ...prev]);
    
    const newAudit: AuditEntry = {
      id: `aud-${Date.now()}`,
      action: 'record_created',
      timestamp: new Date().toISOString(),
      actor: 'You (Patient)',
      actorAddress: '0x1a2b...3c4d',
      recordId: newRecord.id,
      recordTitle: newRecord.title,
      details: `New ${record.category} record uploaded and encrypted to IPFS`,
      txHash: generateTxHash(),
      blockNumber: generateBlockNumber(),
    };
    setAuditLog(prev => [newAudit, ...prev]);
  }, []);

  const grantAccess = useCallback((doctor: Omit<Doctor, 'id' | 'grantedDate' | 'active'>) => {
    const newDoctor: Doctor = {
      ...doctor,
      id: `doc-${Date.now()}`,
      grantedDate: new Date().toISOString().split('T')[0],
      active: true,
    };
    setDoctors(prev => [newDoctor, ...prev]);
    
    const newAudit: AuditEntry = {
      id: `aud-${Date.now()}`,
      action: 'access_granted',
      timestamp: new Date().toISOString(),
      actor: 'You (Patient)',
      actorAddress: '0x1a2b...3c4d',
      details: `Granted ${doctor.accessLevel} access to ${doctor.name} until ${doctor.expiresAt}`,
      txHash: generateTxHash(),
      blockNumber: generateBlockNumber(),
    };
    setAuditLog(prev => [newAudit, ...prev]);
  }, []);

  const revokeAccess = useCallback((doctorId: string) => {
    const doctor = doctors.find(d => d.id === doctorId);
    setDoctors(prev => prev.map(d => d.id === doctorId ? { ...d, active: false } : d));
    
    if (doctor) {
      const newAudit: AuditEntry = {
        id: `aud-${Date.now()}`,
        action: 'access_revoked',
        timestamp: new Date().toISOString(),
        actor: 'You (Patient)',
        actorAddress: '0x1a2b...3c4d',
        details: `Revoked access for ${doctor.name}`,
        txHash: generateTxHash(),
        blockNumber: generateBlockNumber(),
      };
      setAuditLog(prev => [newAudit, ...prev]);
    }
  }, [doctors]);

  const addEmergencyContact = useCallback((contact: Omit<EmergencyContact, 'id' | 'active'>) => {
    const newContact: EmergencyContact = {
      ...contact,
      id: `emg-${Date.now()}`,
      active: true,
    };
    setEmergencyContacts(prev => [...prev, newContact]);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard 
          records={records} 
          doctors={doctors} 
          auditLog={auditLog}
          wallet={wallet}
          onNavigate={setCurrentPage}
        />;
      case 'records':
        return <Records records={records} onAddRecord={addRecord} />;
      case 'access':
        return <AccessControl doctors={doctors} onGrantAccess={grantAccess} onRevokeAccess={revokeAccess} />;
      case 'audit':
        return <AuditLog auditLog={auditLog} />;
      case 'emergency':
        return <EmergencyAccess contacts={emergencyContacts} onAddContact={addEmergencyContact} />;
      case 'contract':
        return <SmartContract wallet={wallet} />;
      default:
        return <Dashboard records={records} doctors={doctors} auditLog={auditLog} wallet={wallet} onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden" style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* Sidebar */}
      <Sidebar 
        currentPage={currentPage} 
        onNavigate={setCurrentPage} 
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        wallet={wallet}
        onConnectClick={() => setShowConnectModal(true)}
      />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {!wallet.connected && currentPage !== 'dashboard' ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center p-8 rounded-2xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                  <div className="text-5xl mb-4">🔒</div>
                  <h2 className="text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Connect Your Wallet</h2>
                  <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>Please connect your wallet to access MedVault</p>
                  <button
                    onClick={() => setShowConnectModal(true)}
                    className="px-6 py-2.5 rounded-lg font-medium text-white transition-all hover:opacity-90"
                    style={{ background: 'linear-gradient(135deg, #2b8fff, #1470f5)' }}
                  >
                    Connect Wallet
                  </button>
                </div>
              </div>
            ) : (
              renderPage()
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Connect Wallet Modal */}
      <AnimatePresence>
        {showConnectModal && (
          <ConnectWallet 
            onConnect={connectWallet} 
            onDisconnect={disconnectWallet}
            onClose={() => setShowConnectModal(false)} 
            wallet={wallet}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
