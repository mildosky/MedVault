import { MedicalRecord, Doctor, AuditEntry, EmergencyContact, WalletState } from '../types';

// Simulated wallet state
export const initialWallet: WalletState = {
  connected: false,
  address: '',
  balance: '0',
  network: 'Polygon Mainnet',
};

// Sample medical records
export const sampleRecords: MedicalRecord[] = [
  {
    id: 'rec-001',
    title: 'Annual Blood Work Panel',
    category: 'lab_results',
    date: '2025-11-15',
    doctor: 'Dr. Sarah Chen',
    hospital: 'Metro General Hospital',
    description: 'Complete blood count, metabolic panel, lipid panel. All values within normal range.',
    ipfsHash: 'QmX7b3...kF9a',
    encrypted: true,
    fileSize: '2.4 MB',
    createdAt: '2025-11-15T10:30:00Z',
  },
  {
    id: 'rec-002',
    title: 'Chest X-Ray',
    category: 'imaging',
    date: '2025-10-22',
    doctor: 'Dr. James Wilson',
    hospital: 'City Medical Center',
    description: 'PA and lateral views. No acute cardiopulmonary process identified.',
    ipfsHash: 'QmY8c4...mG0b',
    encrypted: true,
    fileSize: '15.7 MB',
    createdAt: '2025-10-22T14:15:00Z',
  },
  {
    id: 'rec-003',
    title: 'Prescription - Amoxicillin',
    category: 'prescription',
    date: '2025-09-05',
    doctor: 'Dr. Sarah Chen',
    hospital: 'Metro General Hospital',
    description: 'Amoxicillin 500mg, 3x daily for 10 days. Upper respiratory infection.',
    ipfsHash: 'QmZ9d5...nH1c',
    encrypted: true,
    fileSize: '0.3 MB',
    createdAt: '2025-09-05T09:00:00Z',
  },
  {
    id: 'rec-004',
    title: 'Diabetes Type 2 Diagnosis',
    category: 'diagnosis',
    date: '2025-08-12',
    doctor: 'Dr. Maria Rodriguez',
    hospital: 'University Health Center',
    description: 'HbA1c: 7.2%. Fasting glucose: 142 mg/dL. Diagnosis confirmed.',
    ipfsHash: 'QmA1e6...oI2d',
    encrypted: true,
    fileSize: '1.1 MB',
    createdAt: '2025-08-12T11:45:00Z',
  },
  {
    id: 'rec-005',
    title: 'COVID-19 Booster Vaccination',
    category: 'vaccination',
    date: '2025-07-20',
    doctor: 'Dr. Amy Park',
    hospital: 'Community Health Clinic',
    description: 'Pfizer-BioNTech XBB.1.5 booster. Lot #FF3472. Left deltoid.',
    ipfsHash: 'QmB2f7...pJ3e',
    encrypted: true,
    fileSize: '0.5 MB',
    createdAt: '2025-07-20T15:30:00Z',
  },
  {
    id: 'rec-006',
    title: 'Penicillin Allergy Documentation',
    category: 'allergy',
    date: '2025-06-10',
    doctor: 'Dr. Sarah Chen',
    hospital: 'Metro General Hospital',
    description: 'Confirmed IgE-mediated allergy to penicillin. Reaction: anaphylaxis. EpiPen prescribed.',
    ipfsHash: 'QmC3g8...qK4f',
    encrypted: true,
    fileSize: '0.8 MB',
    createdAt: '2025-06-10T08:20:00Z',
  },
];

// Sample doctors with access
export const sampleDoctors: Doctor[] = [
  {
    id: 'doc-001',
    name: 'Dr. Sarah Chen',
    specialty: 'Internal Medicine',
    hospital: 'Metro General Hospital',
    walletAddress: '0x742d...5f3a',
    accessLevel: 'read_write',
    grantedDate: '2025-01-15',
    expiresAt: '2026-01-15',
    active: true,
  },
  {
    id: 'doc-002',
    name: 'Dr. James Wilson',
    specialty: 'Radiology',
    hospital: 'City Medical Center',
    walletAddress: '0x8b3e...6a4b',
    accessLevel: 'read',
    grantedDate: '2025-10-20',
    expiresAt: '2025-12-20',
    active: true,
  },
  {
    id: 'doc-003',
    name: 'Dr. Maria Rodriguez',
    specialty: 'Endocrinology',
    hospital: 'University Health Center',
    walletAddress: '0x9c4f...7b5c',
    accessLevel: 'read',
    grantedDate: '2025-08-10',
    expiresAt: '2026-08-10',
    active: true,
  },
  {
    id: 'doc-004',
    name: 'Dr. Michael Thompson',
    specialty: 'Cardiology',
    hospital: 'Heart & Vascular Institute',
    walletAddress: '0xa1d2...8c6d',
    accessLevel: 'read',
    grantedDate: '2025-03-01',
    expiresAt: '2025-09-01',
    active: false,
  },
];

// Sample audit log
export const sampleAuditLog: AuditEntry[] = [
  {
    id: 'aud-001',
    action: 'record_created',
    timestamp: '2025-11-15T10:30:00Z',
    actor: 'Dr. Sarah Chen',
    actorAddress: '0x742d...5f3a',
    recordId: 'rec-001',
    recordTitle: 'Annual Blood Work Panel',
    details: 'New lab results uploaded and encrypted',
    txHash: '0xabc123...def456',
    blockNumber: 48291034,
  },
  {
    id: 'aud-002',
    action: 'access_granted',
    timestamp: '2025-10-20T14:00:00Z',
    actor: 'You (Patient)',
    actorAddress: '0x1a2b...3c4d',
    details: 'Granted read access to Dr. James Wilson for 60 days',
    txHash: '0xdef456...ghi789',
    blockNumber: 48105672,
  },
  {
    id: 'aud-003',
    action: 'record_accessed',
    timestamp: '2025-10-22T14:20:00Z',
    actor: 'Dr. James Wilson',
    actorAddress: '0x8b3e...6a4b',
    recordId: 'rec-002',
    recordTitle: 'Chest X-Ray',
    details: 'Accessed imaging records for consultation',
    txHash: '0xghi789...jkl012',
    blockNumber: 48156890,
  },
  {
    id: 'aud-004',
    action: 'access_revoked',
    timestamp: '2025-09-01T00:00:00Z',
    actor: 'You (Patient)',
    actorAddress: '0x1a2b...3c4d',
    details: 'Revoked access for Dr. Michael Thompson (expired)',
    txHash: '0xjkl012...mno345',
    blockNumber: 47890123,
  },
  {
    id: 'aud-005',
    action: 'record_created',
    timestamp: '2025-08-12T11:45:00Z',
    actor: 'Dr. Maria Rodriguez',
    actorAddress: '0x9c4f...7b5c',
    recordId: 'rec-004',
    recordTitle: 'Diabetes Type 2 Diagnosis',
    details: 'Diagnosis record uploaded and encrypted',
    txHash: '0xmno345...pqr678',
    blockNumber: 47654321,
  },
  {
    id: 'aud-006',
    action: 'emergency_access',
    timestamp: '2025-07-15T03:22:00Z',
    actor: 'Emergency Services',
    actorAddress: '0x0000...0000',
    recordId: 'rec-006',
    recordTitle: 'Penicillin Allergy Documentation',
    details: 'Emergency access triggered - allergy info accessed by paramedics',
    txHash: '0xpqr678...stu901',
    blockNumber: 47432100,
  },
];

// Emergency contacts
export const sampleEmergencyContacts: EmergencyContact[] = [
  {
    id: 'emg-001',
    name: 'Emergency Services (911)',
    relationship: 'Emergency',
    walletAddress: '0x0000...0001',
    timeLock: 0,
    active: true,
  },
  {
    id: 'emg-002',
    name: 'Lisa Johnson',
    relationship: 'Spouse',
    walletAddress: '0x2b3c...4d5e',
    timeLock: 24,
    active: true,
  },
  {
    id: 'emg-003',
    name: 'Robert Johnson',
    relationship: 'Father',
    walletAddress: '0x3c4d...5e6f',
    timeLock: 48,
    active: true,
  },
];

// Utility functions
export function generateTxHash(): string {
  const chars = '0123456789abcdef';
  let hash = '0x';
  for (let i = 0; i < 64; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
}

export function generateIPFSHash(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let hash = 'Qm';
  for (let i = 0; i < 44; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
}

export function generateBlockNumber(): number {
  return 48000000 + Math.floor(Math.random() * 500000);
}

export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    diagnosis: 'Diagnosis',
    lab_results: 'Lab Results',
    prescription: 'Prescription',
    imaging: 'Imaging',
    surgery: 'Surgery',
    vaccination: 'Vaccination',
    allergy: 'Allergy',
    other: 'Other',
  };
  return labels[category] || category;
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    diagnosis: '#ef4444',
    lab_results: '#3b82f6',
    prescription: '#8b5cf6',
    imaging: '#06b6d4',
    surgery: '#f97316',
    vaccination: '#10b981',
    allergy: '#f59e0b',
    other: '#6b7280',
  };
  return colors[category] || '#6b7280';
}

export function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    diagnosis: '🔬',
    lab_results: '🧪',
    prescription: '💊',
    imaging: '📷',
    surgery: '🏥',
    vaccination: '💉',
    allergy: '⚠️',
    other: '📋',
  };
  return icons[category] || '📋';
}
