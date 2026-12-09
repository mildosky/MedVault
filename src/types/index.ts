export interface MedicalRecord {
  id: string;
  title: string;
  category: RecordCategory;
  date: string;
  doctor: string;
  hospital: string;
  description: string;
  ipfsHash: string;
  encrypted: boolean;
  fileSize: string;
  createdAt: string;
}

export type RecordCategory = 
  | 'diagnosis'
  | 'lab_results'
  | 'prescription'
  | 'imaging'
  | 'surgery'
  | 'vaccination'
  | 'allergy'
  | 'other';

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  hospital: string;
  walletAddress: string;
  accessLevel: 'read' | 'read_write';
  grantedDate: string;
  expiresAt: string;
  active: boolean;
}

export interface AuditEntry {
  id: string;
  action: AuditAction;
  timestamp: string;
  actor: string;
  actorAddress: string;
  recordId?: string;
  recordTitle?: string;
  details: string;
  txHash: string;
  blockNumber: number;
}

export type AuditAction = 
  | 'record_created'
  | 'record_accessed'
  | 'access_granted'
  | 'access_revoked'
  | 'emergency_access'
  | 'record_updated'
  | 'record_shared';

export interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  walletAddress: string;
  timeLock: number; // hours
  active: boolean;
}

export interface WalletState {
  connected: boolean;
  address: string;
  balance: string;
  network: string;
}

export interface AppState {
  wallet: WalletState;
  records: MedicalRecord[];
  doctors: Doctor[];
  auditLog: AuditEntry[];
  emergencyContacts: EmergencyContact[];
  currentPage: string;
}
